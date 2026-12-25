'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { products, categories, type Product } from '@/data/products';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Formula from '@/components/Formula';

const showsFact = (value?: string) => Boolean(value && value !== 'TBA');

function ProductRows({ items }: { items: Product[] }) {
  return (
    <ul className="rows">
      {items.map(product => (
        <li key={product.slug}>
          <Link href={`/products/${product.slug}`}>
            <b>{product.name}</b>
            {showsFact(product.casNumber) && <span>{product.casNumber}</span>}
            {showsFact(product.formula) && <span><Formula value={product.formula!} /></span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function ProductsCatalog() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get('q') ?? '';

  // The URL holds the filters, so Back, refresh and shared links keep them.
  // An unknown category falls back to all products.
  const categoryParam = searchParams.get('category');
  const selectedCategory = categories.some(c => c.slug === categoryParam) ? categoryParam : null;

  // The input keeps its own state so typing stays instant; the URL follows shortly after.
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const lastWrittenQuery = useRef(queryParam);
  const urlTimer = useRef<ReturnType<typeof setTimeout>>();

  const buildUrl = (category: string | null, query: string) => {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (query.trim()) params.set('q', query.trim());
    const qs = params.toString();
    return qs ? `/products?${qs}` : '/products';
  };

  const selectCategory = (category: string | null) => {
    clearTimeout(urlTimer.current);
    lastWrittenQuery.current = searchQuery.trim();
    window.history.pushState(null, '', buildUrl(category, searchQuery));
  };

  const search = (query: string) => {
    setSearchQuery(query);
    clearTimeout(urlTimer.current);
    urlTimer.current = setTimeout(() => {
      lastWrittenQuery.current = query.trim();
      window.history.replaceState(null, '', buildUrl(selectedCategory, query));
    }, 300);
  };

  // Follow the URL when it changes from outside the input, such as Back or a link.
  useEffect(() => {
    if (queryParam !== lastWrittenQuery.current) {
      lastWrittenQuery.current = queryParam;
      setSearchQuery(queryParam);
    }
  }, [queryParam]);

  useEffect(() => () => clearTimeout(urlTimer.current), []);

  // Process data based on search query
  const processedData = useMemo(() => {
    let result = products;
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        (p.casNumber && p.casNumber.toLowerCase().includes(q)) ||
        (p.formula && p.formula.toLowerCase().includes(q))
      );
    }
    return result;
  }, [searchQuery]);

  // Categories for the "All Products" 6-column directory overview
  const allCats = categories.filter(c => c.slug !== 'other-items');
  const topCategories = allCats.map(cat => ({
    ...cat,
    products: processedData.filter(p => p.categorySlug === cat.slug)
  }));

  // Sort descending by product count
  const sortedCategories = useMemo(() => {
    return [...topCategories].sort((a, b) => b.products.length - a.products.length);
  }, [topCategories]);

  const bottomCategory = categories.find(c => c.slug === 'other-items');
  const bottomCategoryProducts = bottomCategory ? processedData.filter(p => p.categorySlug === bottomCategory.slug) : [];

  // When a specific category is filtered
  const activeCategory = selectedCategory ? categories.find(c => c.slug === selectedCategory) : null;
  const filteredProducts = selectedCategory ? processedData.filter(p => p.categorySlug === selectedCategory) : [];

  // Directory order: the named sectors by size, then the catch-all.
  const directory = [
    ...sortedCategories,
    ...(bottomCategory ? [{ ...bottomCategory, products: bottomCategoryProducts }] : []),
  ].filter(cat => cat.products.length > 0);

  return (
    <>
      <section className="find field">
        <div className="container">
          <h1>Product index</h1>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => search(e.target.value)}
            aria-label="Search products"
            placeholder="Search by name, CAS or formula"
          />
        </div>
      </section>

      <div className="filters" role="group" aria-label="Filter by category">
        <div className="container">
          <button type="button" aria-pressed={!selectedCategory} onClick={() => selectCategory(null)}>All products</button>
          {categories.map(cat => (
            <button
              key={cat.slug}
              type="button"
              aria-pressed={selectedCategory === cat.slug}
              onClick={() => selectCategory(cat.slug === selectedCategory ? null : cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <section className="container" style={{ paddingBottom: 'var(--section-gap-s)' }}>
        {selectedCategory ? (
          <div className="cat">
            <div className="stick">
              <h2>{activeCategory?.name || selectedCategory}</h2>
              <span className="muted">{filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}</span>
              <button type="button" className="txt link" onClick={() => selectCategory(null)}>View all categories</button>
            </div>
            {filteredProducts.length > 0 ? (
              <ProductRows items={filteredProducts} />
            ) : (
              <div className="empty" style={{ paddingTop: 0 }}>
                <h3>No matching chemicals found</h3>
                <p>No products in &quot;{activeCategory?.name}&quot; match your search &quot;{searchQuery}&quot;.</p>
                <button type="button" className="btn btn--primary" onClick={() => search('')}>Clear search</button>
              </div>
            )}
          </div>
        ) : directory.length > 0 ? (
          directory.map(cat => (
            <div className="cat" key={cat.slug}>
              <div className="stick">
                <h2>{cat.name}</h2>
                <button type="button" className="txt link" onClick={() => selectCategory(cat.slug)}>
                  {cat.products.length === 1 ? 'Show only this 1' : `Show only these ${cat.products.length}`}
                </button>
              </div>
              <ProductRows items={cat.products} />
            </div>
          ))
        ) : (
          <div className="empty">
            <h2>No matching chemicals found</h2>
            <p>Nothing in the catalog matches &quot;{searchQuery}&quot;.</p>
            <button type="button" className="btn btn--primary" onClick={() => search('')}>Clear search</button>
          </div>
        )}
      </section>
    </>
  );
}
