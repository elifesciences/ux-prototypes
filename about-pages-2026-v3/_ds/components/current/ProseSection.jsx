import './ProseSection.css';

/**
 * Long-form text section in a centred 784px column: heading + rich text (pass paragraphs/links/lists as children).
 * size: 'lg' (18px body, default) | 'md' (16px body, e.g. the Assessments terms list)
 * wide: use the 996px column instead of 784px
 */
export default function ProseSection({ title, size = 'lg', wide = false, children }) {
  return (
    <div className={`ds-prose ds-prose--${size}${wide ? ' ds-prose--wide' : ''}`}>
      {title && <h2 className="ds-prose__title">{title}</h2>}
      <div className="ds-prose__body">{children}</div>
    </div>
  );
}
