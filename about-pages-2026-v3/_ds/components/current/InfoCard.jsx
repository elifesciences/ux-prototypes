import './InfoCard.css';

/** Small tinted card: heading + short text. Not a link (Figma: /about/peer-review feature items). */
export default function InfoCard({ title, description }) {
  return (
    <div className="ds-info-card">
      <h3 className="ds-info-card__title">{title}</h3>
      {description && <p className="ds-info-card__desc">{description}</p>}
    </div>
  );
}
