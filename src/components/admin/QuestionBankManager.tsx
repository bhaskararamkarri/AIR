import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Check, Edit3, Flag, ImagePlus, Search, Trash2 } from 'lucide-react';
import { MarkdownMath } from '../shared/MarkdownMath';
import {
  deleteQuestion,
  listQuestionReports,
  listQuestionsForAdmin,
  updateQuestion,
  updateQuestionReportStatus,
  uploadQuestionImage,
} from '../../lib/api';
import type {
  ChapterWithCounts,
  Difficulty,
  Question,
  QuestionReport,
  QuestionReportStatus,
  Subject,
} from '../../types/database';

interface QuestionBankManagerProps {
  chapters: ChapterWithCounts[];
  onRefresh: () => Promise<void>;
}

export function QuestionBankManager({ chapters, onRefresh }: QuestionBankManagerProps) {
  const [subTab, setSubTab] = useState<'questions' | 'reports'>('questions');
  const [chapterId, setChapterId] = useState<string>(chapters.length === 1 ? chapters[0].id : '');
  const [yearFilter, setYearFilter] = useState<string>('');
  const [search, setSearch] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [reports, setReports] = useState<QuestionReport[]>([]);
  const [loading, setLoading] = useState(false);

  const [editing, setEditing] = useState<Question | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchQuestions = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const yr = Number(yearFilter);
      const rows = await listQuestionsForAdmin({
        chapterId: chapterId || undefined,
        year: Number.isFinite(yr) && yr > 1980 ? yr : null,
        search,
        limit: 40,
      });
      setQuestions(rows);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load questions');
    } finally {
      setLoading(false);
    }
  }, [chapterId, yearFilter, search]);

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const rows = await listQuestionReports();
      setReports(rows);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load reports');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (subTab === 'questions') fetchQuestions();
    else fetchReports();
  }, [subTab, fetchQuestions, fetchReports]);

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploadingImage(true);
    setErrorMsg(null);
    try {
      const url = await uploadQuestionImage(file, editing.chapter_id);
      setEditing({ ...editing, image_url: url });
      setStatusMsg('Question diagram uploaded to question-images bucket');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Image upload failed');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveEdit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await updateQuestion(editing);
      setStatusMsg('Question updated');
      setEditing(null);
      await fetchQuestions();
      await onRefresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to update question');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setErrorMsg(null);
    try {
      await deleteQuestion(id);
      setQuestions((prev) => prev.filter((q) => q.id !== id));
      setStatusMsg('Question deleted');
      await onRefresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to delete question');
    }
  };

  const handleReportStatus = async (reportId: string, status: QuestionReportStatus) => {
    try {
      await updateQuestionReportStatus(reportId, status);
      setReports((prev) => prev.map((r) => (r.id === reportId ? { ...r, status } : r)));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to update report status');
    }
  };

  return (
    <div className="space-y-4">
      <div className="surface-card grid grid-cols-2 gap-1 rounded-xl p-1">
        <button
          type="button"
          onClick={() => setSubTab('questions')}
          className={`interactive-control min-h-[40px] rounded-lg text-xs font-medium ${
            subTab === 'questions'
              ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          Browse &amp; Edit Questions
        </button>
        <button
          type="button"
          onClick={() => setSubTab('reports')}
          className={`interactive-control flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg text-xs font-medium ${
            subTab === 'reports'
              ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          <Flag className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Reported Issues ({reports.filter((r) => r.status === 'open').length})</span>
        </button>
      </div>

      {errorMsg && (
        <p className="rounded-lg border border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] p-3 text-xs text-[var(--semantic-neg)]">
          {errorMsg}
        </p>
      )}
      {statusMsg && (
        <p className="flex items-center gap-2 rounded-lg border border-[var(--semantic-pos)]/40 bg-[var(--semantic-pos-soft)] p-3 text-xs text-[var(--semantic-pos)]">
          <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span>{statusMsg}</span>
        </p>
      )}

      {subTab === 'questions' ? (
        <>
          {editing ? (
            <form onSubmit={handleSaveEdit} className="surface-card rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">Edit Question</h3>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="text-xs font-medium text-[var(--text-secondary)] underline"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <label className="space-y-1 text-xs font-medium">
                  <span className="text-[var(--text-secondary)]">Subject</span>
                  <select
                    value={editing.subject}
                    onChange={(e) => setEditing({ ...editing, subject: e.target.value as Subject })}
                    className="h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 text-xs text-[var(--text-primary)]"
                  >
                    <option value="physics">Physics</option>
                    <option value="chemistry">Chemistry</option>
                    <option value="botany">Botany</option>
                    <option value="zoology">Zoology</option>
                  </select>
                </label>

                <label className="space-y-1 text-xs font-medium">
                  <span className="text-[var(--text-secondary)]">PYQ Year</span>
                  <input
                    type="number"
                    value={editing.pyq_year ?? ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        pyq_year: e.target.value ? Number(e.target.value) : null,
                      })
                    }
                    className="h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 text-xs text-[var(--text-primary)]"
                  />
                </label>

                <label className="space-y-1 text-xs font-medium">
                  <span className="text-[var(--text-secondary)]">Difficulty</span>
                  <select
                    value={editing.difficulty}
                    onChange={(e) =>
                      setEditing({ ...editing, difficulty: e.target.value as Difficulty })
                    }
                    className="h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 text-xs text-[var(--text-primary)]"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1 text-xs font-medium">
                <span className="text-[var(--text-secondary)]">Question Text (KaTeX)</span>
                <textarea
                  rows={4}
                  required
                  value={editing.question_text}
                  onChange={(e) => setEditing({ ...editing, question_text: e.target.value })}
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 font-mono text-xs text-[var(--text-primary)]"
                />
              </label>

              <div className="space-y-2">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Options (Select Correct Option)
                </span>
                {editing.options.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="correct_idx"
                      checked={editing.correct_index === idx}
                      onChange={() =>
                        setEditing({ ...editing, correct_index: idx as 0 | 1 | 2 | 3 })
                      }
                      aria-label={`Mark option ${idx + 1} correct`}
                    />
                    <input
                      type="text"
                      required
                      value={opt}
                      onChange={(e) => {
                        const next = [...editing.options] as [string, string, string, string];
                        next[idx] = e.target.value;
                        setEditing({ ...editing, options: next });
                      }}
                      className="h-10 flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 text-xs text-[var(--text-primary)]"
                    />
                  </div>
                ))}
              </div>

              <label className="block space-y-1 text-xs font-medium">
                <span className="text-[var(--text-secondary)]">Explanation</span>
                <textarea
                  rows={3}
                  required
                  value={editing.explanation}
                  onChange={(e) => setEditing({ ...editing, explanation: e.target.value })}
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 font-mono text-xs text-[var(--text-primary)]"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="interactive-control inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)]">
                  <ImagePlus className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
                  <span>{uploadingImage ? 'Uploading diagram...' : 'Upload Diagram Image'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>

                <button
                  type="submit"
                  disabled={saving}
                  className="interactive-control h-10 rounded-lg bg-[var(--cta-bg)] px-4 text-xs font-medium text-[var(--cta-fg)] disabled:opacity-45"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="surface-card rounded-xl p-4 space-y-3">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <select
                    value={chapterId}
                    onChange={(e) => setChapterId(e.target.value)}
                    aria-label="Filter questions by chapter"
                    className="h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 text-xs text-[var(--text-primary)]"
                  >
                    <option value="">All Chapters</option>
                    {chapters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.subject} · {c.title}
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    value={yearFilter}
                    onChange={(e) => setYearFilter(e.target.value)}
                    placeholder="Year (e.g. 2025)"
                    className="h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 text-xs text-[var(--text-primary)]"
                  />

                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
                      strokeWidth={1.5}
                    />
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search questions"
                      className="h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] pl-8 pr-2.5 text-xs text-[var(--text-primary)]"
                    />
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="surface-card rounded-xl p-6 text-center text-xs text-[var(--text-secondary)]">
                  Loading questions...
                </div>
              ) : questions.length === 0 ? (
                <div className="surface-card rounded-xl p-6 text-center text-xs text-[var(--text-secondary)]">
                  No matching questions found
                </div>
              ) : (
                <div className="surface-card divide-y divide-[var(--border-subtle)] rounded-xl overflow-hidden">
                  {questions.map((q) => (
                    <div key={q.id} className="flex items-start justify-between gap-3 p-3.5">
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                          {q.subject.toUpperCase()} ·{' '}
                          {q.pyq_year ? `NEET ${q.pyq_year}` : 'Practice'} · {q.difficulty}
                        </p>
                        <MarkdownMath
                          content={q.question_text}
                          className="line-clamp-2 !text-xs !leading-relaxed text-[var(--text-primary)] [&>p]:mb-0"
                        />
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditing(q)}
                          aria-label="Edit question"
                          className="interactive-control flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          <Edit3 className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(q.id)}
                          aria-label="Delete question"
                          className="interactive-control flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--semantic-neg)]"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </>
      ) : loading ? (
        <div className="surface-card rounded-xl p-6 text-center text-xs text-[var(--text-secondary)]">
          Loading reported issues...
        </div>
      ) : reports.length === 0 ? (
        <div className="surface-card rounded-xl p-6 text-center text-xs text-[var(--text-secondary)]">
          No question reports submitted yet
        </div>
      ) : (
        <div className="surface-card divide-y divide-[var(--border-subtle)] rounded-xl overflow-hidden">
          {reports.map((rep) => (
            <div key={rep.id} className="space-y-2 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-medium text-[var(--text-primary)]">
                  {rep.reason} · QID {rep.question_id.slice(-6)}
                </span>
                <span className="font-mono text-[var(--text-muted)] uppercase">{rep.status}</span>
              </div>
              {rep.details && <p className="text-xs text-[var(--text-secondary)]">{rep.details}</p>}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleReportStatus(rep.id, 'resolved')}
                  className="interactive-control h-8 rounded-md border border-[var(--semantic-pos)]/40 bg-[var(--semantic-pos-soft)] px-2.5 text-xs font-medium text-[var(--semantic-pos)]"
                >
                  Mark Resolved
                </button>
                <button
                  type="button"
                  onClick={() => handleReportStatus(rep.id, 'dismissed')}
                  className="interactive-control h-8 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 text-xs font-medium text-[var(--text-secondary)]"
                >
                  Dismiss
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
