'use client';
import React, { useState } from 'react';
import { CONTACT_PHONE, CONTACT_PHONE_HREF } from '@/data/contact';
interface ProductEnquiryFormProps {
  productName: string;
  productSlug: string;
}
export default function ProductEnquiryForm({ productName, productSlug }: ProductEnquiryFormProps) {
  const [formData, setFormData] = useState({
    quantity: '',
    company: '',
    email: '',
    website: '',
    _time: 0,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  React.useEffect(() => {
    setFormData(prev => ({ ...prev, _time: Date.now() }));
  }, []);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, productName, productSlug }),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({ quantity: '', company: '', email: '', website: '', _time: Date.now() });
      } else {
        const data = await res.json().catch(() => null);
        setError(data?.error || 'We could not send your enquiry.');
      }
    } catch (err) {
      console.error('Enquiry error:', err);
      setError('We could not reach our server. Check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };
  if (submitted) {
    return (
      <div className="done" role="status">
        <h3>Enquiry sent</h3>
        <p>We&apos;ve received your request for {productName}. Our team will contact you shortly.</p>
        <button 
          onClick={() => setSubmitted(false)}
          type="button"
          className="txt link"
        >
          Send another enquiry
        </button>
      </div>
    );
  }
  return (
    <form onSubmit={handleSubmit} className="form">
      {/* Honeypot field for bot protection */}
      <div style={{ display: 'none', position: 'absolute', left: '-9999px' }} aria-hidden="true">
        <label htmlFor="prod-website">Website</label>
        <input 
          type="text" 
          id="prod-website" 
          name="website" 
          tabIndex={-1} 
          autoComplete="off" 
          value={formData.website} 
          onChange={(e) => setFormData({...formData, website: e.target.value})} 
        />
      </div>
      <div>
        <label htmlFor="quantity">Required quantity</label>
        <input 
          type="text" 
          id="quantity"
          required
          placeholder="e.g. 500 KG"
          value={formData.quantity}
          onChange={(e) => setFormData({...formData, quantity: e.target.value})}
        />
      </div>
      <div>
        <label htmlFor="company">Company name</label>
        <input 
          type="text" 
          id="company"
          autoComplete="organization"
          required
          placeholder="Your Company"
          value={formData.company}
          onChange={(e) => setFormData({...formData, company: e.target.value})}
        />
      </div>
      <div>
        <label htmlFor="email">Work email</label>
        <input 
          type="email" 
          id="email"
          autoComplete="email"
          required
          placeholder="email@company.com"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
      </div>
      {error && (
        <div role="alert" className="alert">
          <p>{error}</p>
          {!error.includes(CONTACT_PHONE) && (
            <p>
              Or call us on <a href={CONTACT_PHONE_HREF} className="link">{CONTACT_PHONE}</a>.
            </p>
          )}
        </div>
      )}
      <button 
        type="submit" 
        disabled={submitting}
        className="btn btn--primary"
      >
        {submitting ? 'Sending...' : 'Send enquiry'}
      </button>
      <p className="muted">
        By submitting, you agree to our privacy policy.
      </p>
    </form>
  );
}
