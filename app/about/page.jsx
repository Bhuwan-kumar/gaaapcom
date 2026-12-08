import Image from 'next/image';
import { Eye, Target, Scale, Lightbulb, Handshake, ShieldCheck, Users, Compass, Award, BadgeCheck, Layers, Sparkles } from 'lucide-react';
import PageHero from '@/components/PageHero';
import AboutSection from '@/components/AboutSection';
import SectionHeading from '@/components/SectionHeading';
import StatsStrip from '@/components/StatsStrip';
import TeamCard from '@/components/TeamCard';
import Reveal from '@/components/Reveal';
import CTASection from '@/components/CTASection';
import { IMAGES } from '@/data/images';
import { FOUNDER, TEAM, MILESTONES } from '@/data/team';

export const metadata = {
  title: 'About Us',
  description:
    'Meet Northbridge & Co., a partner-led Chartered Accountant firm founded in 2004. Our vision, mission, values, leadership and team.',
  alternates: { canonical: '/about' },
};

const VALUES = [
  { icon: Scale, title: 'Integrity first', text: 'We give the honest answer, even when it is not the convenient one. Independence is non-negotiable.' },
  { icon: Lightbulb, title: 'Practical insight', text: 'Advice that works in the real world of cash flows, deadlines and people, not just on paper.' },
  { icon: Handshake, title: 'Long-term partnership', text: 'We measure success by how long clients stay, and most stay for years.' },
  { icon: ShieldCheck, title: 'Uncompromising quality', text: 'Every file is reviewed by a partner. Every deliverable is checked twice.' },
  { icon: Users, title: 'Accessible expertise', text: 'Senior people who pick up the phone and explain things in plain language.' },
  { icon: Compass, title: 'Continuous learning', text: 'Tax law changes every year. Our teams train every month to stay ahead of it.' },
];

const ACHIEVEMENTS = [
  { icon: BadgeCheck, title: 'Peer-reviewed firm', text: 'Peer review certificate issued by the ICAI Peer Review Board.' },
  { icon: Award, title: 'Bank & PSU empanelment', text: 'Empanelled for statutory and concurrent audits with leading banks.' },
  { icon: Layers, title: '14 states served', text: 'Active clients across India, plus NRI and cross-border engagements.' },
  { icon: Sparkles, title: 'Cloud-first since 2019', text: 'Secure portal, e-signatures and real-time dashboards for every client.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Northbridge"
        title="Two decades of helping businesses see their numbers clearly."
        text="We are a partner-led Chartered Accountant firm built on rigour, responsiveness and long-term relationships."
        image={IMAGES.aboutHero}
        crumbs={[{ label: 'About Us' }]}
      />

      <StatsStrip />
      <AboutSection showButton={false} />

      {/* Vision & mission */}
      <section className="section bg-ivory">
        <div className="container">
          <SectionHeading align="center" eyebrow="Purpose" title="What guides every engagement we take on." />
          <div className="row g-4">
            <div className="col-md-6">
              <Reveal className="vm-card vm-card--ink">
                <span className="vm-icon"><Eye size={28} strokeWidth={1.6} /></span>
                <h3>Our Vision</h3>
                <p>
                  To be the most trusted financial partner for India’s growing businesses: the firm founders call first
                  when a decision really matters.
                </p>
              </Reveal>
            </div>
            <div className="col-md-6">
              <Reveal delay={100} className="vm-card">
                <span className="vm-icon"><Target size={28} strokeWidth={1.6} /></span>
                <h3>Our Mission</h3>
                <p>
                  To deliver audit, tax and advisory work of uncompromising quality, explained clearly and delivered on time,
                  so our clients can grow with confidence and stay fully compliant.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section">
        <div className="container">
          <div className="founder-wrap">
            <div className="row g-0">
              <div className="col-lg-5">
                <div className="founder-img">
                  <Image src={FOUNDER.image} alt={`Portrait of ${FOUNDER.name}`} fill sizes="(max-width: 992px) 100vw, 40vw" />
                </div>
              </div>
              <div className="col-lg-7">
                <div className="founder-body">
                  <span className="eyebrow">Founder &amp; Managing Partner</span>
                  <h2 className="section-title mb-2">{FOUNDER.name}</h2>
                  <p className="text-muted mb-0">{FOUNDER.role}</p>
                  <blockquote className="founder-quote">“{FOUNDER.quote}”</blockquote>
                  {FOUNDER.bio.map((p) => (
                    <p key={p.slice(0, 20)} className="section-text">{p}</p>
                  ))}
                  <ul className="cred-list">
                    {FOUNDER.credentials.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-sage">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Our values"
            title="The professional standards we hold ourselves to."
          />
          <div className="row g-4">
            {VALUES.map(({ icon: Icon, title, text }, i) => (
              <div className="col-lg-4 col-md-6" key={title}>
                <Reveal delay={(i % 3) * 80} className="value-card">
                  <span className="reason-icon"><Icon size={22} strokeWidth={1.7} /></span>
                  <h3 className="reason-title">{title}</h3>
                  <p className="reason-text">{text}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & achievements */}
      <section className="section ink-section">
        <div className="container">
          <SectionHeading
            light
            eyebrow="Experience & achievements"
            title="Built steadily, one trusted relationship at a time."
            text="From a four-person practice to a multi-disciplinary firm serving clients across India."
          />
          <ol className="timeline mb-5">
            {MILESTONES.map((m) => (
              <li key={m.year}>
                <span className="timeline-year">{m.year}</span>
                <p>{m.text}</p>
              </li>
            ))}
          </ol>
          <div className="row g-4 pt-4">
            {ACHIEVEMENTS.map(({ icon: Icon, title, text }) => (
              <div className="col-lg-3 col-sm-6" key={title}>
                <div className="achievement">
                  <Icon size={28} strokeWidth={1.6} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Leadership team"
            title="The people behind your numbers."
            text="Partners and specialists who bring depth across audit, tax, GST and advisory."
          />
          <div className="row g-4">
            {TEAM.map((m, i) => (
              <div className="col-lg-3 col-sm-6" key={m.name}>
                <Reveal delay={i * 80} className="h-100">
                  <TeamCard member={m} />
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Work with a team that treats your business like its own." />
    </>
  );
}
