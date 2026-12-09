import './QuoteBlock.css';

/** Round photo + quote with large quote marks + attribution (Figma: /mission quote blocks). photo: URL or blank circle. */
export default function QuoteBlock({ quote, attribution, photo }) {
  const words = quote.trim().split(' ');
  const last = words.pop();
  return (
    <figure className="ds-quote">
      <div className="ds-quote__photo">{photo && <img src={photo} alt="" />}</div>
      <div className="ds-quote__body">
        <blockquote className="ds-quote__text">{words.join(' ')} <span className="ds-quote__end">{last}</span></blockquote>
        {attribution && <figcaption className="ds-quote__attribution">{attribution}</figcaption>}
      </div>
    </figure>
  );
}
