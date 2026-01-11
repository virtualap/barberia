import { useLanguage } from '../LanguageContext';
import './Contact.css';

const Contact = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="contact-title">{t.contact.title}</h2>
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3>{t.contact.address}</h3>
              <p>Houston, Texas</p>
              <a
                href="https://maps.google.com/?q=Houston,TX"
                target="_blank"
                rel="noopener noreferrer"
                className="directions-link"
              >
                {t.contact.getDirections}
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">🕐</div>
              <h3>{t.contact.hours}</h3>
              <p className="hours-text">{t.contact.hoursDetail}</p>
            </div>

            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3>{t.contact.phone}</h3>
              <a href="tel:+1234567890" className="phone-link">
                (123) 456-7890
              </a>
            </div>
          </div>

          <div className="contact-map">
            <div className="map-placeholder">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 2C8.13401 2 5 5.13401 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13401 15.866 2 12 2Z"
                  stroke="#d4af37"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="9" r="2.5" stroke="#d4af37" strokeWidth="2" />
              </svg>
              <p>Houston, Texas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
