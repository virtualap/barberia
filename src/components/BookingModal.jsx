import { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import './BookingModal.css';

const BookingModal = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    notes: '',
  });

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
    '6:00 PM', '6:30 PM',
  ];

  const services = [
    { key: 'haircut', name: t.services.haircut.name },
    { key: 'beard', name: t.services.beard.name },
    { key: 'shave', name: t.services.shave.name },
    { key: 'combo', name: t.services.combo.name },
    { key: 'kids', name: t.services.kids.name },
    { key: 'design', name: t.services.design.name },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Here you would typically send the data to your backend or email service
    console.log('Booking submitted:', formData);

    // Show success message
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      date: '',
      time: '',
      notes: '',
    });
    setIsSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {!isSubmitted ? (
          <>
            <div className="modal-header">
              <h2>{t.booking.title}</h2>
              <button className="modal-close" onClick={handleClose}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-group">
                <label htmlFor="name">
                  {t.booking.name} <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.booking.namePlaceholder}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">
                    {t.booking.phone} <span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t.booking.phonePlaceholder}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">{t.booking.email}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.booking.emailPlaceholder}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="service">
                  {t.booking.service} <span className="required">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">{t.booking.selectService}</option>
                  {services.map((service) => (
                    <option key={service.key} value={service.key}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">
                    {t.booking.date} <span className="required">*</span>
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="time">
                    {t.booking.time} <span className="required">*</span>
                  </label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  >
                    <option value="">{t.booking.selectTime}</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="notes">{t.booking.notes}</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder={t.booking.notesPlaceholder}
                  rows="3"
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={handleClose}>
                  {t.booking.cancel}
                </button>
                <button type="submit" className="btn-submit">
                  {t.booking.submit}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h2>{t.booking.success}</h2>
            <p>{t.booking.successMessage}</p>
            <button className="btn-close" onClick={handleClose}>
              {t.booking.close}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
