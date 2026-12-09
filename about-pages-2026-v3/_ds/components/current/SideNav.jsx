import './SideNav.css';

/** Sticky in-page navigation (anchor links). items: [{ label, id }] */
export default function SideNav({ items = [], label = 'On this page' }) {
  return (
    <nav className="ds-side-nav" aria-label={label}>
      <ul>
        {items.map((it) => <li key={it.id}><a href={`#${it.id}`}>{it.label}</a></li>)}
      </ul>
    </nav>
  );
}
