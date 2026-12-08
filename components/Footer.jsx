import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Logo from './Logo';
import SocialIcons from './SocialIcons';
import { SITE } from '@/data/site';
import { SERVICES } from '@/data/services';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">

        <div className="row g-5 footer-main">
          <div className="col-lg-4 col-md-6">
            <Logo light />
            <p className="footer-about">
              A Chartered Accountant firm helping founders, family businesses and corporates build financial clarity since {SITE.founded}.
            </p>
            <SocialIcons />
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 col-6">
            <h3 className="footer-heading">Our Services</h3>
            <ul className="footer-links">
              {SERVICES.slice(0, 7).map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h3 className="footer-heading">Get in Touch</h3>
            <ul className="footer-contact">
              <li><MapPin size={18} /><span>{SITE.address.line1}<br />{SITE.address.line2}</span></li>
              <li><Phone size={18} /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
              <li><Mail size={18} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><Clock size={18} /><span>{SITE.hours}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} {SITE.legalName}. All rights reserved.</p>
          <ul>
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms &amp; Conditions</Link></li>
            <li><a href="/sitemap.xml">Sitemap</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
