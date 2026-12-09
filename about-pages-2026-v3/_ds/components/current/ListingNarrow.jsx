import { url } from '../../lib/url.js';
import './ListingNarrow.css';

/** Compact listing for narrow columns (e.g. homepage Magazine). */
export default function ListingNarrow({ subject, title, authors, type, date, href = '#' }) {
  return (
    <article className="ds-listing-narrow">
      {subject && <p className="ds-listing-narrow__subject">{subject}</p>}
      <h3 className="ds-listing-narrow__title"><a href={url(href)}>{title}</a></h3>
      {authors && <p className="ds-listing-narrow__authors">{authors}</p>}
      <p className="ds-listing-narrow__meta">{[type, date].filter(Boolean).join(' • ')}</p>
    </article>
  );
}
