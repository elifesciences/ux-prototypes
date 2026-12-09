import { url } from '../../lib/url.js';
import './PageHero.css';

/**
 * NEW page header for the redesigned pages (Figma: /about hero). Eyebrow, big title, intro, optional illustration.
 * art: image URL. artWidth/artLeft/artTop: placement in px within the 1200px column (illustrations differ per page).
 * parent: { label, href } — sub-pages: a small tag link up to the parent section (e.g. 'About eLife'), shown instead of the eyebrow.
 * wide: with variant 'narrow', use the wider 996px column (text stays max 872px).
 * variant: 'default' (wide, with illustration) | 'narrow' (centred text column, no art — e.g. Mission)
 */
export default function PageHero({ eyebrow, parent, title, intro, art, artWidth, artLeft = 545, artTop = -100, variant = 'default', wide = false }) {
  return (
    <section className={`ds-page-hero ds-page-hero--${variant}${wide ? ' ds-page-hero--wide' : ''}`}>
      <div className="ds-page-hero__inner">
        {art && (
          <img className="ds-page-hero__art" src={art} alt="" aria-hidden="true"
            style={{ left: artLeft, top: artTop, width: artWidth }} />
        )}
        <div className="ds-page-hero__content">
          <div className="ds-page-hero__titles">
            {parent ? (
              <a className="ds-page-hero__tag" href={url(parent.href)}>{parent.label}</a>
            ) : eyebrow && <p className="ds-page-hero__eyebrow">{eyebrow}</p>}
            <h1 className="ds-page-hero__title">{title}</h1>
          </div>
          {intro && <p className="ds-page-hero__intro">{intro}</p>}
        </div>
      </div>
    </section>
  );
}
