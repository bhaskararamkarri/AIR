import { Suspense, lazy, useState } from 'react';
import { Maximize2, Minimize2, Network } from 'lucide-react';
import type { Mindmap } from '../../types/database';
import { StaticMindmapCanvas } from './StaticMindmapCanvas';

const MermaidCanvas = lazy(() =>
  import('./MermaidCanvas').then((m) => ({ default: m.MermaidCanvas })),
);
const ReactFlowCanvas = lazy(() =>
  import('./ReactFlowCanvas').then((m) => ({ default: m.ReactFlowCanvas })),
);

interface MindmapViewerProps {
  mindmaps: Mindmap[];
}

export function MindmapViewer({ mindmaps }: MindmapViewerProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  if (mindmaps.length === 0) {
    return (
      <div className="surface-card rounded-xl p-6 text-center">
        <Network className="mx-auto mb-2 h-6 w-6 text-[var(--text-muted)]" strokeWidth={1.5} />
        <p className="text-sm font-medium text-[var(--text-primary)]">
          No mindmaps published yet
        </p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Add a Mermaid diagram, ReactFlow JSON, or image/PDF from the Admin Dashboard
        </p>
      </div>
    );
  }

  const active = mindmaps[Math.min(selectedIdx, mindmaps.length - 1)];

  const renderCanvas = (heightClass: string) => {
    if (active.type === 'mermaid') {
      return (
        <Suspense
          fallback={
            <div className="flex h-[320px] items-center justify-center text-xs text-[var(--text-secondary)]">
              Rendering diagram
            </div>
          }
        >
          <MermaidCanvas code={active.code_or_json ?? ''} heightClass={heightClass} />
        </Suspense>
      );
    }
    if (active.type === 'reactflow') {
      return (
        <Suspense
          fallback={
            <div className="flex h-[320px] items-center justify-center text-xs text-[var(--text-secondary)]">
              Loading node canvas
            </div>
          }
        >
          <ReactFlowCanvas jsonText={active.code_or_json ?? ''} heightClass={heightClass} />
        </Suspense>
      );
    }
    return (
      <StaticMindmapCanvas
        type={active.type}
        fileUrl={active.file_url ?? ''}
        title={active.title}
        heightClass={heightClass}
      />
    );
  };

  return (
    <div className="space-y-3">
      {mindmaps.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {mindmaps.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`interactive-control min-h-[40px] shrink-0 rounded-lg border px-3 text-xs font-medium ${
                idx === selectedIdx
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
              }`}
            >
              {m.title}
            </button>
          ))}
        </div>
      )}

      <div className="surface-card rounded-xl p-3">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-medium text-[var(--text-primary)]">
              {active.title}
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              {active.type === 'mermaid' ? 'Mermaid diagram' : active.type} · Pinch or use controls
              to zoom
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFullscreen(true)}
            className="interactive-control flex min-h-[40px] shrink-0 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)]"
          >
            <Maximize2 className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
            <span>Fullscreen</span>
          </button>
        </div>

        {renderCanvas('h-[380px] sm:h-[480px]')}
      </div>

      {fullscreen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[var(--bg-canvas)] p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="truncate text-sm font-medium text-[var(--text-primary)]">
              {active.title}
            </h3>
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="interactive-control flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-medium text-[var(--text-primary)]"
            >
              <Minimize2 className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
              <span>Close</span>
            </button>
          </div>
          <div className="flex-1 min-h-0">{renderCanvas('h-full')}</div>
        </div>
      )}
    </div>
  );
}
