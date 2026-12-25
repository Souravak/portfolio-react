import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { profile } from '../data';

// EmailJS public identifiers (safe to ship in the browser).
const SERVICE_ID = 'service_plf4j0k';
const TEMPLATE_ID = 'template_8bsg8gk';
const PUBLIC_KEY = 'XI_R9T5Z7O3tdWEUo';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    setStatus('sending');
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error('Contact form failed to send', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="wrap contact">
      <div>
        <h2>Contact</h2>
        <p>Have a role or a project in mind? Send me a message, or email me directly.</p>
        <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
      </div>
      {/* Field names match the variables in the EmailJS template. */}
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <input id="name" name="your_name" type="text" autoComplete="name" required pattern=".*\S.*" title="Enter your name" />
        <label htmlFor="email">Your email</label>
        <input id="email" name="your_email" type="email" autoComplete="email" required />
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="6" required />
        <button className="button primary" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" className={`form-status ${status}`}>
          {status === 'sent' && 'Message sent. Thanks, I’ll get back to you.'}
          {status === 'error' && (
            <>
              Your message didn’t send. Try again, or email{' '}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </>
          )}
        </p>
      </form>
    </section>
  );
}
