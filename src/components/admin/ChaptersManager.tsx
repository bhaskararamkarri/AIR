import { useState, type FormEvent } from 'react';
import { Check, Edit3, Eye, EyeOff, Plus } from 'lucide-react';
import { slugifyTitle, toggleChapterPublish, upsertChapter } from '../../lib/api';
import {
  SUBJECT_META,
  type ChapterWithCounts,
  type ClassLevel,
  type Subject,
} from '../../types/database';

interface ChaptersManagerProps {
  chapters: ChapterWithCounts[];
  onRefresh: () => Promise<void>;
}

export function ChaptersManager({ chapters, onRefresh }: ChaptersManagerProps) {
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [subject, setSubject] = useState<Subject>('botany');
  const [classLevel, setClassLevel] = useState<ClassLevel>(12);
  const [chapterNumber, setChapterNumber] = useState<number>(1);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [isPublished, setIsPublished] = useState(true);
  const [filterSubject, setFilterSubject] = useState<Subject | 'all'>('all');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugManuallyEdited) {
      setSlug(slugifyTitle(val));
    }
  };

  const resetForm = () => {
    setEditingId(undefined);
    setTitle('');
    setSlug('');
    setSlugManuallyEdited(false);
    setChapterNumber(1);
    setIsPublished(true);
  };

  const handleEdit = (ch: ChapterWithCounts) => {
    setEditingId(ch.id);
    setSubject(ch.subject);
    setClassLevel(ch.class_level);
    setChapterNumber(ch.chapter_number);
    setTitle(ch.title);
    setSlug(ch.slug);
    setSlugManuallyEdited(true);
    setIsPublished(ch.is_published);
    setMessage(null);
    setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !slug.trim()) {
      setError('Chapter title and slug are required');
      return;
    }
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      await upsertChapter({
        id: editingId,
        subject,
        class_level: classLevel,
        chapter_number: Number(chapterNumber) || 1,
        title: title.trim(),
        slug: slugifyTitle(slug),
        is_published: isPublished,
      });
      setMessage(editingId ? 'Chapter updated' : 'Chapter created');
      resetForm();
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save chapter');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (ch: ChapterWithCounts) => {
    try {
      await toggleChapterPublish(ch.id, !ch.is_published);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update publish status');
    }
  };

  const visibleChapters =
    filterSubject === 'all' ? chapters : chapters.filter((c) => c.subject === filterSubject);

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="surface-card rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
            <Plus className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
            <span>{editingId ? 'Edit Chapter' : 'Add Chapter'}</span>
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-medium text-[var(--text-secondary)] underline"
            >
              Cancel edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <label className="space-y-1 text-xs font-medium">
            <span className="text-[var(--text-secondary)]">Subject</span>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value as Subject)}
              className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            >
              <option value="physics">Physics</option>
              <option value="chemistry">Chemistry</option>
              <option value="botany">Botany</option>
              <option value="zoology">Zoology</option>
            </select>
          </label>

          <label className="space-y-1 text-xs font-medium">
            <span className="text-[var(--text-secondary)]">Class</span>
            <select
              value={classLevel}
              onChange={(e) => setClassLevel(Number(e.target.value) as ClassLevel)}
              className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            >
              <option value={11}>Class 11</option>
              <option value={12}>Class 12</option>
            </select>
          </label>

          <label className="col-span-2 sm:col-span-1 space-y-1 text-xs font-medium">
            <span className="text-[var(--text-secondary)]">Chapter No</span>
            <input
              type="number"
              min={1}
              value={chapterNumber}
              onChange={(e) => setChapterNumber(Number(e.target.value))}
              className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-mono text-sm tabular-nums text-[var(--text-primary)]"
            />
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-xs font-medium">
            <span className="text-[var(--text-secondary)]">Chapter title</span>
            <input
              type="text"
              placeholder="Human Reproduction"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            />
          </label>

          <label className="space-y-1 text-xs font-medium">
            <span className="text-[var(--text-secondary)]">URL slug</span>
            <input
              type="text"
              placeholder="human-reproduction"
              value={slug}
              onChange={(e) => {
                setSlugManuallyEdited(true);
                setSlug(e.target.value);
              }}
              className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-mono text-sm text-[var(--text-primary)]"
            />
          </label>
        </div>

        <label className="flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-medium text-[var(--text-primary)]">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="h-4 w-4 accent-[var(--accent-primary)]"
          />
          <span>Published in Student Portal</span>
        </label>

        {error && (
          <p className="rounded-lg border border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] p-2.5 text-xs text-[var(--semantic-neg)]">
            {error}
          </p>
        )}
        {message && (
          <p className="flex items-center gap-2 rounded-lg border border-[var(--semantic-pos)]/40 bg-[var(--semantic-pos-soft)] p-2.5 text-xs text-[var(--semantic-pos)]">
            <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            <span>{message}</span>
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="interactive-control flex h-11 w-full items-center justify-center rounded-lg bg-[var(--cta-bg)] px-4 text-sm font-medium text-[var(--cta-fg)] disabled:opacity-50"
        >
          {saving ? 'Saving' : editingId ? 'Update chapter' : 'Create chapter'}
        </button>
      </form>

      <div className="space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {(['all', 'physics', 'chemistry', 'botany', 'zoology'] as const).map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setFilterSubject(sub)}
              className={`interactive-control min-h-[36px] shrink-0 rounded-lg border px-3 text-xs font-medium capitalize ${
                filterSubject === sub
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        <div className="surface-card divide-y divide-[var(--border-subtle)] rounded-xl overflow-hidden">
          {visibleChapters.map((ch) => {
            const meta = SUBJECT_META[ch.subject];
            return (
              <div
                key={ch.id}
                className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)] tabular-nums">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: meta.dotColor }}
                    />
                    <span>{meta.code}</span>
                    <span>·</span>
                    <span>
                      Cl.{ch.class_level} Ch.{ch.chapter_number}
                    </span>
                    <span>·</span>
                    <span
                      className={
                        ch.is_published
                          ? 'text-[var(--semantic-pos)]'
                          : 'text-[var(--text-muted)]'
                      }
                    >
                      {ch.is_published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                    {ch.title}
                  </p>
                  <p className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                    Synopsis: {ch.has_synopsis ? 'Yes' : 'No'} · Mindmaps: {ch.mindmap_count} ·
                    PYQs: {ch.question_count}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(ch)}
                    className="interactive-control flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)]"
                  >
                    <Edit3 className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTogglePublish(ch)}
                    className="interactive-control flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {ch.is_published ? (
                      <>
                        <EyeOff
                          className="h-4 w-4 text-[var(--text-secondary)]"
                          strokeWidth={1.5}
                        />
                        <span>Unpublish</span>
                      </>
                    ) : (
                      <>
                        <Eye
                          className="h-4 w-4 text-[var(--accent-primary)]"
                          strokeWidth={1.5}
                        />
                        <span>Publish</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
