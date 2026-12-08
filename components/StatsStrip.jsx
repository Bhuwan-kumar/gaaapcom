import { CalendarCheck, Briefcase, ShieldCheck, Users } from 'lucide-react';
import Counter from './Counter';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { STATS } from '@/data/site';

// One icon per stat, in the same order as STATS in data/site.js
const ICONS = [CalendarCheck, Briefcase, ShieldCheck, Users];

export default function StatsStrip() {
  return (
    <section id="intro" className="section bg-ivory stats-section" aria-label="Northbridge in numbers">
      <div className="container">
        <SectionHeading
          align="center"
          className="stats-heading"
          eyebrow="Northbridge in numbers"
          title="Two decades of counsel, measured in trust."
        />

        <div className="row g-4">
          {STATS.map((s, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div className="col-sm-6 col-xl-3" key={s.label}>
                <Reveal delay={i * 120} className="h-100">
                  <article className="ncard">
                    <Icon className="ncard-mark" aria-hidden="true" />
                    <div className="ncard-top">
                      <span className="ncard-icon" aria-hidden="true">
                        <Icon size={26} />
                      </span>
                      <span className="ncard-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <p className="ncard-value">
                      <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                    </p>
                    <h3 className="ncard-label">{s.label}</h3>
                    {s.note && <p className="ncard-text">{s.note}</p>}
                  </article>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
