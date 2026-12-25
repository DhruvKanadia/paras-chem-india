'use client';

import Link from 'next/link';
import { useState } from 'react';
import Brand from './Brand';
import { DELIVERY_FAILED_MESSAGE } from '@/data/contact';

export default function Footer({ industryCount }: { industryCount: number }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (response.ok) { setStatus('success'); setEmail(''); }
      else {
        const data = await response.json().catch(() => null);
        setError(data?.error || DELIVERY_FAILED_MESSAGE);
        setStatus('error');
      }
    } catch {
      setError(DELIVERY_FAILED_MESSAGE);
      setStatus('error');
    }
  };

  return (
    <footer>
      <section className="ask">
        <div className="container">
          <div>
            <h2>Ready to source chemicals?</h2>
            <p className="lead">Get competitive quotes from India&apos;s trusted distributor.</p>
          </div>
          <div className="acts">
            <Link href="/contact" className="btn btn--primary">Request a quote</Link>
            <a href="tel:+919323667667" className="btn btn--secondary">Call us</a>
          </div>
        </div>
      </section>

      <div className="foot">
        <div className="container">
          <div className="grid4">
            <div className="stack" style={{ gap: 'var(--space-lg)', alignContent: 'start' }}>
              <Brand />
              <p className="dim">
                One of India&apos;s leading chemical distributors, supplying high-quality chemicals across {industryCount} industries for over 27 years.
              </p>
            </div>

            <nav aria-label="Footer">
              <h2>Pages</h2>
              <ul>
                {[
                  { name: 'Products', href: '/products' },
                  { name: 'Industries', href: '/industries' },
                  { name: 'About us', href: '/about' },
                  { name: 'Services', href: '/services' },
                  { name: 'Principals', href: '/principals' },
                  { name: 'Contact', href: '/contact' },
                ].map(link => (
                  <li key={link.name}><Link href={link.href}>{link.name}</Link></li>
                ))}
              </ul>
            </nav>

            <div>
              <h2>Contact us</h2>
              <p className="dim">
                802, Runwal R Square,<br />
                LBS Marg, Veena Nagar, Mulund West,<br />
                Mumbai 400080, Maharashtra
              </p>
              <ul style={{ marginTop: 'var(--space-sm)' }}>
                <li><a href="tel:+919323667667">+91-9323667667</a></li>
                <li><a href="tel:+919136003604">+91-9136003604</a></li>
                <li><a href="mailto:info@paraschemindia.com">info@paraschemindia.com</a></li>
                <li><a href="https://wa.me/919323667667" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              </ul>
            </div>

            <div>
              <h2>Stay updated</h2>
              <p className="dim">Subscribe for the latest product updates and industry news.</p>
              {status === 'success' ? (
                <p role="status" style={{ marginTop: 'var(--space-md)' }}>Thanks for subscribing.</p>
              ) : (
                <form onSubmit={handleSubscribe} className="form" style={{ marginTop: 'var(--space-sm)' }}>
                  <input
                    type="email"
                    aria-label="Email address"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                  />
                  <button type="submit" disabled={status === 'loading'} className="btn">
                    {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
                  </button>
                  {status === 'error' && (
                    <p role="alert" className="alert">{error}</p>
                  )}
                </form>
              )}
            </div>
          </div>

          <div className="marks">
            {/* eslint-disable @next/next/no-img-element -- small vector marks, nothing to resize */}
            <img src="/marks/iso-9001-2015.svg" alt="ISO 9001:2015" width={70} height={64} loading="lazy" />
            <img src="/marks/msme.svg" alt="Micro, Small and Medium Enterprises (MSME)" width={73} height={64} loading="lazy" />
            {/* eslint-enable @next/next/no-img-element */}
          </div>

          <div className="legal">
            <span>© {new Date().getFullYear()} Paras Chem India. All rights reserved.</span>
            <span>Est. 1999</span>
            <span>ISO 9001:2015 Certified</span>
            <span>GSTIN: 27ACVPK1617L1Z4</span>
            <span>UDYAM: UDYAM-MH-18-0084113</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
