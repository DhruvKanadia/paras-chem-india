'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useState } from 'react';
import Brand from './Brand';
import MobileMenu from './MobileMenu';

const navLinks = [
  { name: 'Products', href: '/products' },
  { name: 'Industries', href: '/industries' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Principals', href: '/principals' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  return (
    <>
      <header className="top">
        <div className="container">
          <Brand />
          <nav className="nav" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                aria-current={pathname === link.href ? 'page' : pathname.startsWith(`${link.href}/`) ? 'true' : undefined}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="btn btn--primary">Request a quote</Link>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open mobile menu"
            aria-haspopup="dialog"
          >
            Menu
          </button>
        </div>
      </header>
      <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMenu} />
    </>
  );
}
