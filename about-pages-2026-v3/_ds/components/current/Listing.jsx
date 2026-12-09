import { url } from '../../lib/url.js';
import './Listing.css';

/**
 * Article listing (Figma: listing).
 * status: 'vor' | 'reviewed-preprint' | 'revised-preprint'   terms: assessment terms, e.g. ['Valuable', 'Solid']
 */
export default function Listing({ subjects = [], title, authors, abstract, status, statusLabel, type, date, terms = [], href = '#' }) {
  return (
    <article className="ds-listing">
      <div className="ds-listing__head">
        {subjects.length > 0 && <p className="ds-listing__subjects">{subjects.join(', ')}</p>}
        <h3 className="ds-listing__title"><a href={url(href)}>{title}</a></h3>
        {authors && <p className="ds-listing__authors">{authors}</p>}
      </div>
      <div className="ds-listing__body">
        {abstract && <p className="ds-listing__abstract">{abstract}</p>}
        <p className="ds-listing__meta">
          {statusLabel && (
            <span className="ds-listing__status">
              {status && <span className={`ds-listing__dot ds-listing__dot--${status}`} aria-hidden="true" />}
              {statusLabel}
            </span>
          )}
          {type && <span className="ds-listing__sep">{type}</span>}
          {date && <span className="ds-listing__sep">{date}</span>}
        </p>
        {terms.length > 0 && (
          <ul className="ds-listing__terms" aria-label="eLife Assessment terms">
            {terms.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}
      </div>
    </article>
  );
}
