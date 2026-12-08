'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, ChevronDown, ArrowRight, Phone, Mail } from 'lucide-react';
import Logo from './Logo';
import { SERVICES } from '@/data/services';
import { INDUSTRIES } from '@/data/industries';
import { SITE } from '@/data/site';

const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services', menu: 'services' },
  { label: 'Industries', href: '/industries', menu: 'industries' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setOpen(false);
    setSubOpen(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container d-flex align-items-center justify-content-between">
          <Link href="/" className="text-decoration-none" aria-label={`${SITE.name} home`}>
            <Logo light={!scrolled} />
          </Link>

          <nav className="main-nav d-none d-xl-block" aria-label="Main navigation">
            <ul className="nav-list">
              {NAV.map((item) => (
                <li key={item.href} className={`nav-item-wrap ${item.menu ? 'has-menu' : ''}`}>
                  <Link href={item.href} className={`nav-link-item ${isActive(item.href) ? 'active' : ''}`}>
                    {item.label}
                    {item.menu && <ChevronDown size={15} className="nav-caret" aria-hidden="true" />}
                  </Link>

                  {item.menu === 'services' && (
                    <div className="mega-menu">
                      <div className="mega-intro">
                        <span className="eyebrow">Our Services</span>
                        <p>Twelve specialist practices, one accountable partner for your business.</p>
                        <Link href="/services" className="link-arrow">
                          View all services <ArrowRight size={16} />
                        </Link>
                      </div>
                      <ul className="mega-grid">
                        {SERVICES.map(({ slug, title, icon: Icon }) => (
                          <li key={slug}>
                            <Link href={`/services/${slug}`} className="mega-link">
                              <span className="mega-icon"><Icon size={17} strokeWidth={1.8} /></span>
                              {title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.menu === 'industries' && (
                    <div className="drop-menu">
                      {INDUSTRIES.map(({ slug, title, icon: Icon }) => (
                        <Link key={slug} href={`/industries#${slug}`} className="drop-link">
                          <Icon size={16} strokeWidth={1.8} /> {title}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="d-flex align-items-center gap-2">
            <Link href="/contact#consultation" className="btn-nb btn-nb--brass d-none d-md-inline-flex">
              Book a Consultation
            </Link>
            <button
              type="button"
              className="menu-toggle d-xl-none"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`mobile-backdrop ${open ? 'show' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside
        id="mobile-menu"
        className={`mobile-panel ${open ? 'show' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <div className="d-flex align-items-center justify-content-between mb-4">
          <Logo />
          <button type="button" className="menu-toggle menu-toggle--dark" aria-label="Close menu" onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
        </div>

        <ul className="mobile-nav">
          {NAV.map((item) => (
            <li key={item.href}>
              <div className="mobile-nav-row">
                <Link href={item.href} className={isActive(item.href) ? 'active' : ''}>
                  {item.label}
                </Link>
                {item.menu && (
                  <button
                    type="button"
                    className={`sub-toggle ${subOpen === item.menu ? 'open' : ''}`}
                    aria-label={`Show ${item.label}`}
                    aria-expanded={subOpen === item.menu}
                    onClick={() => setSubOpen(subOpen === item.menu ? null : item.menu)}
                  >
                    <ChevronDown size={18} />
                  </button>
                )}
              </div>
              {item.menu && subOpen === item.menu && (
                <ul className="mobile-sub">
                  {(item.menu === 'services' ? SERVICES : INDUSTRIES).map((s) => (
                    <li key={s.slug}>
                      <Link href={item.menu === 'services' ? `/services/${s.slug}` : `/industries#${s.slug}`}>{s.title}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="mobile-panel-footer">
          <Link href="/contact#consultation" className="btn-nb btn-nb--brass w-100 justify-content-center">
            Book a Consultation
          </Link>
          <a href={SITE.phoneHref} className="mobile-contact"><Phone size={16} /> {SITE.phone}</a>
          <a href={`mailto:${SITE.email}`} className="mobile-contact"><Mail size={16} /> {SITE.email}</a>
        </div>
      </aside>
    </>
  );
}
