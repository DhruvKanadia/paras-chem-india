import { industries } from '@/data/industries';
import IndustryCard from '@/components/IndustryCard';
import Link from 'next/link';
import { industryCount, productCount } from '@/data/company';

export const metadata = {
  title: 'Industries We Supply',
};

export default function IndustriesPage() {
  return (
    <>
      <section className="sec">
        <div className="container">
          <div className="head">
            <h1>Industries we supply</h1>
            <p className="lead">Specialty chemicals and raw materials for high-performance industrial applications.</p>
          </div>
          <ul className="sectors">
            {industries
              .filter((industry) => industry.slug !== 'other-items')
              .map((industry) => (
                <li key={industry.slug}>
                  <IndustryCard slug={industry.slug} name={industry.name} description={industry.description} image={industry.image} />
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section className="sec field">
        <div className="container">
          <dl className="stats">
            <div><dt>Years of experience</dt><dd>27+</dd></div>
            <div><dt>Products</dt><dd>{productCount}</dd></div>
            <div><dt>Core industries</dt><dd>{industryCount}</dd></div>
            <div><dt>Pan-India reach</dt><dd>100%</dd></div>
          </dl>
        </div>
      </section>

      <section className="sec">
        <div className="container side">
          <h2>Need a custom formulation?</h2>
          <div>
            <p className="lead" style={{ marginTop: 0 }}>
              Our R&amp;D division engineers bespoke chemical solutions precisely tuned to your manufacturing parameters.
            </p>
            <div className="acts"><Link href="/contact" className="btn btn--primary">Consult our experts</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
