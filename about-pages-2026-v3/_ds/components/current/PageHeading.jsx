import './PageHeading.css';

/** Centred page title with accent rule. Optional intro paragraph. */
export default function PageHeading({ title, intro }) {
  return (
    <header className="ds-page-heading">
      <h1 className="ds-page-heading__title">{title}</h1>
      <div className="ds-page-heading__rule" aria-hidden="true" />
      {intro && <p className="ds-page-heading__intro">{intro}</p>}
    </header>
  );
}
