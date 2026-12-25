const phoneNumber = '919323667667';
const message = encodeURIComponent('Hello, I am interested in your chemical products. Please share details.');

/** Quick contact: two squares at the corner on wide screens, a bar along the bottom on phones. */
export default function WhatsAppButton() {
  return (
    <div className="quick" role="group" aria-label="Quick contact">
      <a href="tel:+919323667667" className="call">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
        </svg>
        <span className="label">Call</span>
      </a>
      <a href={`https://wa.me/${phoneNumber}?text=${message}`} target="_blank" rel="noopener noreferrer" title="WhatsApp">
        <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.502 1.13 6.746 3.048 9.382L1.054 31.316l6.156-1.97A15.917 15.917 0 0016.004 32C24.826 32 32 24.826 32 16.004 32 7.176 24.826 0 16.004 0zm9.31 22.602c-.39 1.1-1.932 2.014-3.168 2.28-.846.18-1.95.324-5.67-1.218-4.762-1.97-7.826-6.804-8.064-7.118-.23-.314-1.932-2.574-1.932-4.908s1.218-3.48 1.652-3.958c.434-.478.948-.598 1.264-.598.314 0 .632.002.908.016.292.014.684-.11 1.07.816.39.948 1.326 3.238 1.444 3.472.118.234.196.508.04.816-.158.314-.236.508-.47.786-.234.274-.492.612-.702.822-.234.234-.478.488-.206.958s1.218 2.01 2.614 3.258c1.796 1.604 3.31 2.1 3.784 2.334.468.234.746.196 1.02-.118.274-.314 1.178-1.374 1.492-1.848.314-.468.632-.39 1.066-.234.434.158 2.762 1.302 3.236 1.54.468.234.786.352.904.548.118.196.118 1.138-.272 2.238z" />
        </svg>
        <span className="label">WhatsApp</span>
      </a>
      <a href="mailto:info@paraschemindia.com?subject=Product%20Enquiry%20-%20Paras%20Chem%20India&body=Hello%2C%0D%0A%0D%0AI%20am%20interested%20in%20your%20chemical%20products.%20Please%20share%20details.%0D%0A%0D%0ARegards" title="Email">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M2 5h20v2.2l-10 6.2L2 7.2zM2 9.5l10 6.2 10-6.2V19H2z" />
        </svg>
        <span className="label">Email</span>
      </a>
    </div>
  );
}
