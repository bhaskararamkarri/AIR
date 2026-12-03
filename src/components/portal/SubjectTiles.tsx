import { ArrowUpRight, Atom, FlaskConical, PawPrint, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SUBJECT_META, type Subject } from '../../types/database';
import { subjects } from '../../lib/catalogModel';

const icons = { physics: Atom, chemistry: FlaskConical, botany: Sprout, zoology: PawPrint };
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
        const Icon = icons[key];
        const count = counts?.[key];
        return (
          <Link key={key} to={href(key)} className={'subject-tile subject-' + key}>
            <div className="tile-header">
              <span className="tile-symbol">
                <Icon size={22} aria-hidden />
              </span>
              <ArrowUpRight size={16} className="tile-arrow" aria-hidden />
            </div>
            <strong className="tile-title">{SUBJECT_META[key].label}</strong>
            {count !== undefined && <span className="tile-count">{count} chapters</span>}
          </Link>
        );
      })}
    </nav>
  );
}
