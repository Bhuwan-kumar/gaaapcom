import Image from 'next/image';
import { UserRound, Gem, Clock, Lock } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { IMAGES } from '@/data/images';

const REASONS = [
  { icon: UserRound, title: 'Partner-led, always', text: 'Senior Chartered Accountants review and sign every deliverable. You never get passed down the chain.' },
  { icon: Gem, title: 'Depth across disciplines', text: 'Audit, tax, GST, corporate law and advisory specialists under one roof, working from one shared view of your business.' },
  { icon: Clock, title: 'On time, every time', text: 'A compliance calendar built for each client, with internal deadlines set days ahead of statutory ones.' },
  { icon: Lock, title: 'Confidential by design', text: 'Encrypted client portal, strict access controls and professional confidentiality under the ICAI Code of Ethics.' },
];

export default function WhyChooseUs() {
  return (
    <section className="section why-section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 order-lg-2">
            <SectionHeading
              eyebrow="Why Northbridge"
              title="The confidence of a large firm. The care of a close advisor."
              text="Clients stay with us for years because we treat their business the way they do: as something worth building carefully."
            />
            <div className="row g-4 mt-1">
              {REASONS.map(({ icon: Icon, title, text }, i) => (
                <div className="col-sm-6" key={title}>
                  <Reveal delay={i * 80} className="reason">
                    <span className="reason-icon"><Icon size={22} strokeWidth={1.7} /></span>
                    <h3 className="reason-title">{title}</h3>
                    <p className="reason-text">{text}</p>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-6 order-lg-1">
            <Reveal className="why-media">
              <div className="why-img">
                <Image src={IMAGES.whyUs} alt="Chartered Accountant advising a client" fill sizes="(max-width: 992px) 100vw, 45vw" />
              </div>
              <div className="why-float">
                <p className="why-float-value">96%</p>
                <p className="why-float-label">Client retention over the last five years</p>
                <div className="why-bar"><span style={{ width: '96%' }} /></div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
