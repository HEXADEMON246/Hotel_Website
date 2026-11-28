import { useState } from 'react';
import Button from '../components/Button';
import './PageHero.css';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <section className="page-hero page-hero--contact">
        <div className="page-hero__overlay" />
        <div className="container page-hero__content">
          <h1>CONTACT-US</h1>
          <p>We would love to hear from you. Reach out anytime.</p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2 className="section-title">WE ARE HERE FOR YOU</h2>
            <p>
              At Luxury Hotels, we take our customers seriously. Do you have any enquiries,
              complaints or requests? Simply fill the form and we will get back to you.
            </p>
            <ul className="contact-details">
              <li>
                <strong>Address</strong>
                <span>497 Evergreen Rd. Roseville, CA 95673</span>
              </li>
              <li>
                <strong>Phone</strong>
                <span>+44 345 678 903</span>
              </li>
              <li>
                <strong>Email</strong>
                <span>luxury_hotels@gmail.com</span>
              </li>
            </ul>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted && (
              <div className="contact-success">
                Thank you! We have received your message and will reply shortly.
              </div>
            )}
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message / Inquiry</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <Button type="submit" variant="primary">
              Submit
            </Button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;
