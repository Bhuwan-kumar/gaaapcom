import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="section bg-ivory" style={{ paddingTop: 'calc(var(--header-h) + 120px)' }}>
      <div className="container text-center">
        <p className="nf-code">404</p>
        <h1 className="section-title">This page has been reconciled out of existence.</h1>
        <p className="section-text mx-auto" style={{ maxWidth: 520 }}>The page you are looking for may have moved. Let us take you somewhere useful.</p>
        <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
          <Link href="/" className="btn-nb btn-nb--ink">Back to home <ArrowRight size={18} /></Link>
          <Link href="/contact" className="btn-nb btn-nb--outline">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
