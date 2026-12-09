import { url } from '../../lib/url.js';
import Icon from './Icon.jsx';
import './LinkCard.css';

/**
 * Whole-card link with title, arrow and short description (Figma: list-item-card).
 * variant: 'bordered' (Publish page) | 'plain' (About useful links: no border, bigger bold title)
 */
export default function LinkCard({ title, description, href = '#', variant = 'bordered' }) {
  return (
    <a className={`ds-link-card ds-link-card--${variant}`} href={url(href)}>
      <span className="ds-link-card__title">{title}{variant === 'plain' ? <Icon name="arrow-link" size={17} /> : <Icon name="arrow-right-solid" />}</span>
      {description && <span className="ds-link-card__desc">{description}</span>}
    </a>
  );
}
