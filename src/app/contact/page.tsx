'use client';

import React, { useState } from 'react';
import Toast from '@/components/Toast';
import { DELIVERY_FAILED_MESSAGE } from '@/data/contact';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
    website: '', // Honeypot field for spam bots
    _time: 0,
  });

  // Set form load timestamp on mount
  React.useEffect(() => {
    setFormData(prev => ({ ...prev, _time: Date.now() }));
  }, []);
  const [submitting, setSubmitting] = useState(false);
  const [toastConfig, setToastConfig] = useState<{ message: string; type: 'success' | 'error'; isVisible: boolean }>({
    message: '',
    type: 'success',
    isVisible: false
  });

  const showToast = (message: string, type: 'success' | 'error') => {
    setToastConfig({ message, type, isVisible: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      const data = await res.json();
      
      if (res.ok) {
        showToast(data.message || 'Enquiry submitted successfully. We will be in touch soon!', 'success');
        setFormData({ name: '', company: '', email: '', phone: '', message: '', website: '', _time: Date.now() });
      } else {
        showToast(data.error || 'Failed to submit enquiry. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Contact submit error:', error);
      showToast(DELIVERY_FAILED_MESSAGE, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Toast
        message={toastConfig.message}
        type={toastConfig.type}
        isVisible={toastConfig.isVisible}
        onClose={() => setToastConfig(prev => ({ ...prev, isVisible: false }))}
      />

      <section className="poster poster--short">
        <div className="container">
          <div className="say">
            <h1>Get in touch</h1>
            <p className="lead">Whether you need a bulk quote, technical support, or have a general enquiry, our team is ready to assist you.</p>
          </div>
          <div className="fld">
            <div>
              <h2>Request a bulk quote</h2>
              <p style={{ marginTop: 'var(--space-md)' }}>Looking for industrial-scale quantities? Get specialized pricing for large volume orders.</p>
              <div className="acts">
                <button
                  type="button"
                  onClick={() => {
                    const formElement = document.getElementById('enquiry-form-section');
                    if (formElement) formElement.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn btn--primary"
                >
                  Start quote request
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sec">
        <div className="container cols">
          <section id="enquiry-form-section" className="stack" style={{ gap: 'var(--space-md)', scrollMarginTop: '100px' }}>
            <h2>General enquiry</h2>
            <form onSubmit={handleSubmit} className="form">
              {/* Anti-spam honeypot field - invisible to real humans */}
              <div style={{ display: 'none', position: 'absolute', left: '-9999px' }} aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({...formData, website: e.target.value})}
                />
              </div>

              <div className="two">
                <div>
                  <label htmlFor="name">Full name *</label>
                  <input type="text" id="name" autoComplete="name" required value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label htmlFor="company">Company name</label>
                  <input type="text" id="company" autoComplete="organization" value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})} />
                </div>
                <div>
                  <label htmlFor="email">Email address *</label>
                  <input type="email" id="email" autoComplete="email" required value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div>
                  <label htmlFor="phone">Phone number</label>
                  <input type="tel" id="phone" autoComplete="tel" value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>

              <div>
                <label htmlFor="message">Your message *</label>
                <textarea id="message" required rows={5} value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
              </div>

              <button type="submit" disabled={submitting} className="btn btn--primary">
                {submitting ? 'Sending...' : 'Send message'}
              </button>
            </form>
          </section>

          <section className="stack" style={{ gap: 'var(--space-md)' }}>
            <h2>Headquarters</h2>
            <dl className="facts">
              <div>
                <dt>Address</dt>
                <dd>
                  802, Runwal R Square,<br />
                  LBS Marg, Veena Nagar,<br />
                  Mulund West,<br />
                  Mumbai, Maharashtra 400080<br />
                  <a href="https://www.google.com/maps/search/?api=1&query=802+Runwal+R+Square,+LBS+Marg,+Veena+Nagar,+Mulund+West,+Mumbai,+Maharashtra+400080" target="_blank" rel="noopener noreferrer" className="link">Get directions</a>
                </dd>
              </div>
              <div><dt>PO confirmation</dt><dd><a href="tel:+919323667667" className="link">+91-9323667667</a></dd></div>
              <div><dt>Dispatch, invoice, accounts</dt><dd><a href="tel:+919136003604" className="link">+91-9136003604</a></dd></div>
              <div><dt>Payment related</dt><dd><a href="tel:+919833658942" className="link">+91-9833658942</a></dd></div>
              <div><dt>Hours</dt><dd>Mon to Sat, 9am to 6pm IST</dd></div>
              <div><dt>Email</dt><dd><a href="mailto:info@paraschemindia.com" className="link">info@paraschemindia.com</a></dd></div>
              <div><dt>Website</dt><dd><a href="https://www.paraschemindia.com" target="_blank" rel="noopener noreferrer" className="link">www.paraschemindia.com</a></dd></div>
              <div><dt>GSTIN</dt><dd>27ACVPK1617L1Z4</dd></div>
              <div><dt>UDYAM</dt><dd>UDYAM-MH-18-0084113</dd></div>
            </dl>
          </section>
        </div>
      </div>

      <section className="container" style={{ paddingBottom: 'var(--section-gap-s)' }}>
        <div className="head" style={{ marginBottom: 'var(--space-lg)' }}>
          <h2>Mulund West facility</h2>
          <p><a href="https://www.google.com/maps/search/?api=1&query=802+Runwal+R+Square,+LBS+Marg,+Veena+Nagar,+Mulund+West,+Mumbai,+Maharashtra+400080" target="_blank" rel="noopener noreferrer" className="link">Open in Google Maps</a></p>
        </div>
        <iframe
          title="Paras Chem India Location Map"
          src="https://maps.google.com/maps?q=Runwal+R+Square,+LBS+Marg,+Veena+Nagar,+Mulund+West,+Mumbai,+Maharashtra+400080&t=&z=15&ie=UTF8&iwloc=&output=embed"
          className="map-frame"
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </>
  );
}
