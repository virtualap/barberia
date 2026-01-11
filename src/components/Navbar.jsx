import { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import './Navbar.css';

const Navbar = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h1>Barbería</h1>
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <a onClick={() => scrollToSection('home')} className="navbar-link">
            {t.nav.home}
          </a>
          <a onClick={() => scrollToSection('services')} className="navbar-link">
            {t.nav.services}
          </a>
          <a onClick={() => scrollToSection('about')} className="navbar-link">
            {t.nav.about}
          </a>
          <a onClick={() => scrollToSection('contact')} className="navbar-link">
            {t.nav.contact}
          </a>

          <button onClick={toggleLanguage} className="language-toggle">
            {language === 'es' ? '🇺🇸 EN' : '🇭🇳 ES'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
