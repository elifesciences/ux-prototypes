import Button from './Button.jsx';
import './SplitSection.css';

/** Media (graphic/illustration, passed as children) beside a heading, paragraph(s) and optional button. */
export default function SplitSection({ children, title, paragraphs = [], action }) {
  return (
    <div className="ds-split">
      <div className="ds-split__media">{children}</div>
      <div className="ds-split__content">
        <div className="ds-split__text">
          <h2 className="ds-split__title">{title}</h2>
          {paragraphs.map((p, i) => <p key={i} className="ds-split__body">{p}</p>)}
        </div>
        {action && <Button href={action.href} size="md">{action.label}</Button>}
      </div>
    </div>
  );
}
