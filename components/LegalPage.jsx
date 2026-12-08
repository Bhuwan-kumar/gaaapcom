import PageHero from './PageHero';
import { IMAGES } from '@/data/images';

export default function LegalPage({ title, intro, updated, sections }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} text={intro} image={IMAGES.legalHero} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="container">
          <div className="legal-content">
            <span className="legal-updated">Last updated: {updated}</span>
            {sections.map((s) => (
              <div key={s.heading}>
                <h2>{s.heading}</h2>
                {s.body.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
