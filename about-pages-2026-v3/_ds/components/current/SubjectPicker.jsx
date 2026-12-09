import { url } from '../../lib/url.js';
import './SubjectPicker.css';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** Subject links in columns (Figma: MSA picker). */
export default function SubjectPicker({ subjects = [], columns = 3 }) {
  const per = Math.ceil(subjects.length / columns);
  const cols = Array.from({ length: columns }, (_, i) => subjects.slice(i * per, (i + 1) * per));
  return (
    <nav className="ds-subjects" aria-label="Subjects">
      <div className="ds-subjects__inner">
        {cols.map((col, i) => (
          <ul key={i} className="ds-subjects__col">
            {col.map((s) => <li key={s}><a href={url(`/subjects/${slugify(s)}`)}>{s}</a></li>)}
          </ul>
        ))}
      </div>
    </nav>
  );
}
