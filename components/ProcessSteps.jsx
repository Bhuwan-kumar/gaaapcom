import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { PROCESS } from '@/data/site';

export default function ProcessSteps({ tinted = false }) {
  return (
    <section className={`section process-section ${tinted ? 'bg-ivory' : ''}`}>
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Our approach"
          title="A clear path from first call to lasting partnership."
          text="No ambiguity about scope, timelines or fees. Here is exactly how we work with new clients."
        />
        <ol className="process-grid">
          {PROCESS.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 100} className="process-step">
                <span className="process-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-text">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
