import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent as ReactTouchEvent,
  type WheelEvent as ReactWheelEvent,
} from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy, PDFPageProxy, RenderTask } from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import './slideViewer.css';

if (typeof window !== 'undefined' && pdfjsLib.GlobalWorkerOptions) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
}

export interface SlideViewerProps {
  url: string;
  title: string;
  initialPage: number;
  onPageChange?: (page: number) => void;
  allowDownload: boolean;
  accessToken?: string;
  accent?: string;
}

interface CachedSlide {
  page: number;
  canvas: HTMLCanvasElement;
  cssWidth: number;
  cssHeight: number;
  renderKey: string;
}

interface StageSize {
  width: number;
  height: number;
}

interface PanOffset {
  x: number;
  y: number;
}

interface ActiveGesture {
  kind: 'pointer' | 'touch';
  pointerId?: number;
  startX: number;
  startY: number;
  startPanX: number;
  startPanY: number;
  mode: 'pan' | 'swipe';
}

interface PinchState {
  initialDist: number;
  initialZoom: number;
}

type CompatRenderParams = Parameters<PDFPageProxy['render']>[0] & {
  canvas?: HTMLCanvasElement | null;
  canvasContext?: CanvasRenderingContext2D;
};

const STAGE_ASPECT = 16 / 9;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.25;
const MAX_CANVAS_SIDE = 4096;
const MAX_CANVAS_PIXELS = 4096 * 2304;
const MAX_THUMB_CACHE = 60;
const THUMB_WIDTH_CSS = 96;
const THUMB_HEIGHT_CSS = 54;
const SWIPE_THRESHOLD_PX = 48;

function clampPage(page: number, total: number): number {
  if (!Number.isFinite(page) || total < 1) return 1;
  return Math.min(Math.max(1, Math.trunc(page)), total);
}

function clampZoom(value: number): number {
  if (!Number.isFinite(value)) return MIN_ZOOM;
  const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
  return Math.round(clamped * 100) / 100;
}

function formatAuthHeader(token?: string): string | undefined {
  const trimmed = token?.trim();
  if (!trimmed) return undefined;
  return /^Bearer\s+/i.test(trimmed) ? trimmed : `Bearer ${trimmed}`;
}

function resolveSafePdfSource(rawUrl: string): { kind: 'blob' | 'same-origin'; href: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    throw new Error('Missing PDF URL.');
  }

  if (trimmed.startsWith('blob:')) {
    let parsed: URL;
    try {
      parsed = new URL(trimmed);
    } catch {
      throw new Error('Invalid blob PDF URL.');
    }
    if (parsed.protocol !== 'blob:') {
      throw new Error('Invalid blob PDF URL.');
    }
    if (
      typeof window !== 'undefined' &&
      parsed.origin !== 'null' &&
      parsed.origin !== window.location.origin
    ) {
      throw new Error('Cross-origin blob PDF URLs are not permitted.');
    }
    return { kind: 'blob', href: trimmed };
  }

  const base = typeof window !== 'undefined' ? window.location.href : 'http://localhost/';
  let parsed: URL;
  try {
    parsed = new URL(trimmed, base);
  } catch {
    throw new Error('Invalid PDF URL.');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only same-origin HTTP(S) and blob PDF URLs are supported.');
  }
  if (typeof window !== 'undefined' && parsed.origin !== window.location.origin) {
    throw new Error('External PDF URLs are not permitted.');
  }
  return { kind: 'same-origin', href: parsed.toString() };
}

function disposeCanvas(canvas: HTMLCanvasElement | null | undefined): void {
  if (!canvas) return;
  canvas.width = 0;
  canvas.height = 0;
}

function isRenderCancelledError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const maybe = err as { name?: string; message?: string };
  return (
    maybe.name === 'RenderingCancelledException' ||
    maybe.name === 'AbortError' ||
    (typeof maybe.message === 'string' && maybe.message.includes('Rendering cancelled'))
  );
}

function formatPdfError(err: unknown): string {
  if (err && typeof err === 'object') {
    const maybe = err as { status?: number; message?: string };
    if (maybe.status === 401 || maybe.status === 403) {
      return 'Authorization failed while loading this slide deck.';
    }
    if (maybe.status === 404) {
      return 'The requested slide deck could not be found.';
    }
    if (typeof maybe.status === 'number' && maybe.status >= 400) {
      return `Unable to load slide deck (HTTP ${maybe.status}).`;
    }
    if (typeof maybe.message === 'string' && maybe.message.trim()) {
      return maybe.message;
    }
  }
  return 'Unable to load slide deck.';
}

function sanitizeDownloadFilename(title: string): string {
  const cleaned = title
    .trim()
    .replace(/[<>:"/\\|?*]+/g, '-')
    // oxlint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f]/g, '')
    .replace(/\s+/g, ' ');
  const base = cleaned || 'slides';
  return /\.pdf$/i.test(base) ? base : `${base}.pdf`;
}

function computeLetterboxSize(availW: number, availH: number): { boxW: number; boxH: number } {
  if (availW <= 0 || availH <= 0) return { boxW: 0, boxH: 0 };
  let boxW = availW;
  let boxH = boxW / STAGE_ASPECT;
  if (boxH > availH) {
    boxH = availH;
    boxW = boxH * STAGE_ASPECT;
  }
  return {
    boxW: Math.max(1, Math.floor(boxW)),
    boxH: Math.max(1, Math.floor(boxH)),
  };
}

function computeBoundedScale(baseScale: number, zoom: number, dpr: number, pageW: number, pageH: number): number {
  const desiredScale = baseScale * zoom * dpr;
  const rawW = pageW * desiredScale;
  const rawH = pageH * desiredScale;
  const sideLimit = Math.min(
    MAX_CANVAS_SIDE / Math.max(1, rawW),
    MAX_CANVAS_SIDE / Math.max(1, rawH),
    1
  );
  const areaLimit =
    rawW * rawH > MAX_CANVAS_PIXELS
      ? Math.sqrt(MAX_CANVAS_PIXELS / Math.max(1, rawW * rawH))
      : 1;
  return desiredScale * Math.min(sideLimit, areaLimit);
}

function paintCanvasToDisplay(
  source: HTMLCanvasElement,
  display: HTMLCanvasElement | null
): void {
  if (!display || source.width <= 0 || source.height <= 0) return;
  if (display.width !== source.width) display.width = source.width;
  if (display.height !== source.height) display.height = source.height;
  const ctx = display.getContext('2d', { alpha: false });
  if (!ctx) return;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, display.width, display.height);
  ctx.drawImage(source, 0, 0);
}

function renderPdfPageToCanvas(
  page: PDFPageProxy,
  canvas: HTMLCanvasElement,
  scale: number
): RenderTask {
  const viewport = page.getViewport({ scale });
  canvas.width = Math.max(1, Math.round(viewport.width));
  canvas.height = Math.max(1, Math.round(viewport.height));
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) {
    throw new Error('2D canvas rendering context is unavailable.');
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const params: CompatRenderParams = {
    canvas,
    canvasContext: ctx,
    viewport,
  };
  return page.render(params);
}

export default function SlideViewer({
  url,
  title,
  initialPage,
  onPageChange,
  allowDownload,
  accessToken,
  accent,
}: SlideViewerProps) {
  const jumpInputId = useId();
  const rootRef = useRef<HTMLElement | null>(null);
  const stageInnerRef = useRef<HTMLDivElement | null>(null);
  const displayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const thumbListRef = useRef<HTMLUListElement | null>(null);

  const onPageChangeRef = useRef(onPageChange);
  onPageChangeRef.current = onPageChange;

  const initialPageRef = useRef(initialPage);
  initialPageRef.current = initialPage;
  const prevInitialPageRef = useRef(initialPage);
  const prevUrlRef = useRef(url);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const numPagesRef = useRef(0);
  numPagesRef.current = numPages;

  const initialClamped = Math.max(1, Math.trunc(initialPage) || 1);
  const [currentPage, setCurrentPage] = useState(initialClamped);
  const currentPageRef = useRef(initialClamped);
  currentPageRef.current = currentPage;

  const [jumpValue, setJumpValue] = useState(String(initialClamped));
  const [renderedPageNum, setRenderedPageNum] = useState(0);
  const [isDocLoading, setIsDocLoading] = useState(true);
  const [isSlideRendering, setIsSlideRendering] = useState(false);
  const [docError, setDocError] = useState<string | null>(null);
  const [slideError, setSlideError] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [slideRetryNonce, setSlideRetryNonce] = useState(0);

  const [stageSize, setStageSize] = useState<StageSize>({ width: 0, height: 0 });
  const [dpr, setDpr] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 3) : 1
  );
  const [baseSlideSize, setBaseSlideSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [pan, setPan] = useState<PanOffset>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);

  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  const [isFallbackFullscreen, setIsFallbackFullscreen] = useState(false);
  const isFullscreen = isNativeFullscreen || isFallbackFullscreen;

  const [showThumbnails, setShowThumbnails] = useState(false);
  const [thumbs, setThumbs] = useState<Record<number, string>>({});
  const thumbsRef = useRef<Record<number, string>>({});
  thumbsRef.current = thumbs;
  const thumbOrderRef = useRef<number[]>([]);
  const visibleThumbPagesRef = useRef<Set<number>>(new Set());
  const thumbWorkerBusyRef = useRef(false);
  const thumbRenderTaskRef = useRef<RenderTask | null>(null);
  const thumbScratchCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const downloadAbortRef = useRef<AbortController | null>(null);

  const pageCacheRef = useRef<Map<number, CachedSlide>>(new Map());
  const renderSeqRef = useRef(0);
  const activeRenderTaskRef = useRef<RenderTask | null>(null);
  const prefetchTaskRef = useRef<RenderTask | null>(null);
  const gestureRef = useRef<ActiveGesture | null>(null);
  const pinchRef = useRef<PinchState | null>(null);
  const progressScrubRef = useRef(false);

  const clearSlideCache = useCallback(() => {
    for (const entry of pageCacheRef.current.values()) {
      disposeCanvas(entry.canvas);
    }
    pageCacheRef.current.clear();
  }, []);

  const pruneSlideCache = useCallback((activePage: number, total: number) => {
    for (const [pageNum, entry] of pageCacheRef.current.entries()) {
      if (pageNum < 1 || pageNum > total || Math.abs(pageNum - activePage) > 1) {
        disposeCanvas(entry.canvas);
        pageCacheRef.current.delete(pageNum);
      }
    }
  }, []);

  const clampPan = useCallback(
    (nextPan: PanOffset, targetZoom: number): PanOffset => {
      if (targetZoom <= MIN_ZOOM) return { x: 0, y: 0 };
      const box = computeLetterboxSize(stageSize.width, stageSize.height);
      const baseW = baseSlideSize.width || box.boxW;
      const baseH = baseSlideSize.height || box.boxH;
      const maxPanX = Math.max(0, (baseW * targetZoom - stageSize.width) / 2);
      const maxPanY = Math.max(0, (baseH * targetZoom - stageSize.height) / 2);
      return {
        x: Math.min(maxPanX, Math.max(-maxPanX, nextPan.x)),
        y: Math.min(maxPanY, Math.max(-maxPanY, nextPan.y)),
      };
    },
    [baseSlideSize.height, baseSlideSize.width, stageSize.height, stageSize.width]
  );

  const goToPage = useCallback((target: number) => {
    const total = numPagesRef.current;
    const next = total > 0 ? clampPage(target, total) : Math.max(1, Math.trunc(target) || 1);
    setZoom(MIN_ZOOM);
    setPan({ x: 0, y: 0 });
    setSlideError(null);
    if (next !== currentPageRef.current) {
      currentPageRef.current = next;
      setCurrentPage(next);
      setJumpValue(String(next));
      onPageChangeRef.current?.(next);
    } else {
      setJumpValue(String(next));
    }
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(MIN_ZOOM);
    setPan({ x: 0, y: 0 });
  }, []);

  const applyZoom = useCallback(
    (nextZoomRaw: number, nextPan?: PanOffset) => {
      const nextZoom = clampZoom(nextZoomRaw);
      setZoom(nextZoom);
      if (nextZoom <= MIN_ZOOM) {
        setPan({ x: 0, y: 0 });
      } else if (nextPan) {
        setPan(clampPan(nextPan, nextZoom));
      } else {
        setPan((prev) => clampPan(prev, nextZoom));
      }
    },
    [clampPan]
  );

  const handleZoomStep = useCallback(
    (delta: number) => {
      applyZoom(zoom + delta);
    },
    [applyZoom, zoom]
  );

  const toggleFullscreen = useCallback(async () => {
    const root = rootRef.current as
      | (HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void })
      | null;
    if (!root) return;

    const fsDoc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
      webkitFullscreenEnabled?: boolean;
    };

    const activeFsEl = document.fullscreenElement ?? fsDoc.webkitFullscreenElement ?? null;
    if (activeFsEl === root) {
      try {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (fsDoc.webkitExitFullscreen) {
          await fsDoc.webkitExitFullscreen();
        }
      } catch {
        setIsNativeFullscreen(false);
      }
      return;
    }

    if (isFallbackFullscreen) {
      setIsFallbackFullscreen(false);
      return;
    }

    const canNativeFs =
      (document.fullscreenEnabled !== false || fsDoc.webkitFullscreenEnabled === true) &&
      (typeof root.requestFullscreen === 'function' ||
        typeof root.webkitRequestFullscreen === 'function');

    if (!canNativeFs) {
      setIsFallbackFullscreen(true);
      return;
    }

    try {
      if (typeof root.requestFullscreen === 'function') {
        await root.requestFullscreen();
      } else if (typeof root.webkitRequestFullscreen === 'function') {
        await root.webkitRequestFullscreen();
      } else {
        setIsFallbackFullscreen(true);
      }
    } catch {
      setIsFallbackFullscreen(true);
    }
  }, [isFallbackFullscreen]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      const fsDoc = document as Document & { webkitFullscreenElement?: Element | null };
      const activeEl = document.fullscreenElement ?? fsDoc.webkitFullscreenElement ?? null;
      setIsNativeFullscreen(Boolean(rootRef.current && activeEl === rootRef.current));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('webkitfullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('webkitfullscreenchange', handleFsChange);
    };
  }, []);

  useEffect(() => {
    if (!isFallbackFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isFallbackFullscreen]);

  useEffect(() => {
    const el = stageInnerRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const nextW = Math.max(0, Math.floor(rect.width));
      const nextH = Math.max(0, Math.floor(rect.height));
      setStageSize((prev) =>
        prev.width === nextW && prev.height === nextH ? prev : { width: nextW, height: nextH }
      );
      const nextDpr = Math.min(window.devicePixelRatio || 1, 3);
      setDpr((prev) => (prev === nextDpr ? prev : nextDpr));
    };

    measure();

    let rafId = 0;
    const scheduleMeasure = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleMeasure) : null;
    observer?.observe(el);
    window.addEventListener('resize', scheduleMeasure);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('resize', scheduleMeasure);
    };
  }, []);

  useEffect(() => {
    setPan((prev) => {
      const clamped = clampPan(prev, zoom);
      return clamped.x === prev.x && clamped.y === prev.y ? prev : clamped;
    });
  }, [clampPan, zoom]);

  useEffect(() => {
    if (prevInitialPageRef.current === initialPage) return;
    prevInitialPageRef.current = initialPage;
    if (numPages > 0) {
      const target = clampPage(initialPage, numPages);
      if (target !== currentPageRef.current) {
        currentPageRef.current = target;
        setCurrentPage(target);
        setJumpValue(String(target));
        setZoom(MIN_ZOOM);
        setPan({ x: 0, y: 0 });
      }
    } else {
      const pending = Math.max(1, Math.trunc(initialPage) || 1);
      currentPageRef.current = pending;
      setCurrentPage(pending);
      setJumpValue(String(pending));
    }
  }, [initialPage, numPages]);

  useEffect(() => {
    let cancelled = false;
    let loadingTask: ReturnType<typeof pdfjsLib.getDocument> | null = null;

    const isUrlChange = prevUrlRef.current !== url;
    prevUrlRef.current = url;

    if (isUrlChange) {
      const resetPage = Math.max(1, Math.trunc(initialPageRef.current) || 1);
      currentPageRef.current = resetPage;
      setCurrentPage(resetPage);
      setJumpValue(String(resetPage));
      setZoom(MIN_ZOOM);
      setPan({ x: 0, y: 0 });
    }

    downloadAbortRef.current?.abort();
    downloadAbortRef.current = null;
    setDownloadError(null);

    try {
      activeRenderTaskRef.current?.cancel();
    } catch {
      // Ignore cancellation errors during teardown
    }
    activeRenderTaskRef.current = null;
    try {
      prefetchTaskRef.current?.cancel();
    } catch {
      // Ignore cancellation errors during teardown
    }
    prefetchTaskRef.current = null;
    try {
      thumbRenderTaskRef.current?.cancel();
    } catch {
      // Ignore cancellation errors during teardown
    }
    thumbRenderTaskRef.current = null;

    clearSlideCache();
    disposeCanvas(displayCanvasRef.current);
    disposeCanvas(thumbScratchCanvasRef.current);
    thumbScratchCanvasRef.current = null;
    thumbOrderRef.current = [];
    visibleThumbPagesRef.current.clear();
    setThumbs({});
    setRenderedPageNum(0);
    setBaseSlideSize({ width: 0, height: 0 });
    setPdfDoc(null);
    setNumPages(0);
    setDocError(null);
    setSlideError(null);
    setIsDocLoading(true);

    const startLoading = async () => {
      try {
        const source = resolveSafePdfSource(url);
        const authHeader = source.kind === 'same-origin' ? formatAuthHeader(accessToken) : undefined;

        const assets = new URL(import.meta.env.DEV ? '/node_modules/pdfjs-dist/' :
          '/assets/pdfjs-' + pdfjsLib.version + '/', location.origin).href;
        loadingTask = pdfjsLib.getDocument({
          url: source.href,
          httpHeaders: authHeader ? { Authorization: authHeader } : undefined,
          withCredentials: false,
          disableRange: source.kind === 'blob',
          disableStream: true,
          disableAutoFetch: true,
          rangeChunkSize: 65536,
          cMapUrl: assets + 'cmaps/',
          cMapPacked: true,
          standardFontDataUrl: assets + 'standard_fonts/',
          wasmUrl: assets + 'wasm/',
          iccUrl: assets + 'iccs/',
          verbosity: 0,
        });

        const doc = await loadingTask.promise;
        if (cancelled) {
          await loadingTask.destroy().catch(() => {});
          return;
        }
        if (!doc.numPages || doc.numPages < 1) {
          await loadingTask.destroy().catch(() => {});
          throw new Error('This PDF contains no slides.');
        }

        const clamped = clampPage(currentPageRef.current, doc.numPages);
        currentPageRef.current = clamped;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setCurrentPage(clamped);
        setJumpValue(String(clamped));
        setIsDocLoading(false);
      } catch (err) {
        if (cancelled || isRenderCancelledError(err)) return;
        setIsDocLoading(false);
        setDocError(formatPdfError(err));
      }
    };

    void startLoading();

    return () => {
      cancelled = true;
      renderSeqRef.current += 1;
      try {
        activeRenderTaskRef.current?.cancel();
      } catch {
        // Ignore
      }
      activeRenderTaskRef.current = null;
      try {
        prefetchTaskRef.current?.cancel();
      } catch {
        // Ignore
      }
      prefetchTaskRef.current = null;
      try {
        thumbRenderTaskRef.current?.cancel();
      } catch {
        // Ignore
      }
      thumbRenderTaskRef.current = null;
      clearSlideCache();
      disposeCanvas(displayCanvasRef.current);
      disposeCanvas(thumbScratchCanvasRef.current);
      thumbScratchCanvasRef.current = null;
      downloadAbortRef.current?.abort();
      downloadAbortRef.current = null;
      if (loadingTask) {
        void loadingTask.destroy().catch(() => {});
      }
    };
  }, [url, accessToken, reloadNonce, clearSlideCache]);

  useEffect(() => {
    if (!pdfDoc || numPages < 1 || stageSize.width <= 0 || stageSize.height <= 0) {
      return;
    }

    let cancelled = false;
    const seq = ++renderSeqRef.current;

    try {
      activeRenderTaskRef.current?.cancel();
    } catch {
      // Ignore
    }
    activeRenderTaskRef.current = null;
    try {
      prefetchTaskRef.current?.cancel();
    } catch {
      // Ignore
    }
    prefetchTaskRef.current = null;

    pruneSlideCache(currentPage, numPages);

    const box = computeLetterboxSize(stageSize.width, stageSize.height);
    const targetRenderKey = `${box.boxW}x${box.boxH}@${dpr.toFixed(2)}z${zoom.toFixed(2)}`;
    const fitRenderKey = `${box.boxW}x${box.boxH}@${dpr.toFixed(2)}z1.00`;

    const existing = pageCacheRef.current.get(currentPage);
    if (existing) {
      paintCanvasToDisplay(existing.canvas, displayCanvasRef.current);
      setBaseSlideSize((prev) =>
        prev.width === existing.cssWidth && prev.height === existing.cssHeight
          ? prev
          : { width: existing.cssWidth, height: existing.cssHeight }
      );
      setRenderedPageNum(currentPage);
      setSlideError(null);
    }

    const prefetchNeighbors = async () => {
      const candidates = [currentPage + 1, currentPage - 1].filter(
        (p) => p >= 1 && p <= numPages
      );
      for (const neighborPage of candidates) {
        if (cancelled || renderSeqRef.current !== seq) return;
        const cachedNeighbor = pageCacheRef.current.get(neighborPage);
        if (cachedNeighbor && cachedNeighbor.renderKey === fitRenderKey) {
          continue;
        }
        let offscreen: HTMLCanvasElement | null = null;
        try {
          const page = await pdfDoc.getPage(neighborPage);
          if (cancelled || renderSeqRef.current !== seq) return;
          const unscaled = page.getViewport({ scale: 1 });
          const baseScale = Math.min(box.boxW / unscaled.width, box.boxH / unscaled.height);
          const cssWidth = Math.max(1, Math.round(unscaled.width * baseScale));
          const cssHeight = Math.max(1, Math.round(unscaled.height * baseScale));
          const effectiveScale = computeBoundedScale(
            baseScale,
            MIN_ZOOM,
            dpr,
            unscaled.width,
            unscaled.height
          );
          offscreen = document.createElement('canvas');
          const task = renderPdfPageToCanvas(page, offscreen, effectiveScale);
          prefetchTaskRef.current = task;
          await task.promise;
          if (prefetchTaskRef.current === task) prefetchTaskRef.current = null;

          if (
            cancelled ||
            renderSeqRef.current !== seq ||
            Math.abs(neighborPage - currentPageRef.current) > 1
          ) {
            disposeCanvas(offscreen);
            return;
          }

          const prevCached = pageCacheRef.current.get(neighborPage);
          if (prevCached && prevCached.canvas !== offscreen) {
            disposeCanvas(prevCached.canvas);
          }
          pageCacheRef.current.set(neighborPage, {
            page: neighborPage,
            canvas: offscreen,
            cssWidth,
            cssHeight,
            renderKey: fitRenderKey,
          });
          pruneSlideCache(currentPageRef.current, numPages);
        } catch (err) {
          disposeCanvas(offscreen);
          if (isRenderCancelledError(err) || cancelled) return;
        }
      }
    };

    const renderCurrentAndPrefetch = async () => {
      if (existing && existing.renderKey === targetRenderKey) {
        setIsSlideRendering(false);
        await prefetchNeighbors();
        return;
      }

      if (!existing) {
        setIsSlideRendering(true);
      }
      setSlideError(null);

      let offscreen: HTMLCanvasElement | null = null;
      try {
        const page = await pdfDoc.getPage(currentPage);
        if (cancelled || renderSeqRef.current !== seq) return;
        const unscaled = page.getViewport({ scale: 1 });
        const baseScale = Math.min(box.boxW / unscaled.width, box.boxH / unscaled.height);
        const cssWidth = Math.max(1, Math.round(unscaled.width * baseScale));
        const cssHeight = Math.max(1, Math.round(unscaled.height * baseScale));
        const effectiveScale = computeBoundedScale(
          baseScale,
          zoom,
          dpr,
          unscaled.width,
          unscaled.height
        );

        offscreen = document.createElement('canvas');
        const task = renderPdfPageToCanvas(page, offscreen, effectiveScale);
        activeRenderTaskRef.current = task;
        await task.promise;
        if (activeRenderTaskRef.current === task) activeRenderTaskRef.current = null;

        if (cancelled || renderSeqRef.current !== seq) {
          disposeCanvas(offscreen);
          return;
        }

        const prevCached = pageCacheRef.current.get(currentPage);
        if (prevCached && prevCached.canvas !== offscreen) {
          disposeCanvas(prevCached.canvas);
        }
        pageCacheRef.current.set(currentPage, {
          page: currentPage,
          canvas: offscreen,
          cssWidth,
          cssHeight,
          renderKey: targetRenderKey,
        });
        pruneSlideCache(currentPage, numPages);

        paintCanvasToDisplay(offscreen, displayCanvasRef.current);
        setBaseSlideSize((prev) =>
          prev.width === cssWidth && prev.height === cssHeight
            ? prev
            : { width: cssWidth, height: cssHeight }
        );
        setRenderedPageNum(currentPage);
        setIsSlideRendering(false);
        setSlideError(null);

        await prefetchNeighbors();
      } catch (err) {
        disposeCanvas(offscreen);
        if (cancelled || renderSeqRef.current !== seq || isRenderCancelledError(err)) {
          return;
        }
        setIsSlideRendering(false);
        setSlideError(formatPdfError(err));
      }
    };

    const shouldDelay = Boolean(existing && zoom !== MIN_ZOOM);
    const timerId = shouldDelay
      ? window.setTimeout(() => {
          if (!cancelled) void renderCurrentAndPrefetch();
        }, 60)
      : 0;
    if (!shouldDelay) {
      void renderCurrentAndPrefetch();
    }

    return () => {
      cancelled = true;
      if (timerId) window.clearTimeout(timerId);
      try {
        activeRenderTaskRef.current?.cancel();
      } catch {
        // Ignore
      }
      activeRenderTaskRef.current = null;
      try {
        prefetchTaskRef.current?.cancel();
      } catch {
        // Ignore
      }
      prefetchTaskRef.current = null;
    };
  }, [
    pdfDoc,
    numPages,
    currentPage,
    stageSize.width,
    stageSize.height,
    zoom,
    dpr,
    slideRetryNonce,
    pruneSlideCache,
  ]);

  const processThumbnailQueue = useCallback(async () => {
    if (!pdfDoc || numPages < 1 || thumbWorkerBusyRef.current) return;
    thumbWorkerBusyRef.current = true;

    try {
      while (true) {
        const pending = Array.from(visibleThumbPagesRef.current).filter(
          (p) => !thumbsRef.current[p] && p >= 1 && p <= numPages
        );
        if (pending.length === 0) break;

        pending.sort(
          (a, b) =>
            Math.abs(a - currentPageRef.current) - Math.abs(b - currentPageRef.current)
        );
        const nextPage = pending[0];
        let page: PDFPageProxy;
        try {
          page = await pdfDoc.getPage(nextPage);
        } catch {
          break;
        }
        if (!visibleThumbPagesRef.current.has(nextPage)) continue;

        const thumbDpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
        const targetW = Math.round(THUMB_WIDTH_CSS * thumbDpr);
        const targetH = Math.round(THUMB_HEIGHT_CSS * thumbDpr);

        if (!thumbScratchCanvasRef.current) {
          thumbScratchCanvasRef.current = document.createElement('canvas');
        }
        const scratch = thumbScratchCanvasRef.current;
        const unscaled = page.getViewport({ scale: 1 });
        const scale = Math.min(targetW / unscaled.width, targetH / unscaled.height);
        const viewport = page.getViewport({ scale });

        scratch.width = targetW;
        scratch.height = targetH;
        const ctx = scratch.getContext('2d', { alpha: false });
        if (!ctx) break;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        const offsetX = Math.floor((targetW - viewport.width) / 2);
        const offsetY = Math.floor((targetH - viewport.height) / 2);
        ctx.save();
        ctx.translate(offsetX, offsetY);

        const task = page.render({
          canvas: scratch,
          canvasContext: ctx,
          viewport,
        } as CompatRenderParams);
        thumbRenderTaskRef.current = task;
        try {
          await task.promise;
        } catch (err) {
          ctx.restore();
          if (thumbRenderTaskRef.current === task) thumbRenderTaskRef.current = null;
          if (isRenderCancelledError(err)) break;
          continue;
        }
        ctx.restore();
        if (thumbRenderTaskRef.current === task) thumbRenderTaskRef.current = null;

        const dataUrl = scratch.toDataURL('image/jpeg', 0.85);
        setThumbs((prev) => {
          if (prev[nextPage]) return prev;
          const nextMap = { ...prev, [nextPage]: dataUrl };
          const order = thumbOrderRef.current.filter((p) => p !== nextPage);
          order.push(nextPage);
          while (order.length > MAX_THUMB_CACHE) {
            const evictIdx = order.findIndex((p) => !visibleThumbPagesRef.current.has(p));
            const removed = order.splice(evictIdx >= 0 ? evictIdx : 0, 1)[0];
            if (removed !== undefined) {
              delete nextMap[removed];
            }
          }
          thumbOrderRef.current = order;
          return nextMap;
        });
      }
    } finally {
      thumbWorkerBusyRef.current = false;
    }
  }, [pdfDoc, numPages]);

  useEffect(() => {
    if (!pdfDoc || !showThumbnails || numPages <= 1) return;
    const listEl = thumbListRef.current;
    if (!listEl) return;

    if (typeof IntersectionObserver === 'undefined') {
      visibleThumbPagesRef.current.clear();
      const start = Math.max(1, currentPage - 3);
      const end = Math.min(numPages, currentPage + 3);
      for (let p = start; p <= end; p += 1) {
        visibleThumbPagesRef.current.add(p);
      }
      void processThumbnailQueue();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let added = false;
        for (const entry of entries) {
          const attr = (entry.target as HTMLElement).dataset.thumbPage;
          const pageNum = attr ? Number.parseInt(attr, 10) : NaN;
          if (!Number.isFinite(pageNum)) continue;
          if (entry.isIntersecting) {
            visibleThumbPagesRef.current.add(pageNum);
            added = true;
          } else {
            visibleThumbPagesRef.current.delete(pageNum);
          }
        }
        if (added) {
          void processThumbnailQueue();
        }
      },
      {
        root: listEl,
        rootMargin: '200px',
        threshold: 0.01,
      }
    );

    const buttons = listEl.querySelectorAll<HTMLElement>('[data-thumb-page]');
    buttons.forEach((btn) => observer.observe(btn));

    return () => {
      observer.disconnect();
      try {
        thumbRenderTaskRef.current?.cancel();
      } catch {
        // Ignore
      }
      thumbRenderTaskRef.current = null;
    };
  }, [pdfDoc, showThumbnails, numPages, currentPage, processThumbnailQueue]);

  useEffect(() => {
    if (!showThumbnails || numPages <= 1) return;
    const listEl = thumbListRef.current;
    if (!listEl) return;
    const activeBtn = listEl.querySelector<HTMLElement>(`[data-thumb-page="${currentPage}"]`);
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [currentPage, showThumbnails, numPages, prefersReducedMotion]);

  const handleDownload = useCallback(async () => {
    if (!allowDownload || isDownloading) return;
    downloadAbortRef.current?.abort();
    const controller = new AbortController();
    downloadAbortRef.current = controller;
    setIsDownloading(true);
    setDownloadError(null);

    try {
      const source = resolveSafePdfSource(url);
      const headers = new Headers();
      if (source.kind === 'same-origin') {
        const authHeader = formatAuthHeader(accessToken);
        if (authHeader) {
          headers.set('Authorization', authHeader);
        }
      }

      const response = await fetch(source.href, {
        method: 'GET',
        headers,
        credentials: 'same-origin',
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(
          response.status === 401 || response.status === 403
            ? 'Authorization failed while downloading slides.'
            : `Download failed (HTTP ${response.status}).`
        );
      }

      const blob = await response.blob();
      if (controller.signal.aborted) return;

      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = sanitizeDownloadFilename(title);
      link.rel = 'noopener';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch (err) {
      if (controller.signal.aborted || isRenderCancelledError(err)) return;
      setDownloadError(formatPdfError(err));
    } finally {
      if (downloadAbortRef.current === controller) {
        downloadAbortRef.current = null;
      }
      setIsDownloading(false);
    }
  }, [allowDownload, isDownloading, url, accessToken, title]);

  const handleJumpSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (numPages < 1) return;
      const parsed = Number.parseInt(jumpValue, 10);
      if (Number.isFinite(parsed)) {
        goToPage(parsed);
      } else {
        setJumpValue(String(currentPage));
      }
    },
    [currentPage, goToPage, jumpValue, numPages]
  );

  const handleJumpBlur = useCallback(() => {
    setJumpValue(String(currentPage));
  }, [currentPage]);

  const handleJumpKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setJumpValue(String(currentPage));
        e.currentTarget.blur();
      }
    },
    [currentPage]
  );

  const handleRootKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLElement>) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case 'j':
        case 'J':
          if (numPages > 0) {
            e.preventDefault();
            goToPage(currentPage + 1);
          }
          break;
        case ' ':
          if (numPages > 0 && target?.tagName !== 'BUTTON' && target?.getAttribute('role') !== 'slider') {
            e.preventDefault();
            goToPage(currentPage + 1);
          }
          break;
        case 'ArrowLeft':
        case 'PageUp':
        case 'Backspace':
        case 'k':
        case 'K':
          if (numPages > 0) {
            e.preventDefault();
            goToPage(currentPage - 1);
          }
          break;
        case 'Home':
          if (numPages > 0) {
            e.preventDefault();
            goToPage(1);
          }
          break;
        case 'End':
          if (numPages > 0) {
            e.preventDefault();
            goToPage(numPages);
          }
          break;
        case '+':
        case '=':
          if (numPages > 0) {
            e.preventDefault();
            handleZoomStep(ZOOM_STEP);
          }
          break;
        case '-':
        case '_':
          if (numPages > 0) {
            e.preventDefault();
            handleZoomStep(-ZOOM_STEP);
          }
          break;
        case '0':
          if (numPages > 0) {
            e.preventDefault();
            resetZoom();
          }
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          void toggleFullscreen();
          break;
        case 't':
        case 'T':
          if (numPages > 1) {
            e.preventDefault();
            setShowThumbnails((prev) => !prev);
          }
          break;
        case 'Escape':
          if (isFallbackFullscreen) {
            e.preventDefault();
            setIsFallbackFullscreen(false);
          } else if (zoom > MIN_ZOOM) {
            e.preventDefault();
            resetZoom();
          }
          break;
        default:
          break;
      }
    },
    [currentPage, goToPage, handleZoomStep, isFallbackFullscreen, numPages, resetZoom, toggleFullscreen, zoom]
  );

  const handleStagePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (numPages < 1) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (gestureRef.current?.kind === 'touch') return;

      const mode = zoom > MIN_ZOOM ? 'pan' : 'swipe';
      gestureRef.current = {
        kind: 'pointer',
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startPanX: pan.x,
        startPanY: pan.y,
        mode,
      };
      if (mode === 'pan') {
        setIsPanning(true);
        try {
          e.currentTarget.setPointerCapture?.(e.pointerId);
        } catch {
          // Ignore in synthetic event environments
        }
      }
    },
    [numPages, pan.x, pan.y, zoom]
  );

  const handleStagePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const g = gestureRef.current;
      if (!g || g.kind !== 'pointer' || g.pointerId !== e.pointerId) return;
      if (g.mode === 'pan') {
        const next = clampPan(
          { x: g.startPanX + (e.clientX - g.startX), y: g.startPanY + (e.clientY - g.startY) },
          zoom
        );
        setPan(next);
      }
    },
    [clampPan, zoom]
  );

  const handleStagePointerEnd = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const g = gestureRef.current;
      if (!g || g.kind !== 'pointer' || g.pointerId !== e.pointerId) return;
      gestureRef.current = null;
      setIsPanning(false);
      try {
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }

      if (g.mode === 'swipe' && e.type === 'pointerup') {
        const dx = e.clientX - g.startX;
        const dy = e.clientY - g.startY;
        if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) {
            goToPage(currentPage + 1);
          } else {
            goToPage(currentPage - 1);
          }
        }
      }
    },
    [currentPage, goToPage]
  );

  const handleStageTouchStart = useCallback(
    (e: ReactTouchEvent<HTMLDivElement>) => {
      if (numPages < 1) return;
      if (e.touches.length === 2) {
        gestureRef.current = null;
        setIsPanning(false);
        const t0 = e.touches[0];
        const t1 = e.touches[1];
        const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
        if (dist > 0) {
          pinchRef.current = { initialDist: dist, initialZoom: zoom };
        }
        return;
      }
      if (e.touches.length === 1 && !gestureRef.current) {
        const t = e.touches[0];
        gestureRef.current = {
          kind: 'touch',
          startX: t.clientX,
          startY: t.clientY,
          startPanX: pan.x,
          startPanY: pan.y,
          mode: zoom > MIN_ZOOM ? 'pan' : 'swipe',
        };
        if (zoom > MIN_ZOOM) setIsPanning(true);
      }
    },
    [numPages, pan.x, pan.y, zoom]
  );

  const handleStageTouchMove = useCallback(
    (e: ReactTouchEvent<HTMLDivElement>) => {
      if (e.touches.length === 2 && pinchRef.current) {
        const t0 = e.touches[0];
        const t1 = e.touches[1];
        const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
        if (dist > 0) {
          applyZoom(pinchRef.current.initialZoom * (dist / pinchRef.current.initialDist));
        }
        return;
      }
      const g = gestureRef.current;
      if (!g || g.kind !== 'touch' || e.touches.length !== 1) return;
      if (g.mode === 'pan') {
        const t = e.touches[0];
        setPan(
          clampPan(
            { x: g.startPanX + (t.clientX - g.startX), y: g.startPanY + (t.clientY - g.startY) },
            zoom
          )
        );
      }
    },
    [applyZoom, clampPan, zoom]
  );

  const handleStageTouchEnd = useCallback(
    (e: ReactTouchEvent<HTMLDivElement>) => {
      if (e.touches.length < 2) {
        pinchRef.current = null;
      }
      const g = gestureRef.current;
      if (!g || g.kind !== 'touch') return;
      gestureRef.current = null;
      setIsPanning(false);
      const changed = e.changedTouches[0];
      if (g.mode === 'swipe' && changed) {
        const dx = changed.clientX - g.startX;
        const dy = changed.clientY - g.startY;
        if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) {
            goToPage(currentPage + 1);
          } else {
            goToPage(currentPage - 1);
          }
        }
      }
    },
    [currentPage, goToPage]
  );

  const handleStageDoubleClick = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (numPages < 1) return;
      if (zoom > MIN_ZOOM) {
        resetZoom();
        return;
      }
      const rect = e.currentTarget.getBoundingClientRect();
      const offsetX = e.clientX - (rect.left + rect.width / 2);
      const offsetY = e.clientY - (rect.top + rect.height / 2);
      applyZoom(2, { x: -offsetX, y: -offsetY });
    },
    [applyZoom, numPages, resetZoom, zoom]
  );

  const handleStageWheel = useCallback(
    (e: ReactWheelEvent<HTMLDivElement>) => {
      if (numPages < 1 || (!e.ctrlKey && !e.metaKey)) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
      applyZoom(zoom + delta);
    },
    [applyZoom, numPages, zoom]
  );

  const pageFromProgressClientX = useCallback(
    (clientX: number, el: HTMLElement): number => {
      if (numPages <= 1) return 1;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return currentPage;
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      return Math.min(numPages, Math.max(1, Math.round(1 + ratio * (numPages - 1))));
    },
    [currentPage, numPages]
  );

  const handleProgressPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (numPages < 1) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      progressScrubRef.current = true;
      try {
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } catch {
        // Ignore
      }
      goToPage(pageFromProgressClientX(e.clientX, e.currentTarget));
    },
    [goToPage, numPages, pageFromProgressClientX]
  );

  const handleProgressPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!progressScrubRef.current || numPages < 1) return;
      goToPage(pageFromProgressClientX(e.clientX, e.currentTarget));
    },
    [goToPage, numPages, pageFromProgressClientX]
  );

  const handleProgressPointerEnd = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (!progressScrubRef.current) return;
    progressScrubRef.current = false;
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
  }, []);

  const handleProgressKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLDivElement>) => {
      if (numPages < 1) return;
      switch (e.key) {
        case 'ArrowLeft':
        case 'ArrowDown':
        case 'PageUp':
          e.preventDefault();
          e.stopPropagation();
          goToPage(currentPage - 1);
          break;
        case 'ArrowRight':
        case 'ArrowUp':
        case 'PageDown':
          e.preventDefault();
          e.stopPropagation();
          goToPage(currentPage + 1);
          break;
        case 'Home':
          e.preventDefault();
          e.stopPropagation();
          goToPage(1);
          break;
        case 'End':
          e.preventDefault();
          e.stopPropagation();
          goToPage(numPages);
          break;
        default:
          break;
      }
    },
    [currentPage, goToPage, numPages]
  );

  const box = useMemo(
    () => computeLetterboxSize(stageSize.width, stageSize.height),
    [stageSize.height, stageSize.width]
  );

  const slideDisplayW = Math.round((baseSlideSize.width || box.boxW) * zoom);
  const slideDisplayH = Math.round((baseSlideSize.height || box.boxH) * zoom);
  const showSkeletonOverlay =
    isDocLoading || (!docError && !slideError && renderedPageNum !== currentPage);

  const progressPercent =
    numPages <= 0 ? 0 : numPages === 1 ? 100 : ((currentPage - 1) / (numPages - 1)) * 100;

  const liveMessage = docError
    ? docError
    : isDocLoading
      ? `Loading ${title || 'presentation'}`
      : slideError
        ? slideError
        : numPages > 0
          ? `Slide ${currentPage} of ${numPages}${zoom > 1 ? `, zoom ${Math.round(zoom * 100)}%` : ''}`
          : '';

  const rootStyle = useMemo(
    () => (accent ? ({ '--sv-accent': accent } as CSSProperties) : undefined),
    [accent]
  );

  const rootClassName = [
    'sv-root',
    isFallbackFullscreen ? 'sv-root--fullscreen-fallback' : '',
    prefersReducedMotion ? 'sv-root--reduced-motion' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const pageNumbers = useMemo(
    () => Array.from({ length: numPages }, (_, idx) => idx + 1),
    [numPages]
  );

  return (
    <section
      ref={rootRef}
      className={rootClassName}
      style={rootStyle}
      aria-label={title ? `${title} slide viewer` : 'Slide viewer'}
      tabIndex={-1}
      onKeyDown={handleRootKeyDown}
    >
      <div className="sv-sr-only" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>

      <header className="sv-header">
        <div className="sv-title-wrap">
          <h2 className="sv-title" title={title}>
            {title || 'Presentation'}
          </h2>
          {numPages > 0 && (
            <span className="sv-badge" aria-hidden="true">
              {currentPage} / {numPages}
            </span>
          )}
        </div>

        <div className="sv-header-actions">
          {numPages > 1 && (
            <button
              type="button"
              className={`sv-btn${showThumbnails ? ' sv-btn--active' : ''}`}
              onClick={() => setShowThumbnails((prev) => !prev)}
              aria-pressed={showThumbnails}
              aria-label={showThumbnails ? 'Hide slide thumbnails' : 'Show slide thumbnails'}
              title={showThumbnails ? 'Hide thumbnails (T)' : 'Show thumbnails (T)'}
            >
              <svg
                className="sv-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </button>
          )}

          {allowDownload && (
            <button
              type="button"
              className="sv-btn"
              onClick={() => void handleDownload()}
              disabled={isDownloading}
              aria-busy={isDownloading}
              aria-label={isDownloading ? 'Downloading PDF' : 'Download PDF'}
              title="Download PDF"
            >
              <svg
                className="sv-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </button>
          )}

          <button
            type="button"
            className={`sv-btn${isFullscreen ? ' sv-btn--active' : ''}`}
            onClick={() => void toggleFullscreen()}
            aria-pressed={isFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit fullscreen (F)' : 'Fullscreen (F)'}
          >
            {isFullscreen ? (
              <svg
                className="sv-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="4 14 10 14 10 20" />
                <polyline points="20 10 14 10 14 4" />
                <line x1="14" y1="10" x2="21" y2="3" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            ) : (
              <svg
                className="sv-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {downloadError && (
        <div className="sv-toast" role="alert">
          <span className="sv-toast-text">{downloadError}</span>
          <button
            type="button"
            className="sv-btn sv-btn--ghost"
            onClick={() => setDownloadError(null)}
            aria-label="Dismiss download error"
          >
            <svg
              className="sv-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}

      <div className="sv-stage" aria-busy={isDocLoading || isSlideRendering}>
        <div
          ref={stageInnerRef}
          className={[
            'sv-stage-inner',
            zoom > MIN_ZOOM ? 'sv-stage-inner--zoomed' : '',
            isPanning ? 'sv-stage-inner--panning' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          role="region"
          aria-roledescription="slide"
          aria-label={numPages > 0 ? `Slide ${currentPage} of ${numPages}` : title || 'Slide stage'}
          tabIndex={0}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerEnd}
          onPointerCancel={handleStagePointerEnd}
          onTouchStart={handleStageTouchStart}
          onTouchMove={handleStageTouchMove}
          onTouchEnd={handleStageTouchEnd}
          onDoubleClick={handleStageDoubleClick}
          onWheel={handleStageWheel}
        >
          <div
            className={`sv-letterbox${zoom > MIN_ZOOM ? ' sv-letterbox--zoomed' : ''}`}
            style={
              box.boxW > 0 && box.boxH > 0
                ? { width: box.boxW, height: box.boxH }
                : undefined
            }
          >
            {docError || slideError ? (
              <div className="sv-error-card" role="alert">
                <svg
                  className="sv-error-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <p className="sv-error-message">{docError ?? slideError}</p>
                <button
                  type="button"
                  className="sv-btn sv-btn--primary"
                  onClick={() => {
                    if (docError) {
                      setReloadNonce((n) => n + 1);
                    } else {
                      setSlideRetryNonce((n) => n + 1);
                    }
                  }}
                >
                  <svg
                    className="sv-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="23 4 23 10 17 10" />
                    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                  </svg>
                  <span>Retry</span>
                </button>
              </div>
            ) : (
              <>
                {numPages > 0 && (
                  <div
                    className="sv-slide-surface"
                    style={{
                      width: slideDisplayW > 0 ? slideDisplayW : undefined,
                      height: slideDisplayH > 0 ? slideDisplayH : undefined,
                      transform: `translate3d(${pan.x}px, ${pan.y}px, 0)`,
                    }}
                  >
                    <canvas
                      ref={displayCanvasRef}
                      className={`sv-canvas${renderedPageNum !== currentPage ? ' sv-canvas--hidden' : ''}`}
                    />
                  </div>
                )}

                {showSkeletonOverlay && (
                  <div
                    className="sv-skeleton-frame"
                    role="status"
                    aria-label={isDocLoading ? 'Loading presentation' : `Loading slide ${currentPage}`}
                  >
                    <div className="sv-skeleton-inner" aria-hidden="true">
                      <div className="sv-skeleton-bar sv-skeleton-bar--title" />
                      <div className="sv-skeleton-bar sv-skeleton-bar--body" />
                      <div className="sv-skeleton-bar sv-skeleton-bar--body-short" />
                    </div>
                    <span className="sv-sr-only">
                      {isDocLoading ? 'Loading presentation...' : `Loading slide ${currentPage}...`}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="sv-controls">
        <div
          className="sv-progress"
          role="slider"
          tabIndex={numPages > 0 ? 0 : -1}
          aria-label="Slide progress"
          aria-valuemin={1}
          aria-valuemax={Math.max(1, numPages)}
          aria-valuenow={currentPage}
          aria-valuetext={numPages > 0 ? `Slide ${currentPage} of ${numPages}` : 'No slides loaded'}
          aria-disabled={numPages === 0}
          onPointerDown={handleProgressPointerDown}
          onPointerMove={handleProgressPointerMove}
          onPointerUp={handleProgressPointerEnd}
          onPointerCancel={handleProgressPointerEnd}
          onKeyDown={handleProgressKeyDown}
        >
          <div className="sv-progress-track">
            <div className="sv-progress-fill" style={{ width: `${progressPercent}%` }} />
            {numPages > 0 && (
              <div className="sv-progress-thumb" style={{ left: `${progressPercent}%` }} />
            )}
          </div>
        </div>

        <div className="sv-controls-row">
          <div className="sv-nav-group">
            <button
              type="button"
              className="sv-btn"
              onClick={() => goToPage(currentPage - 1)}
              disabled={numPages < 1 || currentPage <= 1}
              aria-label="Previous slide"
              title="Previous slide (Left Arrow)"
            >
              <svg
                className="sv-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <form className="sv-jump-form" onSubmit={handleJumpSubmit}>
              <label htmlFor={jumpInputId} className="sv-sr-only">
                Jump to slide number
              </label>
              <input
                id={jumpInputId}
                className="sv-jump-input"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={jumpValue}
                disabled={numPages < 1}
                aria-label="Current slide number"
                title="Type slide number and press Enter"
                onChange={(e) => setJumpValue(e.target.value.replace(/[^0-9]/g, ''))}
                onFocus={(e) => e.currentTarget.select()}
                onBlur={handleJumpBlur}
                onKeyDown={handleJumpKeyDown}
              />
              <span className="sv-jump-total" aria-hidden="true">
                / {numPages > 0 ? numPages : '–'}
              </span>
            </form>

            <button
              type="button"
              className="sv-btn"
              onClick={() => goToPage(currentPage + 1)}
              disabled={numPages < 1 || currentPage >= numPages}
              aria-label="Next slide"
              title="Next slide (Right Arrow)"
            >
              <svg
                className="sv-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          <div className="sv-zoom-group">
            <button
              type="button"
              className="sv-btn"
              onClick={() => handleZoomStep(-ZOOM_STEP)}
              disabled={numPages < 1 || zoom <= MIN_ZOOM}
              aria-label="Zoom out"
              title="Zoom out (-)"
            >
              <svg
                className="sv-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </button>

            <button
              type="button"
              className="sv-btn sv-btn--zoom-label"
              onClick={resetZoom}
              disabled={numPages < 1}
              aria-label={
                zoom === MIN_ZOOM
                  ? 'Zoom fit (100%)'
                  : `Reset zoom from ${Math.round(zoom * 100)}% to fit`
              }
              title="Reset zoom to fit (0)"
            >
              {zoom === MIN_ZOOM ? 'Fit' : `${Math.round(zoom * 100)}%`}
            </button>

            <button
              type="button"
              className="sv-btn"
              onClick={() => handleZoomStep(ZOOM_STEP)}
              disabled={numPages < 1 || zoom >= MAX_ZOOM}
              aria-label="Zoom in"
              title="Zoom in (+)"
            >
              <svg
                className="sv-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="11" y1="8" x2="11" y2="14" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {showThumbnails && numPages > 1 && (
        <nav className="sv-thumbs" aria-label="Slide thumbnails">
          <ul ref={thumbListRef} className="sv-thumbs-list">
            {pageNumbers.map((pageNum) => {
              const thumbSrc = thumbs[pageNum];
              const isActive = pageNum === currentPage;
              return (
                <li key={pageNum} className="sv-thumb-item">
                  <button
                    type="button"
                    data-thumb-page={pageNum}
                    className={`sv-thumb-btn${isActive ? ' sv-thumb-btn--active' : ''}`}
                    onClick={() => goToPage(pageNum)}
                    aria-label={`Go to slide ${pageNum}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="sv-thumb-surface">
                      {thumbSrc ? (
                        <img
                          src={thumbSrc}
                          alt=""
                          className="sv-thumb-img"
                          draggable={false}
                        />
                      ) : (
                        <span className="sv-thumb-skeleton" aria-hidden="true" />
                      )}
                    </span>
                    <span className="sv-thumb-badge" aria-hidden="true">
                      {pageNum}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </section>
  );
}
