import { url } from '../../lib/url.js';
import Icon from './Icon.jsx';
import './FeatureCard.css';

/**
 * Image, bold heading, short text and an arrow link (Figma: card/about-v8, wrapped in card/about-hover).
 * The outer container is invisible until hover, then shows a white panel with a shadow; the whole card is clickable.
 * It sits 24px outside the content, so the visible card keeps its size and alignment.
 */
export default function FeatureCard({ image, title, description, link }) {
  return (
    <div className="ds-feature-card">
      {image ? <img className="ds-feature-card__img" src={image} alt="" /> : <div className="ds-feature-card__img ds-feature-card__img--empty" aria-hidden="true" />}
      <div className="ds-feature-card__text">
        <div className="ds-feature-card__copy">
          <h3 className="ds-feature-card__title">{title}</h3>
          {description && <p className="ds-feature-card__desc">{description}</p>}
        </div>
        {link && <a className="ds-feature-card__link" href={url(link.href)}>{link.label}<Icon name="arrow-link" size={17} /></a>}
      </div>
    </div>
  );
}
