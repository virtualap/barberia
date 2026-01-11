import { useLanguage } from '../LanguageContext';
import './Footer.css';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-logo">
            <h3>Barbería</h3>
            <p>Houston, Texas</p>
          </div>
          <div className="footer-info">
            <p>&copy; {currentYear} Barbería. {t.footer.rights}.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
