'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/site';

const initials = (name) => name.split(' ').map((n) => n[0]).join('').slice(0, 2);

export default function Testimonial() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = TESTIMONIALS.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 7000);
    return () => clearInterval(id);
  }, [paused, total]);

  const go = (dir) => setIndex((i) => (i + dir + total) % total);
  const t = TESTIMONIALS[index];

  return (
    <section className="section testimonial-section">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-4">
            <span className="eyebrow">Client voices</span>
            <h2 className="section-title">Relationships measured in years, not filings.</h2>
            <p className="section-text">
              Many of our clients have been with us since their first year in business. Here is what a few of them say.
            </p>
            <div className="testimonial-nav">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial"><ChevronLeft size={20} /></button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial"><ChevronRight size={20} /></button>
              <span className="testimonial-count">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="col-lg-8">
            <figure
              className="testimonial-card"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              aria-live="polite"
            >
              <Quote className="testimonial-quote-icon" size={56} strokeWidth={1.2} aria-hidden="true" />
              <blockquote key={index} className="testimonial-text fade-swap">“{t.quote}”</blockquote>
              <figcaption className="testimonial-author">
                <span className="testimonial-avatar" aria-hidden="true">{initials(t.name)}</span>
                <span>
                  <strong>{t.name}</strong>
                  <small>{t.role}, {t.company}</small>
                </span>
              </figcaption>
              <div className="testimonial-dots" role="tablist" aria-label="Choose testimonial">
                {TESTIMONIALS.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Testimonial from ${item.name}`}
                    className={i === index ? 'active' : ''}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
