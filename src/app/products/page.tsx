import type { Metadata } from 'next';
import ProductsCatalog from './ProductsCatalog';

export const metadata: Metadata = {
  title: 'Products',
};

// Rendered per request so the server sends the list already filtered by ?category= and ?q=.
export const dynamic = 'force-dynamic';

export default function ProductsPage() {
  return <ProductsCatalog />;
}
