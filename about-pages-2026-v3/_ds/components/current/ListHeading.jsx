import './ListHeading.css';
/** CURRENT-SITE small uppercase list heading, e.g. "EDITOR-IN-CHIEF". */
export default function ListHeading({ as: Tag = 'h2', children }) {
  return <Tag className="ds-list-heading">{children}</Tag>;
}
