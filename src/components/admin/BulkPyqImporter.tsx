import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Check, FileJson, Upload } from 'lucide-react';
import { bulkInsertQuestions } from '../../lib/api';
import { validateBulkPyqJson } from '../../lib/pyqValidator';
import type { ChapterWithCounts } from '../../types/database';

interface BulkPyqImporterProps {
  chapters: ChapterWithCounts[];
  onRefresh: () => Promise<void>;
}

const SAMPLE_PYQ_JSON = JSON.stringify(
  [
    {
      subject: 'botany',
      pyq_year: 2024,
      question_text:
        'Which enzyme is used to dissolve the fungal cell wall while isolating genetic material (DNA)?',
      image_url: null,
      options: ['Chitinase', 'Cellulase', 'Lysozyme', 'Pectinase'],
      correct_index: 0,
      explanation:
        'Fungal cell walls are made of chitin and are digested using the enzyme Chitinase.',
      difficulty: 'easy',
    },
  ],
  null,
  2,
);

export function BulkPyqImporter({ chapters, onRefresh }: BulkPyqImporterProps) {
  const [chapterId, setChapterId] = useState(chapters[0]?.id ?? '');
  const [rawJson, setRawJson] = useState('');
  const [inserting, setInserting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [insertError, setInsertError] = useState<string | null>(null);

  useEffect(() => {
    if (!chapterId && chapters.length > 0) setChapterId(chapters[0].id);
  }, [chapters, chapterId]);

  const validation = useMemo(() => validateBulkPyqJson(rawJson), [rawJson]);

  const handleBulkInsert = async () => {
    if (!chapterId || !validation.ok) return;
    setInserting(true);
    setInsertError(null);
    setSuccessMsg(null);
    try {
      const inserted = await bulkInsertQuestions(chapterId, validation.items);
      setSuccessMsg(`Inserted ${inserted} question(s)`);
      setRawJson('');
      await onRefresh();
    } catch (err) {
      setInsertError(err instanceof Error ? err.message : 'Bulk insert failed');
    } finally {
      setInserting(false);
    }
  };

  return (
    <div className="surface-card space-y-4 rounded-xl p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <select
          value={chapterId}
          onChange={(e) => setChapterId(e.target.value)}
          className="h-11 w-full sm:max-w-sm rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm font-medium text-[var(--text-primary)]"
        >
          {chapters.map((ch) => (
            <option key={ch.id} value={ch.id}>
              {ch.subject} · {ch.title}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => {
            setRawJson(SAMPLE_PYQ_JSON);
            setSuccessMsg(null);
          }}
          className="interactive-control flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-xs font-medium text-[var(--text-primary)]"
        >
          <FileJson className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
          <span>Load Sample JSON</span>
        </button>
      </div>

      <textarea
        rows={11}
        value={rawJson}
        onChange={(e) => {
          setRawJson(e.target.value);
          setSuccessMsg(null);
        }}
        placeholder='Paste JSON array: [{"subject":"botany","pyq_year":2023,"question_text":"...","options":["A","B","C","D"],"correct_index":0,"explanation":"...","difficulty":"easy"}]'
        className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono text-xs leading-relaxed text-[var(--text-primary)]"
      />

      {rawJson.trim() && (
        <div
          className={`rounded-lg border p-3 text-xs ${
            validation.ok
              ? 'border-[var(--semantic-pos)]/40 bg-[var(--semantic-pos-soft)] text-[var(--semantic-pos)]'
              : 'border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] text-[var(--semantic-neg)]'
          }`}
        >
          {validation.ok ? (
            <p className="flex items-center gap-2 font-medium tabular-nums">
              <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>Schema Valid: {validation.items.length} question(s) ready for bulk insert</span>
            </p>
          ) : validation.parseError ? (
            <p className="flex items-center gap-2 font-medium">
              <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>{validation.parseError}</span>
            </p>
          ) : (
            <div className="space-y-1.5">
              <p className="flex items-center gap-2 font-medium tabular-nums">
                <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>
                  Found {validation.errors.length} schema error(s) ({validation.items.length} valid
                  rows)
                </span>
              </p>
              <ul className="max-h-36 space-y-1 overflow-y-auto pl-5 list-disc">
                {validation.errors.slice(0, 15).map((err, i) => (
                  <li key={i}>
                    Row {err.row} [<code>{err.field}</code>]: {err.message}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {insertError && (
        <p className="rounded-lg border border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] p-2.5 text-xs text-[var(--semantic-neg)]">
          {insertError}
        </p>
      )}
      {successMsg && (
        <p className="flex items-center gap-2 rounded-lg border border-[var(--semantic-pos)]/40 bg-[var(--semantic-pos-soft)] p-2.5 text-xs text-[var(--semantic-pos)]">
          <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span>{successMsg}</span>
        </p>
      )}

      <button
        type="button"
        disabled={!validation.ok || !chapterId || inserting}
        onClick={handleBulkInsert}
        className="interactive-control flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-4 text-sm font-medium text-[var(--cta-fg)] disabled:opacity-40"
      >
        <Upload className="h-4 w-4" strokeWidth={1.5} />
        <span>
          {inserting
            ? 'Inserting questions'
            : `Bulk insert ${validation.ok ? validation.items.length : 0} question(s)`}
        </span>
      </button>
    </div>
  );
}
