import './ProcessSteps.css';

/**
 * The eLife Model "dot-dash" steps graphic. Each step steps right by 36px.
 * steps: [{ label, color: 'green' | 'pink' | 'orange' | 'teal' | 'blue' }]
 * panel: sit the steps on a tinted rounded panel (Figma 363:4186, About page).
 * Uses brand primitives directly: it's a graphic, like an illustration.
 */
export default function ProcessSteps({ steps = [], panel = false }) {
  return (
    <ol className={`ds-steps${panel ? ' ds-steps--panel' : ''}`}>
      {steps.map((s, i) => (
        <li key={i} className={`ds-steps__step ds-steps__step--${s.color}`} style={{ '--ds-step-indent': i }}>
          <span className="ds-steps__dash" aria-hidden="true"><span className="ds-steps__dot">{i + 1}</span></span>
          <span className="ds-steps__label">{s.label}</span>
        </li>
      ))}
    </ol>
  );
}
