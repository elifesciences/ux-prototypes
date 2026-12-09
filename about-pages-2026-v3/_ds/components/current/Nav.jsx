import logo from '../../assets/brand/elife-logo.svg?url';
import { url } from '../../lib/url.js';
import Icon from './Icon.jsx';
import Button from './Button.jsx';
import './Nav.css';

const MAIN = [
  ['Home', '/'], ['Browse', '/browse'], ['Magazine', '/magazine'], ['Community', '/community'], ['About', '/about'],
];

/** Global site navigation (Figma: navigation/wide/default). */
export default function Nav() {
  return (
    <header className="ds-nav">
      <div className="ds-nav__inner">
        <div className="ds-nav__main">
          <a href={url('/')} className="ds-nav__logo"><img src={logo} alt="eLife home" /></a>
          <nav className="ds-nav__links" aria-label="Main">
            {MAIN.map(([label, href]) => <a key={href} href={url(href)}>{label}</a>)}
          </nav>
        </div>
        <div className="ds-nav__secondary">
          <a href={url('/search')} className="ds-nav__util"><span className="ds-nav__util-label">Search</span><Icon name="search" /></a>
          <a href={url('/alerts')} className="ds-nav__util"><span className="ds-nav__util-label">Alerts</span><Icon name="bell" /></a>
          <Button href="/publish-with-elife" size="sm">Publish with eLife</Button>
        </div>
      </div>
    </header>
  );
}
