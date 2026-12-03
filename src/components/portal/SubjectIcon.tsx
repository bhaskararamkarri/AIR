import type { Subject } from '../../types/database';

export function SubjectIcon({ subject }: { subject: Subject | 'cells' }) {
  return <span aria-hidden="true" className={'subject-icon subject-' + subject} />;
}
