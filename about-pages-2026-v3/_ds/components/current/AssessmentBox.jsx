import './AssessmentBox.css';

/**
 * CURRENT-SITE copy of the eLife Assessment panel shown on article pages.
 * Pass the assessment text as children (use <strong> for the terms).
 * caption: optional { before, linkText, href, after } shown below the panel (linkText is the bold article title).
 */
export default function AssessmentBox({ doi, children, caption }) {
  return (
    <figure className="ds-assessment">
      <div className="ds-assessment__panel">
        <h3 className="ds-assessment__title">eLife Assessment</h3>
        <div className="ds-assessment__text">{children}</div>
        {doi && <p className="ds-assessment__doi">{doi}</p>}
        <a className="ds-assessment__more" href="#">Read more about this assessment <span aria-hidden="true">▾</span></a>
      </div>
      {caption && (
        <figcaption className="ds-assessment__caption">
          {caption.before}{caption.linkText && <a href={caption.href || '#'}>{caption.linkText}</a>}{caption.after}
        </figcaption>
      )}
    </figure>
  );
}
