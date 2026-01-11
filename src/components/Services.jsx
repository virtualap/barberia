import { useLanguage } from '../LanguageContext';
import './Services.css';

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: '✂️',
      key: 'haircut',
    },
    {
      icon: '🧔',
      key: 'beard',
    },
    {
      icon: '🪒',
      key: 'shave',
    },
    {
      icon: '💈',
      key: 'combo',
    },
    {
      icon: '👦',
      key: 'kids',
    },
    {
      icon: '🎨',
      key: 'design',
    },
  ];

  return (
    <section id="services" className="services">
      <div className="services-container">
        <h2 className="services-title">{t.services.title}</h2>
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.key} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-name">{t.services[service.key].name}</h3>
              <p className="service-description">
                {t.services[service.key].description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
