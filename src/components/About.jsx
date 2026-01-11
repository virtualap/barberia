import { useLanguage } from '../LanguageContext';
import './About.css';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="about-title">{t.about.title}</h2>
        <div className="about-content">
          <div className="about-image">
            <div className="image-placeholder">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 14C14.2091 14 16 12.2091 16 10C16 7.79086 14.2091 6 12 6C9.79086 6 8 7.79086 8 10C8 12.2091 9.79086 14 12 14Z" stroke="#d4af37" strokeWidth="2"/>
                <path d="M3 20C3 17.2386 7.02944 15 12 15C16.9706 15 21 17.2386 21 20" stroke="#d4af37" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
          <div className="about-text">
            <p>{t.about.description}</p>
            <div className="about-features">
              <div className="feature">
                <div className="feature-icon">✂️</div>
                <div className="feature-text">
                  <h3>{t.nav.services}</h3>
                  <p>Profesionales</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">⭐</div>
                <div className="feature-text">
                  <h3>Calidad</h3>
                  <p>Garantizada</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">🏆</div>
                <div className="feature-text">
                  <h3>Experiencia</h3>
                  <p>Comprobada</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
