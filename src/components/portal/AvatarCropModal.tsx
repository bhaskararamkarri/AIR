import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Check, RotateCcw, X, ZoomIn } from 'lucide-react';

interface AvatarCropModalProps {
  file: File | null;
  open: boolean;
  saving?: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (croppedBlob: Blob) => Promise<void> | void;
}

const PREVIEW_SIZE = 240;
const EXPORT_SIZE = 512;

export function AvatarCropModal({
  file,
  open,
  saving = false,
  onOpenChange,
  onConfirm,
}: AvatarCropModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragRef = useRef<{ x: number; y: number; startX: number; startY: number } | null>(null);

  const [ready, setReady] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!file || !open) {
      setReady(false);
      return;
    }
    setError(null);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      setReady(true);
    };
    img.onerror = () => {
      setError('Could not read the selected image. Choose a JPEG, PNG, or WebP image.');
    };
    img.src = objectUrl;
    return () => {
      URL.revokeObjectURL(objectUrl);
      imgRef.current = null;
    };
  }, [file, open]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img || !ready) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, PREVIEW_SIZE, PREVIEW_SIZE);
    const minSide = Math.min(img.width, img.height);
    const baseScale = PREVIEW_SIZE / minSide;
    const scale = baseScale * zoom;
    const drawW = img.width * scale;
    const drawH = img.height * scale;

    const maxOffsetX = Math.max(0, (drawW - PREVIEW_SIZE) / 2);
    const maxOffsetY = Math.max(0, (drawH - PREVIEW_SIZE) / 2);
    const cx = Math.max(-maxOffsetX, Math.min(maxOffsetX, offset.x));
    const cy = Math.max(-maxOffsetY, Math.min(maxOffsetY, offset.y));

    const drawX = (PREVIEW_SIZE - drawW) / 2 + cx;
    const drawY = (PREVIEW_SIZE - drawH) / 2 + cy;

    ctx.save();
    ctx.beginPath();
    ctx.arc(PREVIEW_SIZE / 2, PREVIEW_SIZE / 2, PREVIEW_SIZE / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.restore();
  }, [ready, zoom, offset]);

  const handleSave = async () => {
    const img = imgRef.current;
    if (!img || saving) return;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = EXPORT_SIZE;
    exportCanvas.height = EXPORT_SIZE;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    const minSide = Math.min(img.width, img.height);
    const baseScale = EXPORT_SIZE / minSide;
    const scale = baseScale * zoom;
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const ratio = EXPORT_SIZE / PREVIEW_SIZE;

    const maxOffsetX = Math.max(0, (drawW - EXPORT_SIZE) / 2);
    const maxOffsetY = Math.max(0, (drawH - EXPORT_SIZE) / 2);
    const cx = Math.max(-maxOffsetX, Math.min(maxOffsetX, offset.x * ratio));
    const cy = Math.max(-maxOffsetY, Math.min(maxOffsetY, offset.y * ratio));

    ctx.fillStyle = '#1E1C1E';
    ctx.fillRect(0, 0, EXPORT_SIZE, EXPORT_SIZE);
    ctx.drawImage(img, (EXPORT_SIZE - drawW) / 2 + cx, (EXPORT_SIZE - drawH) / 2 + cy, drawW, drawH);

    const blob = await new Promise<Blob | null>((resolve) =>
      exportCanvas.toBlob((b) => resolve(b), 'image/jpeg', 0.88),
    );
    if (!blob) {
      setError('Failed to compress profile image.');
      return;
    }
    await onConfirm(blob);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm" />
        <Dialog.Content className="air-bento-card fixed left-1/2 top-1/2 z-50 w-[min(92vw,24rem)] -translate-x-1/2 -translate-y-1/2 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <Dialog.Title className="text-base font-bold text-[var(--text-primary)]">
                Adjust profile picture
              </Dialog.Title>
              <Dialog.Description className="text-xs text-[var(--text-muted)]">
                Drag to center and zoom inside the circle
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close avatar cropper"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              >
                <X size={15} />
              </button>
            </Dialog.Close>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] p-2.5 text-xs text-[var(--semantic-neg)]"
            >
              {error}
            </p>
          )}

          <div className="flex justify-center">
            <div className="relative rounded-full p-1 ring-2 ring-[var(--accent-primary)]/40">
              <canvas
                ref={canvasRef}
                width={PREVIEW_SIZE}
                height={PREVIEW_SIZE}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  dragRef.current = {
                    x: e.clientX,
                    y: e.clientY,
                    startX: offset.x,
                    startY: offset.y,
                  };
                }}
                onPointerMove={(e) => {
                  const d = dragRef.current;
                  if (!d) return;
                  setOffset({
                    x: d.startX + (e.clientX - d.x),
                    y: d.startY + (e.clientY - d.y),
                  });
                }}
                onPointerUp={() => {
                  dragRef.current = null;
                }}
                className="block h-[220px] w-[220px] cursor-grab rounded-full touch-none bg-[var(--bg-elevated)] active:cursor-grabbing"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ZoomIn size={15} className="shrink-0 text-[var(--text-secondary)]" />
            <input
              type="range"
              min="1"
              max="3"
              step="0.05"
              value={zoom}
              aria-label="Zoom avatar"
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full accent-[var(--accent-primary)]"
            />
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setOffset({ x: 0, y: 0 });
              }}
              aria-label="Reset crop"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
            >
              <RotateCcw size={13} />
            </button>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              disabled={saving}
              onClick={() => onOpenChange(false)}
              className="h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 text-xs font-semibold text-[var(--text-primary)]"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!ready || saving}
              onClick={() => void handleSave()}
              className="inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-xs font-bold disabled:opacity-50"
              style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-fg)' }}
            >
              <Check size={14} />
              <span>{saving ? 'Uploading…' : 'Save photo'}</span>
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
