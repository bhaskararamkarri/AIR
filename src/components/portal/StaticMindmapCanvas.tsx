import { useMediaUrl } from '../../lib/useMediaUrl';
import { ExternalLink, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';

interface StaticMindmapCanvasProps {
  type: 'image' | 'pdf';
  fileUrl: string;
  title: string;
  heightClass?: string;
}

export function StaticMindmapCanvas({
  type,
  fileUrl: reference,
  title,
  heightClass = 'h-[360px] sm:h-[480px]',
}: StaticMindmapCanvasProps) {
  const fileUrl = useMediaUrl(reference, 'mindmaps', type);
  if (!fileUrl) {
    return (
      <div className="rounded-lg border border-[var(--semantic-warn)]/40 bg-[var(--semantic-warn-soft)] p-4 text-xs text-[var(--semantic-warn)]">
        Mindmap file unavailable
      </div>
    );
  }

  if (type === 'pdf') {
    return (
      <div className="space-y-2">
        <div
          className={`w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] ${heightClass}`}
        >
          <iframe
            src={fileUrl}
            title={title}
            className="h-full w-full border-0"
          />
        </div>
        <a
          href={fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="interactive-control inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)]"
        >
          <ExternalLink className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
          <span>Open or download PDF</span>
        </a>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] ${heightClass}`}
    >
      <TransformWrapper initialScale={1} minScale={0.5} maxScale={10} centerOnInit>
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            <div className="absolute right-2 top-2 z-10 flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1">
              <button
                type="button"
                onClick={() => zoomIn()}
                aria-label="Zoom in mindmap image"
                className="interactive-control flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <ZoomIn className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => zoomOut()}
                aria-label="Zoom out mindmap image"
                className="interactive-control flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <ZoomOut className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => resetTransform()}
                aria-label="Reset mindmap image zoom"
                className="interactive-control flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
            <TransformComponent
              wrapperStyle={{ width: '100%', height: '100%' }}
              contentStyle={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={fileUrl}
                alt={title}
                className="max-h-full max-w-full object-contain select-none"
              />
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
}
