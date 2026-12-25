'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Brand from './Brand';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'Industries', href: '/industries' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Principals', href: '/principals' },
  { name: 'Contact', href: '/contact' },
];

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // While open the menu covers the page: hold the scroll and keep the keyboard inside.
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflowY;
    document.body.style.overflowY = 'hidden';
    closeButton.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panel.current) return;
      const stops = panel.current.querySelectorAll<HTMLElement>('a, button');
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflowY = overflow;
      opener?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-label="Menu" ref={panel}>
      <div className="bar">
        <Brand onClick={onClose} />
        <button type="button" className="menu-btn" onClick={onClose} aria-label="Close menu" ref={closeButton}>Close</button>
      </div>
      <nav aria-label="Mobile">
        {navLinks.map((link) => (
          <Link key={link.name} href={link.href} onClick={onClose} aria-current={pathname === link.href ? 'page' : undefined}>
            {link.name}
          </Link>
        ))}
      </nav>
      <Link href="/contact" onClick={onClose} className="btn btn--primary">Request a quote</Link>
    </div>
  );
}
