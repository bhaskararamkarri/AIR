import { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import { useTheme } from '../../contexts/ThemeContext';

interface MermaidCanvasProps {
  code: string;
  heightClass?: string;
}

export function MermaidCanvas({ code, heightClass = 'h-[360px] sm:h-[460px]' }: MermaidCanvasProps) {
  const { theme } = useTheme();
  const rawId = useId();
  const renderId = `mermaid_${rawId.replace(/[^a-zA-Z0-9_]/g, '')}_${theme}`;
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const trimmed = code.trim();
    if (!trimmed) {
      setSvg('');
      setError('No Mermaid diagram code provided.');
      return;
    }

    mermaid.initialize({
      startOnLoad: false,
      theme: theme === 'dark' ? 'dark' : 'default',
      securityLevel: 'strict',
      flowchart: { htmlLabels: true, curve: 'basis' },
    });

    mermaid
      .render(renderId, trimmed)
      .then(({ svg: out }) => {
        if (!cancelled) {
          setSvg(out);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setSvg('');
          setError(err instanceof Error ? err.message : 'Invalid Mermaid diagram syntax.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [code, renderId, theme]);

  if (error) {
    return (
      <div className="rounded-lg border border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] p-4 text-xs text-[var(--semantic-neg)]">
        <p className="font-medium mb-1">Mermaid syntax error</p>
        <pre className="whitespace-pre-wrap break-words opacity-90">{error}</pre>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] ${heightClass}`}
    >
      <TransformWrapper initialScale={1} minScale={0.4} maxScale={4} centerOnInit>
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            <div className="absolute right-2 top-2 z-10 flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1">
              <button
                type="button"
                onClick={() => zoomIn()}
                aria-label="Zoom in diagram"
                className="interactive-control flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <ZoomIn className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => zoomOut()}
                aria-label="Zoom out diagram"
                className="interactive-control flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <ZoomOut className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => resetTransform()}
                aria-label="Reset diagram zoom"
                className="interactive-control flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
            <TransformComponent
              wrapperStyle={{ width: '100%', height: '100%' }}
              contentStyle={{
                width: '100%',
                minHeight: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem',
              }}
            >
              <div
                className="max-w-full [&_svg]:max-w-full [&_svg]:h-auto"
                dangerouslySetInnerHTML={{ __html: svg }}
              />
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
}
