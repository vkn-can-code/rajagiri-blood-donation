// src/pages/public/ContactUs.jsx
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { Card, Button, Field } from '../../components/ui';
import styles from './ContactUs.module.css';

const EMPTY = { name: '', email: '', subject: '', message: '' };

const ContactUs = () => {
  const [formData, setFormData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) e.email = 'Enter a valid email address.';
    if (!formData.subject.trim()) e.subject = 'Enter a subject.';
    if (!formData.message.trim()) e.message = 'Enter your message.';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSending(true);
    // Simulated submission (unchanged behaviour)
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      setFormData(EMPTY);
    }, 1000);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <header className={styles.hero}>
          <h1 className={styles.heroTitle}>Get in touch</h1>
          <p className={styles.heroSubtitle}>
            Have questions about donating? Want to organise a camp? We are here to help.
          </p>
        </header>

        <div className={styles.grid}>
          <Card className={styles.formCard}>
            {submitted ? (
              <div className={styles.success} role="status">
                <CheckCircle2 size={56} aria-hidden="true" />
                <h2>Message sent</h2>
                <p>Thank you for reaching out. We will get back to you shortly.</p>
                <Button variant="secondary" onClick={() => setSubmitted(false)}>Send another message</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className={styles.form}>
                <h2 className={styles.cardTitle}>Send a message</h2>
                <Field label="Your name" name="name" autoComplete="name" required value={formData.name}
                  onChange={handleChange} error={errors.name} />
                <Field label="Email address" type="email" name="email" autoComplete="email" required value={formData.email}
                  onChange={handleChange} error={errors.email} />
                <Field label="Subject" name="subject" required value={formData.subject}
                  onChange={handleChange} error={errors.subject} />
                <Field as="textarea" label="Message" name="message" rows={5} required value={formData.message}
                  onChange={handleChange} error={errors.message} />
                <Button type="submit" block loading={sending}>
                  {sending ? 'Sending…' : <>Send message <Send size={18} aria-hidden="true" /></>}
                </Button>
              </form>
            )}
          </Card>

          <Card as="aside" className={styles.infoCard} aria-label="Contact information">
            <h2 className={styles.cardTitle}>Contact details</h2>
            <ul className={styles.infoList}>
              <li>
                <span className={styles.icon}><Mail size={20} aria-hidden="true" /></span>
                <div>
                  <h3>Email</h3>
                  <p><a href="mailto:support@rlyfe.org">support@rlyfe.org</a></p>
                  <p><a href="mailto:volunteers@rlyfe.org">volunteers@rlyfe.org</a></p>
                </div>
              </li>
              <li>
                <span className={styles.icon}><Phone size={20} aria-hidden="true" /></span>
                <div>
                  <h3>Phone</h3>
                  <p><a href="tel:+919876543210">+91 98765 43210</a></p>
                  <p>Mon-Sat, 9am - 6pm</p>
                </div>
              </li>
              <li>
                <span className={styles.icon}><MapPin size={20} aria-hidden="true" /></span>
                <div>
                  <h3>Visit</h3>
                  <p>Rajagiri College of Social Sciences</p>
                  <p>Kalamassery, Kochi, Kerala</p>
                </div>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
