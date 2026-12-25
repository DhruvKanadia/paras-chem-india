import { industries } from '@/data/industries';
import { products } from '@/data/products';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return industries.map(ind => ({ slug: ind.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = industries.find(ind => ind.slug === slug);
  return {
    title: industry ? `${industry.name} Solutions` : 'Industry Not Found'
  };
}

export default async function IndustryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = industries.find(ind => ind.slug === slug);

  if (!industry) {
    notFound();
  }

  const listed = products.filter(p => p.categorySlug === industry.slug).length;

  return (
    <>
      <section className="poster poster--short">
        <div className="container">
          <div className="say">
            <h1>{industry.name}</h1>
            <p className="lead">{industry.description}</p>
          </div>
          <div className="fld">
            <div><b className="num-xl">{listed}</b></div>
            <p>
              Products listed for this sector. <Link href={`/products?category=${industry.slug}`} className="link">See them in the catalog</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container cols">
          {industry.image && (
            <div className="photo" style={{ aspectRatio: '16 / 9' }}>
              <Image src={industry.image} alt="" fill priority sizes="(max-width: 60rem) 100vw, 780px" />
            </div>
          )}
          <p className="lead">{industry.heroDescription || industry.description}</p>
        </div>
      </section>

      {industry.applications && industry.applications.length > 0 && (
        <section className="sec sec--tint">
          <div className="container">
            <div className="head"><h2>Core applications</h2></div>
            <div className="three">
              {industry.applications.map((app, i) => (
                <div key={i}>
                  <h3>{app.title}</h3>
                  <p>{app.description}</p>
                  {app.chemicals && app.chemicals.length > 0 && <p>Key chemicals: {app.chemicals.join(', ')}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {industry.chemicals && industry.chemicals.length > 0 && (
        <section className="sec">
          <div className="container">
            <div className="head"><h2>Featured chemicals</h2></div>
            <table>
              <thead>
                <tr><th>Chemical</th><th className="hide-s">CAS number</th><th>Application</th><th className="end">Next step</th></tr>
              </thead>
              <tbody>
                {industry.chemicals.map((chem, i) => {
                  const cas = chem.casNumber || products.find(p => p.slug === chem.productSlug)?.casNumber;
                  return (
                    <tr key={i}>
                      <th scope="row">{chem.name}</th>
                      <td className="hide-s">{cas && cas !== 'TBA' ? cas : 'On request'}</td>
                      <td>{chem.application || 'On request'}</td>
                      <td className="end">
                        {chem.productSlug ? (
                          <Link href={`/products/${chem.productSlug}`} className="link">View product</Link>
                        ) : (
                          <Link href="/contact" className="link">Enquire</Link>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="sec mark">
        <div className="container side">
          <h2>Need technical advice?</h2>
          <div>
            <p className="lead" style={{ marginTop: 0 }}>
              Our industry experts can help you select the optimal chemical formulations for your specific manufacturing process.
            </p>
            <div className="acts">
              <a href="mailto:info@paraschemindia.com?subject=Technical%20Consultation%20-%20Paras%20Chem%20India" className="btn btn--primary">
                Email our experts
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
