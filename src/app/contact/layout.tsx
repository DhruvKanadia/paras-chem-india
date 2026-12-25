import type { Metadata } from 'next';

// The contact page is a client component, so its title lives here.
export const metadata: Metadata = {
  title: 'Contact Us',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
