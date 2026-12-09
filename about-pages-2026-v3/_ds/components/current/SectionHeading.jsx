import './SectionHeading.css';

/** Small section label, e.g. "Recent highlights", "Latest Research". */
export default function SectionHeading({ as: Tag = 'h2', children }) {
  return <Tag className="ds-section-heading">{children}</Tag>;
}
