import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Chapter, Question } from '../../types/database';

export function PracticeSetup({
  chapter,
  questions,
  year,
}: {
  chapter: Chapter;
  questions: Question[];
  year?: number;
}) {
  const [selectedYear, setYear] = useState(year ? String(year) : '');
  const [difficulty, setDifficulty] = useState('');
  const [instant, setInstant] = useState(true);
  const years = [...new Set(questions.flatMap((q) => (q.pyq_year ? [q.pyq_year] : [])))].sort(
    (a, b) => b - a,
  );
  const count = questions.filter(
    (q) =>
      (!difficulty || q.difficulty === difficulty) &&
      (!selectedYear || q.pyq_year === Number(selectedYear)),
  ).length;
  const params = new URLSearchParams();
  if (selectedYear) params.set('year', selectedYear);
  if (difficulty) params.set('difficulty', difficulty);
  if (instant) params.set('instant', '1');
  return (
    <section className="study-section practice-setup">
      <h2>Practice setup</h2>
      <p>{chapter.title}</p>
      <div className="study-fields">
        <label>
          Paper year
          <select value={selectedYear} onChange={(e) => setYear(e.target.value)} disabled={!!year}>
            <option value="">All years</option>
            {years.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </label>
        <label>
          Difficulty
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="">All difficulties</option>
            {['easy', 'medium', 'hard'].map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="study-row">
        <span>Show explanations after each answer</span>
        <input type="checkbox" checked={instant} onChange={(e) => setInstant(e.target.checked)} />
      </label>
      <p role="status">
        {count} questions · {count} min · +4 / −1
      </p>
      {count ? (
        <Link className="study-primary" to={'/test/chapter_drill/' + chapter.id + '?' + params}>
          Start practice
        </Link>
      ) : (
        <div>
          <p>No questions match these filters.</p>
          <button
            onClick={() => {
              setDifficulty('');
              setYear(year ? String(year) : '');
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
