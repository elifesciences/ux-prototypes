import ProseSection from './ProseSection.jsx';
import './GuideSection.css';

/** A section of a long guide page: anchor id, heading + rich text, divider underneath. size: 'lg' (18px body, default) | 'md' (16px) */
export default function GuideSection({ id, title, size = 'lg', children }) {
  return (
    <section id={id} className="ds-guide-section">
      <ProseSection title={title} size={size}>{children}</ProseSection>
    </section>
  );
}
