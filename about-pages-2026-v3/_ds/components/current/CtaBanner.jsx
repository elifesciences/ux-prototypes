import lines from '../../assets/brand/cta-lines.svg?url';
import Button from './Button.jsx';
import './CtaBanner.css';

/** Tinted call-to-action panel with heading, text, button. art: show the coloured-lines illustration (default true). */
export default function CtaBanner({ title, text, action, art = true }) {
  return (
    <div className={`ds-cta${art ? '' : ' ds-cta--no-art'}`}>
      {art && <img className="ds-cta__art" src={lines} alt="" aria-hidden="true" width="462" height="375" />}
      <div className="ds-cta__content">
        <div className="ds-cta__text">
          <h2 className="ds-cta__title">{title}</h2>
          {text && <p className="ds-cta__body">{text}</p>}
        </div>
        {action && <Button href={action.href} size="md">{action.label}</Button>}
      </div>
    </div>
  );
}
