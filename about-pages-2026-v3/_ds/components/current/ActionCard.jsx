import Button from './Button.jsx';
import './ActionCard.css';

/**
 * Large card with heading, paragraphs and one button (Figma: list-item-card-2).
 * variant: 'primary' (tinted) | 'default' (white, bordered)
 * buttonSize: 'lg' (default) | 'md' | 'sm'.
 * paragraphs: strings; mark optional ones with { text, extra: true } to hide them on small screens.
 */
export default function ActionCard({ heading, paragraphs = [], action, variant = 'default', buttonSize = 'lg' }) {
  return (
    <div className={`ds-action-card ds-action-card--${variant}`}>
      <div className="ds-action-card__text">
        <h2 className="ds-action-card__heading">{heading}</h2>
        <div className="ds-action-card__body">
          {paragraphs.map((p, i) => {
            const { text, extra } = typeof p === 'string' ? { text: p } : p;
            return <p key={i} className={extra ? 'ds-action-card__extra' : undefined}>{text}</p>;
          })}
        </div>
      </div>
      {action && (
        <div className="ds-action-card__action">
          <Button href={action.href} variant={variant === 'primary' ? 'primary' : 'secondary'} size={buttonSize} target={action.external ? '_blank' : undefined} rel={action.external ? 'noopener' : undefined}>
            {action.label}
          </Button>
        </div>
      )}
    </div>
  );
}
