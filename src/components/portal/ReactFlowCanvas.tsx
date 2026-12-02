import { useMemo } from 'react';
import {
  Background,
  Controls,
  ReactFlow,
  type Edge,
  type Node,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useTheme } from '../../contexts/ThemeContext';

interface ReactFlowCanvasProps {
  jsonText: string;
  heightClass?: string;
}

export function ReactFlowCanvas({
  jsonText,
  heightClass = 'h-[360px] sm:h-[460px]',
}: ReactFlowCanvasProps) {
  const { theme } = useTheme();

  const parsed = useMemo(() => {
    try {
      const data = JSON.parse(jsonText) as { nodes?: Node[]; edges?: Edge[] };
      if (!Array.isArray(data.nodes) || !Array.isArray(data.edges)) {
        return { error: 'JSON must include "nodes" and "edges" arrays.' };
      }
      return { nodes: data.nodes, edges: data.edges, error: null };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Invalid ReactFlow JSON.',
      };
    }
  }, [jsonText]);

  if (parsed.error || !parsed.nodes || !parsed.edges) {
    return (
      <div className="rounded-lg border border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] p-4 text-xs text-[var(--semantic-neg)]">
        <p className="font-medium mb-1">React Flow JSON error</p>
        <p>{parsed.error}</p>
      </div>
    );
  }

  return (
    <div
      className={`w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] ${heightClass}`}
    >
      <ReactFlow
        nodes={parsed.nodes}
        edges={parsed.edges}
        fitView
        colorMode={theme === 'dark' ? 'dark' : 'light'}
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={16} size={1} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}
