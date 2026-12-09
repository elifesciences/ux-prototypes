import lines from '../../assets/brand/hero-lines.svg?url';
import Button from './Button.jsx';
import './HeroBanner.css';

/** Homepage hero banner (Figma: hero-banner). actions: [{ label, href, variant }] */
export default function HeroBanner({ title, actions = [] }) {
  return (
    <section className="ds-hero">
      <div className="ds-hero__panel">
        <img className="ds-hero__art" src={lines} alt="" aria-hidden="true" width="252" height="217" />
        <h1 className="ds-hero__title">{title}</h1>
        {actions.length > 0 && (
          <div className="ds-hero__actions">
            {actions.map((a) => <Button key={a.label} href={a.href} variant={a.variant || 'primary'}>{a.label}</Button>)}
          </div>
        )}
      </div>
    </section>
  );
}
