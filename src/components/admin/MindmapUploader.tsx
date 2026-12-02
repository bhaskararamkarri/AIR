import { useEffect, useState, type ChangeEvent } from 'react';
import { Check, FileUp, Network, Trash2 } from 'lucide-react';
import {
  createMindmap,
  deleteMindmap,
  listMindmapsForChapter,
  uploadMindmapAsset,
} from '../../lib/api';
import type { ChapterWithCounts, Mindmap } from '../../types/database';
import { MermaidCanvas } from '../portal/MermaidCanvas';
import { ReactFlowCanvas } from '../portal/ReactFlowCanvas';
import { StaticMindmapCanvas } from '../portal/StaticMindmapCanvas';

interface MindmapUploaderProps {
  chapters: ChapterWithCounts[];
  onRefresh: () => Promise<void>;
}

const SAMPLE_MERMAID = `flowchart TD
  A["Restriction Enzyme"] --> B["Recognizes Palindrome"]
  B --> C["Cuts Sugar-Phosphate Backbone"]
  C --> D["Sticky Ends + DNA Ligase"]`;

const SAMPLE_REACTFLOW = JSON.stringify(
  {
    nodes: [
      { id: '1', position: { x: 120, y: 20 }, data: { label: 'PCR Cycle' } },
      { id: '2', position: { x: 20, y: 120 }, data: { label: 'Denaturation (94°C)' } },
      { id: '3', position: { x: 220, y: 120 }, data: { label: 'Annealing & Extension' } },
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2', animated: true },
      { id: 'e1-3', source: '1', target: '3', animated: true },
    ],
  },
  null,
  2,
);

export function MindmapUploader({ chapters, onRefresh }: MindmapUploaderProps) {
  const [chapterId, setChapterId] = useState(chapters[0]?.id ?? '');
  const [modeTab, setModeTab] = useState<'interactive' | 'static'>('interactive');
  const [interactiveType, setInteractiveType] = useState<'mermaid' | 'reactflow'>('mermaid');
  const [title, setTitle] = useState('');
  const [codeOrJson, setCodeOrJson] = useState(SAMPLE_MERMAID);
  const [staticType, setStaticType] = useState<'image' | 'pdf'>('image');
  const [fileUrl, setFileUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [existing, setExisting] = useState<Mindmap[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!chapterId && chapters.length > 0) setChapterId(chapters[0].id);
  }, [chapters, chapterId]);

  const loadExisting = async (cid: string) => {
    if (!cid) return;
    const rows = await listMindmapsForChapter(cid);
    setExisting(rows);
  };

  useEffect(() => {
    loadExisting(chapterId);
  }, [chapterId]);

  const handleInteractiveTypeSwitch = (next: 'mermaid' | 'reactflow') => {
    setInteractiveType(next);
    setCodeOrJson(next === 'mermaid' ? SAMPLE_MERMAID : SAMPLE_REACTFLOW);
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !chapterId) return;
    setUploading(true);
    setError(null);
    try {
      const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      setStaticType(isPdf ? 'pdf' : 'image');
      if (!title.trim()) {
        setTitle(file.name.replace(/\.[^.]+$/, ''));
      }
      const url = await uploadMindmapAsset(file, chapterId);
      setFileUrl(url);
      setStatus('Asset uploaded and ready to save');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!chapterId || !title.trim()) {
      setError('Select a chapter and provide a mindmap title');
      return;
    }
    setSaving(true);
    setError(null);
    setStatus(null);
    try {
      if (modeTab === 'interactive') {
        await createMindmap({
          chapter_id: chapterId,
          title: title.trim(),
          type: interactiveType,
          code_or_json: codeOrJson,
          file_url: null,
        });
      } else {
        if (!fileUrl.trim()) {
          throw new Error('Upload a PNG, SVG, or PDF file or paste a public URL first');
        }
        await createMindmap({
          chapter_id: chapterId,
          title: title.trim(),
          type: staticType,
          code_or_json: null,
          file_url: fileUrl.trim(),
        });
      }
      setStatus('Mindmap saved');
      setTitle('');
      await loadExisting(chapterId);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save mindmap');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteMindmap(id);
    await loadExisting(chapterId);
    await onRefresh();
  };

  return (
    <div className="space-y-4">
      <div className="surface-card rounded-xl p-4 space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-xs font-medium">
            <span className="text-[var(--text-secondary)]">Chapter</span>
            <select
              value={chapterId}
              onChange={(e) => setChapterId(e.target.value)}
              className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            >
              {chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.subject} · {ch.title}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-medium">
            <span className="text-[var(--text-secondary)]">Mindmap title</span>
            <input
              type="text"
              placeholder="Steps of rDNA Technology"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1">
          <button
            type="button"
            onClick={() => setModeTab('interactive')}
            className={`interactive-control min-h-[40px] rounded-md text-xs font-medium ${
              modeTab === 'interactive'
                ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            Interactive (Mermaid / Flow)
          </button>
          <button
            type="button"
            onClick={() => setModeTab('static')}
            className={`interactive-control min-h-[40px] rounded-md text-xs font-medium ${
              modeTab === 'static'
                ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            Static file (PNG / SVG / PDF)
          </button>
        </div>

        {modeTab === 'interactive' ? (
          <div className="space-y-3">
            <div className="flex gap-2">
              {(['mermaid', 'reactflow'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => handleInteractiveTypeSwitch(t)}
                  className={`interactive-control min-h-[36px] rounded-lg border px-3 text-xs font-medium capitalize ${
                    interactiveType === t
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <textarea
              rows={7}
              value={codeOrJson}
              onChange={(e) => setCodeOrJson(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono text-xs text-[var(--text-primary)]"
            />

            <div>
              <p className="mb-1.5 text-xs font-medium text-[var(--text-secondary)]">
                Rendered preview
              </p>
              {interactiveType === 'mermaid' ? (
                <MermaidCanvas code={codeOrJson} heightClass="h-[300px]" />
              ) : (
                <ReactFlowCanvas jsonText={codeOrJson} heightClass="h-[300px]" />
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <label className="flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] p-4 text-center">
              <FileUp className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
              <span className="text-xs font-medium text-[var(--text-primary)]">
                {uploading ? 'Uploading asset' : 'Select PNG, SVG, or PDF file'}
              </span>
              <input
                type="file"
                accept="image/png,image/svg+xml,image/jpeg,image/webp,application/pdf"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>

            <label className="block space-y-1 text-xs font-medium">
              <span className="text-[var(--text-secondary)]">Public file URL</span>
              <input
                type="url"
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                placeholder="https://example.com/diagram.png"
                className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
              />
            </label>

            {fileUrl && (
              <StaticMindmapCanvas
                type={staticType}
                fileUrl={fileUrl}
                title={title || 'Preview'}
                heightClass="h-[280px]"
              />
            )}
          </div>
        )}

        {error && (
          <p className="rounded-lg border border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] p-2.5 text-xs text-[var(--semantic-neg)]">
            {error}
          </p>
        )}
        {status && (
          <p className="flex items-center gap-2 rounded-lg border border-[var(--semantic-pos)]/40 bg-[var(--semantic-pos-soft)] p-2.5 text-xs text-[var(--semantic-pos)]">
            <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            <span>{status}</span>
          </p>
        )}

        <button
          type="button"
          disabled={saving || uploading}
          onClick={handleSave}
          className="interactive-control flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-4 text-sm font-medium text-[var(--cta-fg)] disabled:opacity-50"
        >
          <Network className="h-4 w-4" strokeWidth={1.5} />
          <span>{saving ? 'Saving mindmap' : 'Save mindmap'}</span>
        </button>
      </div>

      {existing.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-medium text-[var(--text-secondary)] tabular-nums">
            Saved mindmaps ({existing.length})
          </h3>
          <div className="surface-card divide-y divide-[var(--border-subtle)] rounded-xl overflow-hidden">
            {existing.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between gap-2 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                    {m.title}
                  </p>
                  <p className="font-mono text-xs text-[var(--text-muted)]">{m.type}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(m.id)}
                  aria-label={`Delete ${m.title}`}
                  className="interactive-control flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--semantic-neg)]"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
