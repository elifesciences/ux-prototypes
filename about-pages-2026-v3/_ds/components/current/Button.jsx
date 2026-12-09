import { url } from '../../lib/url.js';
import './Button.css';

/**
 * Pill button (rendered as a link).
 * variant: 'primary' | 'secondary'   size: 'sm' (36px) | 'md' (48px) | 'lg' (52px)   block: full width
 */
export default function Button({ href = '#', variant = 'primary', size = 'md', block = false, children, ...rest }) {
  return (
    <a href={url(href)} className={`ds-btn ds-btn--${variant} ds-btn--${size}${block ? ' ds-btn--block' : ''}`} {...rest}>
      {children}
    </a>
  );
}
