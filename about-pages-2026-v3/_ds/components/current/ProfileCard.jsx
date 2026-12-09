import { contentImage } from '../../lib/content-image.js';
import './ProfileCard.css';

/** CURRENT-SITE person card: photo, name, affiliation. Photo from assets/content/people/<slug>.* (blank box until added).
 *  Photos are centred by default; crop="top" anchors the crop to the top of the photo (for heads that get cut off). */
export default function ProfileCard({ slug, name, affiliation, crop }) {
  const img = slug ? contentImage('people', slug) : null;
  return (
    <div className="ds-profile">
      {img ? <img className={`ds-profile__img${crop === 'top' ? ' ds-profile__img--top' : ''}`} src={img} alt="" /> : <div className="ds-profile__img ds-profile__img--empty" aria-hidden="true" />}
      <h3 className="ds-profile__name">{name}</h3>
      {affiliation && <p className="ds-profile__affiliation">{affiliation}</p>}
    </div>
  );
}
