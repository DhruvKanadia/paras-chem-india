import { Fragment } from 'react'
import Link from 'next/link'
import IndustryPicker from '@/components/IndustryPicker'
import OfftakePie from '@/components/OfftakePie'
import { industries } from '@/data/industries'
import { principalsByVolume } from '@/data/principals'
import { products } from '@/data/products'

const sectors = [
  { title: 'Soaps & Detergent', slug: 'soaps-and-detergent', tagline: 'Surfactants, neutralizers and foam boosters' },
  { title: 'Textile Industry', slug: 'textile-industry', tagline: 'Dyeing, bleaching and finishing auxiliaries' },
  { title: 'Pharma Industry', slug: 'pharma-industry', tagline: 'High-purity solvents, APIs and excipients' },
  { title: 'Food & Beverage', slug: 'food-industry', tagline: 'Food-grade additives and preservatives' },
  { title: 'Oil Field', slug: 'oil-field', tagline: 'Drilling fluids, stimulation and completion' },
  { title: 'Plastic Additives', slug: 'plastic-industry', tagline: 'Polymer compounding, fillers and stabilizers' },
].map(sector => ({ ...sector, image: industries.find(i => i.slug === sector.slug)!.image!, count: products.filter(p => p.categorySlug === sector.slug).length }))

const headline = ['Global', 'Import', '&', 'Distribution.']

const charted = principalsByVolume.filter(p => p.tonnes > 0)
const uncharted = principalsByVolume.filter(p => p.tonnes === 0)

export default function HomePage() {
  return (
    <>
      <section className="dusk">
        <div className="port" aria-hidden="true">
          <picture>
            <source media="(max-width: 47.99rem)" srcSet="/port-dusk-tall.webp" />
            {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed, with its own crop for phones */}
            <img src="/port-dusk.webp" alt="" width={2560} height={1362} fetchPriority="high" />
          </picture>
          <i /><i /><i />
        </div>
        <div className="container">
          <h1>{headline.map((word, i) => <Fragment key={word}><span><span>{word}</span></span>{i < headline.length - 1 && ' '}</Fragment>)}</h1>
          <div className="dusk-foot">
            <p className="lead">Delivering uncompromised chemical solutions, <span className="whole">HAZ-category</span> warehousing, and complete supply chain integrity across the subcontinent.</p>
            <div className="acts">
              <Link href="/contact" className="btn btn--light">Partner With Us</Link>
              <Link href="/products" className="btn btn--secondary">View Portfolio</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="head">
            <h2>Strategic Portfolios.</h2>
            <div className="stack" style={{ gap: 'var(--space-md)' }}>
              <p className="lead">Specialized raw materials and chemical architectures engineered for high-performance industrial manufacturing across India.</p>
              <p><Link href="/products" className="link">View Complete Catalog</Link></p>
            </div>
          </div>
          <IndustryPicker industries={sectors} />
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="head">
            <h2>Principals by volume</h2>
            <p className="lead">Approximate monthly off-take in tonnes. Choose a slice to see the manufacturer and what it supplies.</p>
          </div>
          <OfftakePie shares={charted.map(({ name, shortName, logo, tonnes, supplies }) => ({ name, shortName, logo, tonnes, supplies }))} />
          <p className="muted also">We also distribute for {uncharted.map(p => p.shortName).join(' and ')}.</p>
        </div>
      </section>

      <section className="sec mark">
        <div className="container side">
          <b className="num-xl">5</b>
          <div>
            <h2>HAZ-category warehouses in Bhiwandi</h2>
            <p className="lead">With bulk storage tanks and repacking units.</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container pair">
          <div>
            <h2>Uncompromising Quality.</h2>
            <p>Sourcing strictly from ISO-certified global leaders to ensure complete molecular consistency across every batch we distribute. We maintain strict audit trails for all pharmaceutical intermediates.</p>
          </div>
          <div>
            <h2>Integrated Model.</h2>
            <p>A perfect amalgamation of superior quality products combined with a world-class distribution channel, designed to adapt to rapidly evolving global supply chain challenges.</p>
          </div>
        </div>
      </section>
    </>
  )
}
