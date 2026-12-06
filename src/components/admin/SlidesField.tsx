import {
  Component,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import {
  deleteChapterSlide,
  getChapterSlide,
  saveChapterSlide,
  slidePdfUrl,
  type ChapterSlide,
} from '../../lib/chapterSlides';
import { supabase } from '../../lib/supabase';

const SlideViewer = lazy(() => import('../portal/SlideViewer'));

const MAX_PDF_BYTES = 25 * 1024 * 1024;

interface ViewerErrorBoundaryProps {
  children: ReactNode;
  resetKey: string;
  onClose?: () => void;
}

interface ViewerErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class ViewerErrorBoundary extends Component<
  ViewerErrorBoundaryProps,
  ViewerErrorBoundaryState
> {
  constructor(props: ViewerErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: unknown): ViewerErrorBoundaryState {
    return {
      hasError: true,
      message:
        error instanceof Error && error.message
          ? error.message
          : 'Unable to render the PDF preview.',
    };
  }

  componentDidUpdate(prevProps: ViewerErrorBoundaryProps): void {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, message: '' });
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-500"
        >
          <p className="font-medium">PDF preview failed to load</p>
          <p className="mt-1 opacity-90">{this.state.message}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent,#2563eb)]"
            >
              Retry preview
            </button>
            {this.props.onClose && (
              <button
                type="button"
                onClick={this.props.onClose}
                className="rounded-md border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent,#2563eb)]"
              >
                Close preview
              </button>
            )}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KiB', 'MiB', 'GiB'];
  let value = bytes / 1024;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  return `${value.toFixed(value >= 10 ? 1 : 2)} ${units[unitIndex]}`;
}

function formatTimestamp(iso: string): string {
  if (!iso) return 'Unknown';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === 'string' && error.trim()) return error;
  return fallback;
}

function isPdfFile(file: File): boolean {
  const mime = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  if (mime === 'application/pdf') return true;
  if (mime === '' && name.endsWith('.pdf')) return true;
  return false;
}

function isChapterSlide(value: unknown): value is ChapterSlide {
  return Boolean(
    value &&
      typeof value === 'object' &&
      'path' in value &&
      'filename' in value,
  );
}

export function SlidesField({ chapterId }: { chapterId: string }) {
  const headingId = useId();
  const fileInputId = useId();
  const fileHintId = useId();
  const allowDownloadId = useId();
  const previewHeadingId = useId();
  const storedPreviewHeadingId = useId();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const loadSeqRef = useRef(0);
  const isMountedRef = useRef(true);

  const [slide, setSlide] = useState<ChapterSlide | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [confirmingDelete, setConfirmingDelete] = useState<boolean>(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedBlobUrl, setSelectedBlobUrl] = useState<string | null>(null);
  const [showSelectedPreview, setShowSelectedPreview] = useState<boolean>(true);
  const [selectedPreviewPage, setSelectedPreviewPage] = useState<number>(1);

  const [allowDownload, setAllowDownload] = useState<boolean>(false);

  const [showStoredPreview, setShowStoredPreview] = useState<boolean>(false);
  const [storedAccessToken, setStoredAccessToken] = useState<string | undefined>(
    undefined,
  );
  const [isPreparingStoredPreview, setIsPreparingStoredPreview] =
    useState<boolean>(false);
  const [storedPreviewPage, setStoredPreviewPage] = useState<number>(1);

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (selectedBlobUrl) {
        URL.revokeObjectURL(selectedBlobUrl);
      }
    };
  }, [selectedBlobUrl]);

  const fetchAccessToken = useCallback(async (): Promise<string | undefined> => {
    try {
      const client = supabase as
        | {
            auth?: {
              getSession?: () => Promise<{
                data?: { session?: { access_token?: string | null } | null };
              }>;
            };
          }
        | null
        | undefined;
      if (!client?.auth?.getSession) {
        return undefined;
      }
      const response = await client.auth.getSession();
      return response?.data?.session?.access_token ?? undefined;
    } catch {
      return undefined;
    }
  }, []);

  const loadSlide = useCallback(async () => {
    const seq = ++loadSeqRef.current;
    if (!chapterId) {
      setSlide(null);
      setIsLoading(false);
      setErrorMessage('Missing chapter identifier.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const data = await getChapterSlide(chapterId);
      if (!isMountedRef.current || seq !== loadSeqRef.current) return;
      setSlide(data);
      setAllowDownload(data ? Boolean(data.allow_download) : false);
    } catch (error) {
      if (!isMountedRef.current || seq !== loadSeqRef.current) return;
      setErrorMessage(
        getErrorMessage(error, 'Failed to load chapter slides.'),
      );
    } finally {
      if (isMountedRef.current && seq === loadSeqRef.current) {
        setIsLoading(false);
      }
    }
  }, [chapterId]);

  useEffect(() => {
    void loadSlide();
  }, [loadSlide]);

  const clearSelectedFile = useCallback(() => {
    setSelectedFile(null);
    setSelectedBlobUrl(null);
    setSelectedPreviewPage(1);
    setShowSelectedPreview(true);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    setStatusMessage(null);

    const file = event.target.files?.[0] ?? null;
    if (!file) {
      clearSelectedFile();
      return;
    }

    if (!isPdfFile(file)) {
      clearSelectedFile();
      setErrorMessage('Please select a valid PDF file (.pdf).');
      return;
    }

    if (file.size === 0) {
      clearSelectedFile();
      setErrorMessage('The selected PDF file is empty.');
      return;
    }

    if (file.size > MAX_PDF_BYTES) {
      clearSelectedFile();
      setErrorMessage(
        `File size (${formatBytes(file.size)}) exceeds the 25 MiB maximum limit.`,
      );
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setSelectedBlobUrl(objectUrl);
    setSelectedPreviewPage(1);
    setShowSelectedPreview(true);
    setStatusMessage(
      `Selected ${file.name} (${formatBytes(file.size)}) for preview.`,
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedFile || isSaving || isDeleting) return;

    setIsSaving(true);
    setErrorMessage(null);
    setStatusMessage(null);
    setConfirmingDelete(false);

    try {
      const saved: unknown = await saveChapterSlide(
        chapterId,
        selectedFile,
        allowDownload,
        slide?.path ?? null,
      );
      const nextSlide = isChapterSlide(saved)
        ? saved
        : await getChapterSlide(chapterId);

      if (!isMountedRef.current) return;

      setSlide(nextSlide);
      setAllowDownload(nextSlide ? Boolean(nextSlide.allow_download) : false);
      clearSelectedFile();
      setShowStoredPreview(false);
      setStoredAccessToken(undefined);
      setStoredPreviewPage(1);
      setStatusMessage(
        slide
          ? 'Chapter slides replaced successfully.'
          : 'Chapter slides uploaded successfully.',
      );
    } catch (error) {
      if (!isMountedRef.current) return;
      setErrorMessage(
        getErrorMessage(error, 'Failed to save chapter slides.'),
      );
    } finally {
      if (isMountedRef.current) {
        setIsSaving(false);
      }
    }
  };

  const handleToggleStoredPreview = async () => {
    if (!slide) return;

    if (showStoredPreview) {
      setShowStoredPreview(false);
      return;
    }

    setErrorMessage(null);
    setIsPreparingStoredPreview(true);
    try {
      const token = await fetchAccessToken();
      if (!isMountedRef.current) return;
      setStoredAccessToken(token);
      setStoredPreviewPage(1);
      setShowStoredPreview(true);
    } catch (error) {
      if (!isMountedRef.current) return;
      setErrorMessage(
        getErrorMessage(error, 'Unable to initialize PDF preview.'),
      );
    } finally {
      if (isMountedRef.current) {
        setIsPreparingStoredPreview(false);
      }
    }
  };

  const handleConfirmDelete = async () => {
    if (!slide || isDeleting || isSaving) return;

    setIsDeleting(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      await deleteChapterSlide(chapterId, slide.path);
      if (!isMountedRef.current) return;

      setSlide(null);
      setAllowDownload(false);
      setConfirmingDelete(false);
      setShowStoredPreview(false);
      setStoredAccessToken(undefined);
      setStoredPreviewPage(1);
      setStatusMessage('Chapter slides deleted.');
    } catch (error) {
      if (!isMountedRef.current) return;
      setErrorMessage(
        getErrorMessage(error, 'Failed to delete chapter slides.'),
      );
    } finally {
      if (isMountedRef.current) {
        setIsDeleting(false);
      }
    }
  };

  const isBusy = isLoading || isSaving || isDeleting;
  const storedPdfUrl = slide ? slidePdfUrl(chapterId, slide.path) : '';

  return (
    <section
      aria-labelledby={headingId}
      aria-busy={isBusy}
      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 text-[var(--text-primary)] shadow-sm"
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <h2 id={headingId} className="text-base font-semibold tracking-tight">
            Chapter Slides (PDF)
          </h2>
          <p className="mt-1 text-xs opacity-75">
            Upload or replace the slide deck for this chapter. Maximum file size
            is 25 MiB.
          </p>
        </div>
        {slide && (
          <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 text-xs font-medium">
            {slide.allow_download ? 'Downloads enabled' : 'View only'}
          </span>
        )}
      </header>

      <div className="mt-4 space-y-4">
        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-sm text-emerald-600 dark:text-emerald-400"
          >
            {statusMessage}
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-600 dark:text-red-400"
          >
            <span>{errorMessage}</span>
            {!slide && !isLoading && (
              <button
                type="button"
                onClick={() => void loadSlide()}
                className="rounded border border-current px-2.5 py-1 text-xs font-medium hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent,#2563eb)]"
              >
                Retry
              </button>
            )}
          </div>
        )}

        {isLoading ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-lg border border-[var(--border-subtle)] p-4 text-sm opacity-75"
          >
            Loading current chapter slides...
          </div>
        ) : slide ? (
          <div className="rounded-lg border border-[var(--border-subtle)] p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <dl className="grid min-w-0 flex-1 grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                <div className="min-w-0 sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wide opacity-65">
                    Current file
                  </dt>
                  <dd
                    className="mt-0.5 truncate font-medium"
                    title={slide.filename}
                  >
                    {slide.filename}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide opacity-65">
                    File size
                  </dt>
                  <dd className="mt-0.5 font-medium">
                    {formatBytes(slide.size_bytes)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide opacity-65">
                    Pages
                  </dt>
                  <dd className="mt-0.5 font-medium">
                    {typeof slide.page_count === 'number'
                      ? `${slide.page_count} ${slide.page_count === 1 ? 'page' : 'pages'}`
                      : 'Unknown'}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wide opacity-65">
                    Last updated
                  </dt>
                  <dd className="mt-0.5 text-xs opacity-85">
                    {formatTimestamp(slide.updated_at)}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleToggleStoredPreview()}
                  disabled={isBusy || isPreparingStoredPreview}
                  aria-expanded={showStoredPreview}
                  className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent,#2563eb)]"
                >
                  {isPreparingStoredPreview
                    ? 'Loading preview...'
                    : showStoredPreview
                      ? 'Hide stored PDF'
                      : 'Preview stored PDF'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setErrorMessage(null);
                    setConfirmingDelete(true);
                  }}
                  disabled={isBusy || confirmingDelete}
                  className="rounded-lg border border-red-500/40 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50 dark:text-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                >
                  Delete slides
                </button>
              </div>
            </div>

            {confirmingDelete && (
              <div
                role="alertdialog"
                aria-modal="false"
                aria-label="Confirm slide deletion"
                className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm"
              >
                <p className="font-medium text-red-600 dark:text-red-400">
                  Delete &ldquo;{slide.filename}&rdquo;? This cannot be undone.
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmingDelete(false)}
                    disabled={isDeleting}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:opacity-85 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent,#2563eb)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleConfirmDelete()}
                    disabled={isDeleting}
                    className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                  >
                    {isDeleting ? 'Deleting...' : 'Confirm delete'}
                  </button>
                </div>
              </div>
            )}

            {showStoredPreview && storedPdfUrl && (
              <section
                aria-labelledby={storedPreviewHeadingId}
                className="mt-4 border-t border-[var(--border-subtle)] pt-4"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3
                    id={storedPreviewHeadingId}
                    className="text-xs font-semibold uppercase tracking-wide opacity-75"
                  >
                    Stored PDF preview (Page {storedPreviewPage})
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowStoredPreview(false)}
                    className="rounded px-2 py-1 text-xs font-medium opacity-80 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent,#2563eb)]"
                  >
                    Close
                  </button>
                </div>
                <ViewerErrorBoundary
                  resetKey={`stored-${slide.path}-${slide.updated_at}`}
                  onClose={() => setShowStoredPreview(false)}
                >
                  <Suspense
                    fallback={
                      <div
                        role="status"
                        className="rounded-lg border border-[var(--border-subtle)] p-6 text-center text-sm opacity-75"
                      >
                        Loading PDF viewer...
                      </div>
                    }
                  >
                    <SlideViewer
                      url={storedPdfUrl}
                      title={slide.filename}
                      initialPage={1}
                      allowDownload={slide.allow_download}
                      accessToken={storedAccessToken}
                      onPageChange={setStoredPreviewPage}
                    />
                  </Suspense>
                </ViewerErrorBoundary>
              </section>
            )}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed border-[var(--border-subtle)] p-4 text-sm opacity-75">
            No slides uploaded for this chapter yet.
          </p>
        )}

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          <fieldset
            disabled={isSaving || isDeleting}
            className="space-y-4 disabled:opacity-60"
          >
            <legend className="sr-only">
              {slide ? 'Replace chapter slides' : 'Upload chapter slides'}
            </legend>

            <div>
              <label
                htmlFor={fileInputId}
                className="block text-sm font-medium"
              >
                {slide ? 'Replace with a new PDF' : 'Select PDF file'}
              </label>
              <input
                ref={fileInputRef}
                id={fileInputId}
                type="file"
                accept="application/pdf,.pdf"
                aria-describedby={fileHintId}
                onChange={handleFileChange}
                className="mt-1.5 block w-full cursor-pointer rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-sm text-[var(--text-primary)] file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-[var(--accent,#2563eb)] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent,#2563eb)]"
              />
              <p id={fileHintId} className="mt-1 text-xs opacity-70">
                PDF files only (.pdf), up to 25 MiB.
              </p>
            </div>

            {selectedFile && selectedBlobUrl && (
              <div className="rounded-lg border border-[var(--border-subtle)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      Selected: {selectedFile.name}
                    </p>
                    <p className="text-xs opacity-75">
                      Size: {formatBytes(selectedFile.size)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setShowSelectedPreview((prev) => !prev)
                      }
                      aria-expanded={showSelectedPreview}
                      className="rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-medium hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent,#2563eb)]"
                    >
                      {showSelectedPreview ? 'Hide preview' : 'Show preview'}
                    </button>
                    <button
                      type="button"
                      onClick={clearSelectedFile}
                      className="rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-medium hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent,#2563eb)]"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                {showSelectedPreview && (
                  <section
                    aria-labelledby={previewHeadingId}
                    className="mt-4 border-t border-[var(--border-subtle)] pt-4"
                  >
                    <h3
                      id={previewHeadingId}
                      className="mb-2 text-xs font-semibold uppercase tracking-wide opacity-75"
                    >
                      Selected file preview (Page {selectedPreviewPage})
                    </h3>
                    <ViewerErrorBoundary
                      resetKey={selectedBlobUrl}
                      onClose={() => setShowSelectedPreview(false)}
                    >
                      <Suspense
                        fallback={
                          <div
                            role="status"
                            className="rounded-lg border border-[var(--border-subtle)] p-6 text-center text-sm opacity-75"
                          >
                            Loading PDF viewer...
                          </div>
                        }
                      >
                        <SlideViewer
                          url={selectedBlobUrl}
                          title={selectedFile.name}
                          initialPage={1}
                          allowDownload={allowDownload}
                          onPageChange={setSelectedPreviewPage}
                        />
                      </Suspense>
                    </ViewerErrorBoundary>
                  </section>
                )}
              </div>
            )}

            <div className="flex items-center gap-2.5">
              <input
                id={allowDownloadId}
                type="checkbox"
                checked={allowDownload}
                onChange={(e) => setAllowDownload(e.target.checked)}
                className="h-4 w-4 rounded border-[var(--border-subtle)] accent-[var(--accent,#2563eb)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent,#2563eb)]"
              />
              <label
                htmlFor={allowDownloadId}
                className="cursor-pointer select-none text-sm"
              >
                Allow students to download PDF
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              <button
                type="submit"
                disabled={!selectedFile || isBusy}
                className="rounded-lg bg-[var(--accent,#2563eb)] px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent,#2563eb)]"
              >
                {isSaving
                  ? slide
                    ? 'Replacing slides...'
                    : 'Uploading slides...'
                  : slide
                    ? 'Replace slides'
                    : 'Upload slides'}
              </button>
            </div>
          </fieldset>
        </form>
      </div>
    </section>
  );
}
