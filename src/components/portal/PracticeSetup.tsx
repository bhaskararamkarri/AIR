import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle, GlassPopoverDescription } from '../liquid-glass/glass-popover';
import { GlassSelect } from '../liquid-glass/glass-select';
import { Switch } from '../liquid-glass/controls/Switch';
import { GlassButton } from '../liquid-glass/glass-button';
import { useTheme } from '../../contexts/ThemeContext';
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
  const { theme } = useTheme();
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
        <GlassSelect label="Paper year" value={selectedYear || 'all'} disabled={!!year}
          onValueChange={(v) => setYear(v === 'all' ? '' : v ?? '')}
          options={[{value:'all',label:'All years'}, ...years.map(y => ({value:String(y),label:String(y)}))]} />
        <GlassSelect label="Difficulty" value={difficulty || 'all'}
          onValueChange={(v) => setDifficulty(v === 'all' ? '' : v ?? '')}
          options={[{value:'all',label:'All difficulties'}, ...['Easy','Medium','Hard'].map(label => ({value:label.toLowerCase(),label}))]} />
      </div>
      <Switch label="Show explanations after each answer" checked={instant}
        onChange={setInstant} theme={theme === 'dark' ? 'dark' : 'light'} />
      <div className="air-practice-summary">
        <p role="status">{count} questions · {count} min</p>
        <GlassPopover tempo="quick">
          <GlassPopoverTrigger aria-label="How practice is scored">+4 / −1</GlassPopoverTrigger>
          <GlassPopoverContent>
            <GlassPopoverTitle>Practice scoring</GlassPopoverTitle>
            <GlassPopoverDescription>Correct +4 · Incorrect −1 · Unanswered 0</GlassPopoverDescription>
          </GlassPopoverContent>
        </GlassPopover>
      </div>
      {count ? (
        <GlassButton asChild size="lg" material="tinted" className="air-glass-primary"><Link to={'/test/chapter_drill/' + chapter.id + '?' + params}>
          Start practice
        </Link></GlassButton>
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
