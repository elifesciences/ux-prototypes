import './Footer.css';

/** Prototype footer (Figma: Placeholder/footer). Links back to the prototypes index. */
export default function Footer({ repoHref = '/ux-prototypes/' }) {
  return (
    <footer className="ds-footer">
      <p>This is a prototype. <a href={repoHref} data-proto-exit>Return to the prototype repo</a>.</p>
    </footer>
  );
}
