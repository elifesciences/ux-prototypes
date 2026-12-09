import { url } from '../../lib/url.js';
import './ContentHeader.css';

/**
 * CURRENT-SITE page header (as on elifesciences.org/about/people): breadcrumb, big black title, intro.
 * Children render below the intro (e.g. a filter dropdown).
 * breadcrumb: [{ label, href }]
 */
export default function ContentHeader({ title, intro, breadcrumb = [], children }) {
  return (
    <header className="ds-content-header">
      {breadcrumb.length > 0 && (
        <nav aria-label="Breadcrumb"><ol className="ds-content-header__crumbs">
          {breadcrumb.map((b, i) => <li key={i}>{b.href ? <a href={url(b.href)}>{b.label}</a> : b.label}</li>)}
        </ol></nav>
      )}
      <h1 className="ds-content-header__title">{title}</h1>
      {intro && <p className="ds-content-header__intro">{intro}</p>}
      {children}
    </header>
  );
}
