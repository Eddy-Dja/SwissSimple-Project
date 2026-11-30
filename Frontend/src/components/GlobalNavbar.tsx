import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import LocalizedLink from './LocalizedLink';
import './GlobalNavbar.css';

export default function GlobalNavbar() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="nav-container">
        <LocalizedLink to="/" className="nav-logo" aria-label="SwissSimple — accueil">
          <img
            src="/favicon.svg"
            alt=""
            className="logo-icon"
            style={{ width: '26px', height: '26px', flexShrink: 0 }}
          />
          <span>
            <span className="logo-red-letter">S</span>wiss
            <span className="logo-red-letter">S</span>imple
          </span>
        </LocalizedLink>

        <div className="nav-links">
          <LocalizedLink to="/radar-fiscal" className="nav-link-btn">{t('nav.impots')}</LocalizedLink>
          <LocalizedLink to="/assurance" className="nav-link-btn">{t('nav.assurance')}</LocalizedLink>
          <LocalizedLink to="/simulateur-avs" className="nav-link-btn">{t('nav.avs')}</LocalizedLink>
          <LocalizedLink to="/simulateur-lpp" className="nav-link-btn">{t('nav.lpp')}</LocalizedLink>
        </div>
      </div>
    </nav>
  );
}