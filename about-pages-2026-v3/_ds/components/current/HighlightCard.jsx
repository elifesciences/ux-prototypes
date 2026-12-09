import { url } from '../../lib/url.js';
import { contentImage } from '../../lib/content-image.js';
import './HighlightCard.css';

/**
 * Image + title + summary + type (Figma: highlights card).
 * image: URL passed in by the page; otherwise looks for assets/content/highlights/<slug>.*; otherwise a blank box.
 */
export default function HighlightCard({ slug, image, title, description, type, href = '#' }) {
  const img = image || (slug ? contentImage('highlights', slug) : null);
  return (
    <a className="ds-highlight" href={url(href)}>
      {img ? <img className="ds-highlight__img" src={img} alt="" /> : <div className="ds-highlight__img ds-highlight__img--empty" aria-hidden="true" />}
      <div className="ds-highlight__text">
        <h3 className="ds-highlight__title">{title}</h3>
        {description && <p className="ds-highlight__desc">{description}</p>}
        {type && <p className="ds-highlight__type">{type}</p>}
      </div>
    </a>
  );
}
