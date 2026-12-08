'use client';

import { useState } from 'react';
import { Send, CircleCheck, LoaderCircle } from 'lucide-react';
import { SERVICES } from '@/data/services';

function FieldError({ errors, name }) {
  return errors[name] ? (
    <div id={`cf-${name}-error`} className="invalid-feedback d-block">{errors[name]}</div>
  ) : null;
}

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email address.';
  if (!/^[+\d][\d\s-]{7,15}$/.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (!v.subject) e.subject = 'Please choose a subject.';
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).';
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      setValues(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="form-success" role="status">
        <CircleCheck size={44} strokeWidth={1.6} />
        <h3>Thank you. Your message is with us.</h3>
        <p>A member of our team will get back to you within one working day.</p>
        <button type="button" className="btn-nb btn-nb--outline" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  const field = (name) => ({
    id: `cf-${name}`,
    name,
    value: values[name],
    onChange,
    className: `form-control nb-input ${errors[name] ? 'is-invalid' : ''}`,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `cf-${name}-error` : undefined,
  });

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="cf-name" className="nb-label">Full name *</label>
          <input type="text" autoComplete="name" placeholder="Your name" {...field('name')} />
          <FieldError errors={errors} name="name" />
        </div>
        <div className="col-md-6">
          <label htmlFor="cf-email" className="nb-label">Email address *</label>
          <input type="email" autoComplete="email" placeholder="you@company.com" {...field('email')} />
          <FieldError errors={errors} name="email" />
        </div>
        <div className="col-md-6">
          <label htmlFor="cf-phone" className="nb-label">Phone number *</label>
          <input type="tel" autoComplete="tel" placeholder="+91 98XXX XXXXX" {...field('phone')} />
          <FieldError errors={errors} name="phone" />
        </div>
        <div className="col-md-6">
          <label htmlFor="cf-subject" className="nb-label">Subject *</label>
          <select {...field('subject')} className={`form-select nb-input ${errors.subject ? 'is-invalid' : ''}`}>
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
            <option value="Consultation request">Consultation request</option>
            <option value="Other">Something else</option>
          </select>
          <FieldError errors={errors} name="subject" />
        </div>
        <div className="col-12">
          <label htmlFor="cf-message" className="nb-label">Message *</label>
          <textarea rows={5} placeholder="Tell us briefly about your business and what you need help with." {...field('message')} />
          <FieldError errors={errors} name="message" />
        </div>
        <div className="col-12 d-flex flex-wrap align-items-center justify-content-between gap-3">
          <p className="form-note mb-0">We respond within one working day. Your details stay confidential.</p>
          <button type="submit" className="btn-nb btn-nb--brass btn-nb--lg" disabled={status === 'sending'}>
            {status === 'sending' ? (
              <>Sending <LoaderCircle size={18} className="spin" /></>
            ) : (
              <>Send Message <Send size={17} /></>
            )}
          </button>
        </div>
        {status === 'error' && (
          <div className="col-12">
            <p className="form-error" role="alert">Something went wrong. Please try again or call us directly.</p>
          </div>
        )}
      </div>
    </form>
  );
}
