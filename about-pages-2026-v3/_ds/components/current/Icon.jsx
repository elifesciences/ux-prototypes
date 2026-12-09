import search from '../../assets/icons/search.svg?url';
import bell from '../../assets/icons/bell.svg?url';
import external from '../../assets/icons/external.svg?url';
import arrowRight from '../../assets/icons/arrow-right.svg?url';
import close from '../../assets/icons/close.svg?url';
import arrowRightSolid from '../../assets/icons/arrow-right-solid.svg?url';
import arrowLink from '../../assets/icons/arrow-link.svg?url';
import chevronLeft from '../../assets/icons/chevron-left.svg?url';
import './Icon.css';

const ICONS = { search, bell, external, 'arrow-right': arrowRight, 'arrow-right-solid': arrowRightSolid, 'arrow-link': arrowLink, 'chevron-left': chevronLeft, close };

/** All icon names, for the design-system icons page. */
export const ICON_NAMES = Object.keys(ICONS);

/** Mask icon: takes the current text colour. Sizes in px. */
export default function Icon({ name, size = 24, className = '' }) {
  return (
    <span
      className={`ds-icon ${className}`}
      aria-hidden="true"
      style={{ '--ds-icon': `url("${ICONS[name]}")`, width: size, height: size }}
    />
  );
}
