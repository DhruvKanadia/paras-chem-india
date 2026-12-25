import type { MetadataRoute } from 'next';
import { industries } from '@/data/industries';
import { products } from '@/data/products';
import { SITE_URL } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/products', '/industries', '/services', '/about', '/principals', '/contact'];
  return [
    ...pages,
    ...industries.map(i => `/industries/${i.slug}`),
    ...products.map(p => `/products/${p.slug}`),
  ].map(path => ({ url: `${SITE_URL}${path}` }));
}
