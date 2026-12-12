import { GlassAccordion, GlassAccordionList, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '../liquid-glass/glass-accordion';
import { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import type { Lesson } from '../../lib/outline';
import { lessonHref } from '../../lib/catalogModel';
import { MarkdownMath } from '../shared/MarkdownMath';

export function LessonReader({
  slug,
  lessons,
  selected,
}: {
  slug: string;
  lessons: Lesson[];
  selected: string | null;
}) {
  const { defaultActiveRecall } = useTheme();
  const [recall, setRecall] = useState(defaultActiveRecall);
  const RecallIcon = recall ? EyeOff : Eye;
  const { hash } = useLocation();
  const index = lessons.findIndex((item) => item.id === selected);
  const lesson = lessons[index];
  const topic = lesson?.topics.find((item) => '#' + item.id === hash);
  useEffect(() => {
    if (!lesson) return;
    const target = document.getElementById(topic?.id ?? 'lesson-heading');
    target?.focus({ preventScroll: true });
    target?.scrollIntoView?.({ block: 'start' });
  }, [lesson, topic, hash]);
  if (!lesson)
    return (
      <section className="study-section">
        {selected && <p role="status">This lesson has moved. Choose a section below.</p>}
        <h2>Lessons</h2>
        <div className="study-list">
          {lessons.map((item, i) => (
            <Link className="study-row" key={item.id} to={lessonHref(slug, item.id)}>
              <span className="chapter-num">{String(i + 1).padStart(2, '0')}</span>
              <strong>{item.label}</strong>
              <span aria-hidden>›</span>
            </Link>
          ))}
        </div>
        {!lessons.length && <p>Chapter notes are awaiting publication.</p>}
      </section>
    );
  return (
    <section className="study-section">
      <Link className="study-up" to={'/chapter/' + slug}>
        ‹ All lessons
      </Link>
      <h2 id="lesson-heading" tabIndex={-1}>
        {lesson.label}
      </h2>
      {hash && !topic && <p role="status">This topic has moved. The full lesson is below.</p>}
      {!!lesson.topics.length && (
        <GlassAccordion variant="tiles" tempo="quick"><GlassAccordionList><GlassAccordionItem value="topics">
          <GlassAccordionTrigger>Topics in this lesson</GlassAccordionTrigger><GlassAccordionContent>
          {lesson.topics.map((t) => (
            <Link className="study-row" key={t.id} to={lessonHref(slug, lesson.id, t.id)}>
              {t.label}
            </Link>
          ))}
        </GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion>
      )}
      <article className="lesson-paper">
        <div className="recall-tools">
          <button type="button" aria-pressed={recall} onClick={() => setRecall(!recall)}>
            <RecallIcon size={17} aria-hidden /> Active recall
          </button>
          {recall && <span>Tap a hidden term to reveal it.</span>}
        </div>
        <MarkdownMath
          key={slug + lesson.id}
          recall={recall}
          content={lesson.body}
          topics={lesson.topics}
          skipHeadingAt={index === 0 ? lesson.headingLine : 1}
        />
      </article>
      <nav className="study-tools" aria-label="Lesson navigation">
        {index > 0 && <Link to={lessonHref(slug, lessons[index - 1].id)}>‹ Previous lesson</Link>}
        {index < lessons.length - 1 && (
          <Link to={lessonHref(slug, lessons[index + 1].id)}>Next lesson ›</Link>
        )}
      </nav>
    </section>
  );
}
