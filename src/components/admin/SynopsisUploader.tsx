import { useEffect, useState } from 'react';
import { pinOutline, readLessons } from '../../lib/outline';
import { LessonReader } from '../portal/LessonReader';
import { Check, Save, Smartphone } from 'lucide-react';
import { getSynopsisForChapter, upsertSynopsis } from '../../lib/api';
import type { ChapterWithCounts } from '../../types/database';
import { SynopsisViewer } from '../portal/SynopsisViewer';

interface SynopsisUploaderProps {
  chapters: ChapterWithCounts[];
  onRefresh: () => Promise<void>;
}

function parseLinesOrJsonArray(raw: string): string[] {
  const trimmed = raw.trim();
  if (!trimmed) return [];
  if (trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed.map((x) => String(x).trim()).filter(Boolean);
      }
    } catch {
      // fall through to newline parsing
    }
  }
  return trimmed
    .split('\n')
    .map((line) => line.replace(/^[-*•\d.)\s]+/, '').trim())
    .filter(Boolean);
}

export function SynopsisUploader({ chapters, onRefresh }: SynopsisUploaderProps) {
  const [selectedChapterId, setSelectedChapterId] = useState<string>(chapters[0]?.id ?? '');
  const chapterSlug = chapters.find((ch) => ch.id === selectedChapterId)?.slug ?? '';
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [markdown, setMarkdown] = useState('');
  const [trapInput, setTrapInput] = useState('');
  const [capsuleInput, setCapsuleInput] = useState('');
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [loadedId, setLoadedId] = useState('');
  const [loadVersion, setLoadVersion] = useState(0);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedChapterId && chapters.length > 0) {
      setSelectedChapterId(chapters[0].id);
    }
  }, [chapters, selectedChapterId]);

  useEffect(() => {
    if (!selectedChapterId) return;
    let active = true;
    setLoadedId('');
    setError(null);
    getSynopsisForChapter(selectedChapterId)
      .then((syn) => {
        if (!active) return;
        setLoadedId(selectedChapterId);
        if (syn) {
          setMarkdown(pinOutline(syn.markdown_content, chapterSlug));
          setTrapInput(syn.trap_lines.join('\n'));
          setCapsuleInput(syn.revision_capsule.join('\n'));
        } else {
          setMarkdown('');
          setTrapInput('');
          setCapsuleInput('');
        }
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load notes.');
      });
    return () => {
      active = false;
    };
  }, [selectedChapterId, chapterSlug, loadVersion]);

  const outline = readLessons(markdown, chapterSlug);
  const parsedTraps = parseLinesOrJsonArray(trapInput);
  const parsedCapsule = parseLinesOrJsonArray(capsuleInput);

  const handleSave = async (publishChapter: boolean) => {
    if (!selectedChapterId || loadedId !== selectedChapterId) {
      setError('Select a chapter first');
      return;
    }
    setSaving(true);
    setError(null);
    setStatus(null);
    try {
      await upsertSynopsis({
        chapter_id: selectedChapterId,
        chapterSlug,
        markdown_content: pinOutline(markdown, chapterSlug),
        trap_lines: parsedTraps,
        revision_capsule: parsedCapsule,
        publishChapter,
      });
      setStatus(publishChapter ? 'Synopsis saved and chapter published' : 'Synopsis draft saved');
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save synopsis');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <select
          value={selectedChapterId}
          onChange={(e) => setSelectedChapterId(e.target.value)}
          className="h-11 w-full sm:max-w-sm rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-sm font-medium text-[var(--text-primary)]"
        >
          {chapters.map((ch) => (
            <option key={ch.id} value={ch.id}>
              {ch.subject} · Cl.{ch.class_level} Ch.{ch.chapter_number} · {ch.title}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => setShowMobilePreview((p) => !p)}
          className="interactive-control flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 text-xs font-medium text-[var(--text-primary)] lg:hidden"
        >
          <Smartphone className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
          <span>{showMobilePreview ? 'Back to editor' : 'Mobile preview'}</span>
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div
          className={`surface-card space-y-3 rounded-xl p-4 ${
            showMobilePreview ? 'hidden lg:block' : 'block'
          }`}
        >
          <details className="study-disclosure">
            <summary>Lesson and topic links</summary>
            <p>
              Use a level-two heading for each lesson and a level-three heading for a topic. Move a
              section with its contents to reorder it. Keep its anchor when editing the title. Text
              after the vertical bar is its navigation label.
            </p>
            <code>{'## Measurement <!-- lesson:measurement | Measurement -->'}</code>
            <p>
              Existing anchors are inserted in the editor automatically. New sections receive
              anchors when saved.
            </p>
          </details>
          <label className="block space-y-1 text-xs font-medium">
            <span className="text-[var(--text-secondary)]">
              Markdown and KaTeX notes ($...$ equations and GFM tables)
            </span>
            <textarea
              disabled={loadedId !== selectedChapterId || saving}
              rows={10}
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              placeholder="# Chapter Heading&#10;Write formulas like $E = mc^2$"
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono text-xs leading-relaxed text-[var(--text-primary)]"
            />
          </label>

          <label className="block space-y-1 text-xs font-medium">
            <span className="text-[var(--text-secondary)]">
              NCERT trap lines (JSON array or 1 line per trap)
            </span>
            <textarea
              disabled={loadedId !== selectedChapterId || saving}
              rows={4}
              value={trapInput}
              onChange={(e) => setTrapInput(e.target.value)}
              placeholder="EcoRI cuts between G and A, not between A and A"
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono text-xs text-[var(--text-primary)]"
            />
          </label>

          <label className="block space-y-1 text-xs font-medium">
            <span className="text-[var(--text-secondary)]">
              2-minute revision capsule (JSON array or 1 line per item)
            </span>
            <textarea
              disabled={loadedId !== selectedChapterId || saving}
              rows={4}
              value={capsuleInput}
              onChange={(e) => setCapsuleInput(e.target.value)}
              placeholder="Hind II = First restriction endonuclease (6 bp)"
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono text-xs text-[var(--text-primary)]"
            />
          </label>

          {error && (
            <p className="rounded-lg border border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] p-2.5 text-xs text-[var(--semantic-neg)]">
              {error}
            </p>
          )}
          {error && loadedId !== selectedChapterId && (
            <button onClick={() => setLoadVersion((n) => n + 1)}>Retry loading notes</button>
          )}
          {status && (
            <p className="flex items-center gap-2 rounded-lg border border-[var(--semantic-pos)]/40 bg-[var(--semantic-pos-soft)] p-2.5 text-xs text-[var(--semantic-pos)]">
              <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>{status}</span>
            </p>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={saving || loadedId !== selectedChapterId}
              onClick={() => handleSave(false)}
              className="interactive-control flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)]"
            >
              <Save className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
              <span>Save draft</span>
            </button>
            <button
              type="button"
              disabled={saving || loadedId !== selectedChapterId}
              onClick={() => handleSave(true)}
              className="interactive-control flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-3 text-xs font-medium text-[var(--cta-fg)]"
            >
              <Check className="h-4 w-4" strokeWidth={1.5} />
              <span>Save &amp; publish</span>
            </button>
          </div>
        </div>

        <div
          className={`surface-card rounded-xl p-3 ${
            showMobilePreview ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
            <Smartphone className="h-4 w-4" strokeWidth={1.5} />
            <span>Mobile preview (375px)</span>
          </div>
          <div className="mx-auto max-w-[375px] max-h-[640px] overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
            <label className="block">
              Preview lesson
              <select
                value={previewId ?? ''}
                onChange={(e) => setPreviewId(e.target.value || null)}
              >
                <option value="">Choose a lesson</option>
                {outline.map((l) => (
                  <option value={l.id} key={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </label>
            {previewId && (
              <LessonReader slug={chapterSlug} lessons={outline} selected={previewId} />
            )}
            <SynopsisViewer
              synopsis={{
                markdown_content: markdown,
                trap_lines: parsedTraps,
                revision_capsule: parsedCapsule,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
