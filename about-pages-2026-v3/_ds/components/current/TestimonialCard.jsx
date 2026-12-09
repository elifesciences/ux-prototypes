import { url } from '../../lib/url.js';
import Icon from './Icon.jsx';
import './TestimonialCard.css';

/** Author testimonial: round photo, name, affiliation, quote and a "Read the full case study" link. photo: URL or blank circle. */
export default function TestimonialCard({ photo, name, affiliation, quote, link }) {
  return (
    <figure className="ds-testimonial">
      <div className="ds-testimonial__head">
        <div className="ds-testimonial__photo">{photo && <img src={photo} alt="" />}</div>
        <figcaption className="ds-testimonial__who">
          <span className="ds-testimonial__name">{name}</span>
          {affiliation && <span className="ds-testimonial__affiliation">{affiliation}</span>}
        </figcaption>
      </div>
      <blockquote className="ds-testimonial__quote">“{quote}”</blockquote>
      {link && <a className="ds-testimonial__link" href={url(link.href)}>{link.label}<Icon name="arrow-link" size={17} /></a>}
    </figure>
  );
}
