import React from 'react';
import { products } from '@/data/products';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Formula, { formulaSize } from '@/components/Formula';
import ProductEnquiryForm from './ProductEnquiryForm';

export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find(p => p.slug === slug);
  return {
    title: product ? product.name : 'Product Not Found'
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find(p => p.slug === slug);
  
  if (!product) {
    notFound();
  }

  const hasCas = product.casNumber && product.casNumber !== 'TBA';
  const hasFormula = product.formula && product.formula !== 'TBA';

  // Show only facts we actually hold. "Standard" is a placeholder, not a purity.
  const facts = [
    { label: 'Purity', value: product.purity === 'Standard' ? '' : product.purity },
    { label: 'Form', value: product.form },
    { label: 'Packaging', value: product.packaging },
    { label: 'Origin', value: product.origin },
  ].filter(fact => fact.value);

  return (
    <>
      <section className="poster poster--short">
        <div className="container">
          <div className="say">
            <h1>{product.name}</h1>
            <p className="lead">Listed under <Link href={`/products?category=${product.categorySlug}`} className="link">{product.category}</Link></p>
            <div className="acts">
              <a href="#product-enquiry" className="btn btn--primary">Request quote</a>
            </div>
          </div>
          <div className="fld">
            <div>
              {hasFormula && <div className={formulaSize(product.formula!)}><Formula value={product.formula!} /></div>}
              {hasCas && <div className={hasFormula ? 'cas' : 'fx fx--l'}>CAS {product.casNumber}</div>}
            </div>
          </div>
        </div>
      </section>

      <div className="sec">
        <div className="container cols">
          <div className="stack">
            <section>
              <h2>Product overview</h2>
              <p className="lead">{product.description}</p>
              {facts.length > 0 && (
                <dl className="facts" style={{ marginTop: 'var(--space-xl)' }}>
                  {facts.map(fact => (
                    <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
                  ))}
                </dl>
              )}
            </section>

            {product.specifications && product.specifications.length > 0 && (
              <section>
                <h2>Technical specifications</h2>
                <div className="scroll">
                  <table>
                    <thead><tr><th>Property</th><th>Value</th><th>Unit</th></tr></thead>
                    <tbody>
                      {product.specifications.map((spec, i) => (
                        <tr key={i}><th scope="row">{spec.property}</th><td>{spec.value}</td><td>{spec.unit || 'None'}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {product.applications && product.applications.length > 0 && (
              <section>
                <h2>Applications and industries</h2>
                <div className="pair">
                  {product.applications.map((app, i) => (
                    <div key={i}><h3>{app.title}</h3><p>{app.description}</p></div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <section id="product-enquiry" className="well stack" style={{ gap: 'var(--space-md)' }}>
            <h2>Quick enquiry</h2>
            <ProductEnquiryForm productSlug={product.slug} productName={product.name} />
          </section>
        </div>
      </div>
    </>
  );
}
