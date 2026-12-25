export default function TopContactBar() {
  return (
    <div className="strip">
      <div className="container">
        <ul>
          <li><a href="mailto:info@paraschemindia.com">info@paraschemindia.com</a></li>
          <li className="place">Mumbai, Maharashtra</li>
          <li>Mon to Sat, 9am to 6pm IST</li>
        </ul>
        <ul>
          <li><a href="tel:+919323667667">+91-9323667667</a></li>
          <li><a href="https://wa.me/919323667667" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
        </ul>
      </div>
    </div>
  );
}
