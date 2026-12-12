import { Link } from 'react-router-dom';
import { type Subject, type TestAttempt } from '../../types/database';
import type { StudentPerformanceSummary, StreakMetrics } from '../../lib/analytics';

const SUBJECT_RING_COLORS: Record<Subject, string> = {
  physics: 'var(--physics-ink)',
  chemistry: 'var(--chemistry-ink)',
  botany: 'var(--botany-ink)',
  zoology: 'var(--zoology-ink)',
};

export function CourseCompletionDonut({
  performance,
}: {
  performance: StudentPerformanceSummary;
}) {
  const total = performance.masteryCounts.totalChapters || 79;
  const completed = performance.masteryCounts.completedCount;
  const pct = performance.masteryCounts.completionPct;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  let offsetAcc = 0;
  const segments = performance.subjectPerformance.map((sub) => {
    const segLen = (sub.completedChapters / Math.max(total, 1)) * circumference;
    const strokeDasharray = `${segLen} ${Math.max(circumference - segLen, 0)}`;
    const strokeDashoffset = -offsetAcc;
    offsetAcc += segLen;
    return {
      subject: sub.subject,
      label: sub.label,
      completed: sub.completedChapters,
      total: sub.totalChapters,
      pct: sub.completionPct,
      color: SUBJECT_RING_COLORS[sub.subject],
      strokeDasharray,
      strokeDashoffset,
      hasData: sub.completedChapters > 0,
    };
  });

  return (
    <div className="air-bento-card p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[var(--text-primary)]">Course completion</h3>
          <p className="text-xs text-[var(--text-muted)]">Revised &amp; mastered across NCERT</p>
        </div>
        <span className="air-glass-pill px-2.5 py-1 font-mono text-xs font-bold text-[var(--accent-primary)] tabular-nums">
          {completed}/{total}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-5">
        <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
          <svg viewBox="0 0 132 132" className="h-36 w-36 -rotate-90" aria-hidden="true">
            <circle
              cx="66"
              cy="66"
              r={radius}
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="13"
            />
            {segments.map(
              (seg) =>
                seg.hasData && (
                  <circle
                    key={seg.subject}
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="13"
                    strokeLinecap="round"
                    strokeDasharray={seg.strokeDasharray}
                    strokeDashoffset={seg.strokeDashoffset}
                  />
                ),
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-2xl font-extrabold text-[var(--text-primary)] tabular-nums">
              {pct}%
            </span>
            <span className="text-[11px] font-semibold text-[var(--text-muted)]">complete</span>
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-2.5 text-xs">
          {segments.map((seg) => (
            <Link
              key={seg.subject}
              to={`/subjects/${seg.subject}`}
              className="interactive-control rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-2.5 hover:border-[var(--border-strong)]"
            >
              <div className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: seg.color }}
                />
                <span className="font-semibold text-[var(--text-primary)]">{seg.label}</span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                {seg.completed}/{seg.total} ch · {seg.pct}%
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AccuracyTrendCard({ attempts }: { attempts: TestAttempt[] }) {
  const ordered = [...attempts].slice(0, 10).reverse();
  const w = 320;
  const h = 110;
  const pad = 12;

  const points = ordered.map((a, idx) => {
    const x =
      ordered.length <= 1
        ? w / 2
        : pad + (idx / (ordered.length - 1)) * (w - pad * 2);
    const acc = Math.min(100, Math.max(0, a.accuracy));
    const y = h - pad - (acc / 100) * (h - pad * 2);
    return { x, y, acc, label: a.reference_id };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath =
    points.length >= 2
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${h - pad} L ${points[0].x.toFixed(1)} ${h - pad} Z`
      : '';

  const avgAcc = ordered.length
    ? Math.round(ordered.reduce((sum, a) => sum + a.accuracy, 0) / ordered.length)
    : 0;

  return (
    <div className="air-bento-card p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[var(--text-primary)]">Exam accuracy trend</h3>
          <p className="text-xs text-[var(--text-muted)]">
            {ordered.length > 0 ? `Last ${ordered.length} saved tests` : 'Complete tests to chart accuracy'}
          </p>
        </div>
        <span className="air-glass-pill px-2.5 py-1 font-mono text-xs font-bold text-[var(--accent-primary)] tabular-nums">
          {ordered.length > 0 ? `${avgAcc}% avg` : '—'}
        </span>
      </div>

      {ordered.length === 0 ? (
        <div className="flex h-28 items-center justify-center rounded-xl border border-dashed border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
          Take a practice test or PYQ paper to see your accuracy curve
        </div>
      ) : (
        <div className="space-y-1.5">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="h-28 w-full overflow-visible"
            role="img"
            aria-label={`Exam accuracy trend averaging ${avgAcc}%`}
          >
            <line
              x1={pad}
              y1={h / 2}
              x2={w - pad}
              y2={h / 2}
              stroke="var(--border-subtle)"
              strokeDasharray="4 4"
            />
            {areaPath && (
              <path
                d={areaPath}
                fill="var(--accent-soft)"
              />
            )}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {points.map((p, idx) => (
              <circle
                key={idx}
                cx={p.x}
                cy={p.y}
                r="4.5"
                fill="var(--glass-surface)"
                stroke="var(--accent-primary)"
                strokeWidth="2.5"
              />
            ))}
          </svg>
          <div className="flex justify-between font-mono text-[10px] text-[var(--text-muted)] tabular-nums">
            <span>{ordered[0] ? `${ordered[0].accuracy}%` : ''}</span>
            <span>Latest: {ordered[ordered.length - 1]?.accuracy ?? 0}%</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function Attendance30Grid({
  studyDates,
  streak,
}: {
  studyDates: string[];
  streak: StreakMetrics;
}) {
  const dateSet = new Set(studyDates);
  const days = Array.from({ length: 30 }, (_, idx) => {
    const d = new Date(Date.now() - (29 - idx) * 86_400_000);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { key, active: dateSet.has(key) };
  });

  return (
    <div className="air-bento-card p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[var(--text-primary)]">30-Day Attendance</h3>
          <p className="text-xs text-[var(--text-muted)]">
            {streak.activeDaysInWindow}/30 active days · {streak.consistencyPct}% consistency
          </p>
        </div>
        <span className="air-glass-pill px-2.5 py-1 font-mono text-xs font-bold text-[var(--semantic-pos)] tabular-nums">
          {streak.currentStreak}d streak
        </span>
      </div>

      <div
        className="grid grid-cols-10 gap-1.5"
        role="img"
        aria-label={`30-day study attendance heatmap: ${streak.activeDaysInWindow} active days`}
      >
        {days.map((day) => (
          <div
            key={day.key}
            title={`${day.key}: ${day.active ? 'Attended' : 'Missed'}`}
            className={`h-5 rounded-md border transition-colors ${
              day.active
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] shadow-sm'
                : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
