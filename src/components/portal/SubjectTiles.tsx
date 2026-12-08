import { GlassCard } from '../liquid-glass/glass-card';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SUBJECT_META, type Subject } from '../../types/database';
import { subjects } from '../../lib/catalogModel';
import { SubjectIcon } from './SubjectIcon';

export function SubjectTiles({
  href,
  counts,
}: {
  href: (subject: Subject) => string;
  counts?: Partial<Record<Subject, number>>;
}) {
  return (
    <nav className="subject-tiles" aria-label="Subjects">
      {subjects.map((key) => {
        const count = counts?.[key];
        return (
          <GlassCard key={key} material="tinted" className={'air-glass-subject rounded-2xl subject-' + key}>
          <Link to={href(key)} className="subject-tile">
            <div className="tile-header">
              <span className="tile-symbol">
                <SubjectIcon subject={key} />
              </span>
              <ArrowUpRight size={16} className="tile-arrow" aria-hidden />
            </div>
            <strong className="tile-title">{SUBJECT_META[key].label}</strong>
            {count !== undefined && <span className="tile-count">{count} chapters</span>}
          </Link>
          </GlassCard>
        );
      })}
    </nav>
  );
}
