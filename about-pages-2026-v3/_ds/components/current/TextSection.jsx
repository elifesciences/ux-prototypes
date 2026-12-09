import Button from './Button.jsx';
import './TextSection.css';

/** Centred section intro: heading, optional paragraph(s), optional button. paragraphs: string[] */
export default function TextSection({ title, paragraphs = [], action }) {
  return (
    <div className="ds-text-section">
      <div className="ds-text-section__text">
        <h2 className="ds-text-section__title">{title}</h2>
        {paragraphs.map((p, i) => <p key={i} className="ds-text-section__body">{p}</p>)}
      </div>
      {action && <Button href={action.href} size="md">{action.label}</Button>}
    </div>
  );
}
