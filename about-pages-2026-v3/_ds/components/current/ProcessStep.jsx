import './ProcessStep.css';

/**
 * One step of the vertical eLife Model timeline: coloured bar with a numbered dot, title and rich text (children).
 * color: 'green' | 'pink' | 'orange' | 'teal' | 'blue'  (same palette as ProcessSteps)
 */
export default function ProcessStep({ number, title, color = 'blue', children }) {
  return (
    <div className={`ds-step ds-step--${color}`}>
      <div className="ds-step__bar" aria-hidden="true"><span className="ds-step__dot">{number}</span></div>
      <div className="ds-step__content">
        <h3 className="ds-step__title"><span className="ds-visually-hidden">Step {number}: </span>{title}</h3>
        <div className="ds-step__body">{children}</div>
      </div>
    </div>
  );
}
