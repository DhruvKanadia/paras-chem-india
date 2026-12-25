import type { CSSProperties } from 'react'
import { Metadata } from 'next'
import IndiaMap from '@/components/IndiaMap'
import { growthYears, productCount, revenueByYear } from '@/data/company'

export const metadata: Metadata = {
  title: 'About Us',
}

const highestRevenue = Math.max(...revenueByYear.map(y => y.revenue))

export default function AboutPage() {
  return (
    <>
      <section className="poster poster--short">
        <div className="container">
          <div className="say">
            <h1>Distributing chemicals since 1999</h1>
            <p className="lead">Moving premium chemicals across the subcontinent with precision, scale, and uncompromising quality.</p>
          </div>
          <div className="fld">
            <div><b className="num-xl">27+</b></div>
            <p>Years in chemical distribution</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container pair">
          <div>
            <h2>Mission</h2>
            <p>Giving Indian manufacturing compliant access to premium chemicals through transparent partnerships and a data-driven distribution network.</p>
          </div>
          <div>
            <h2>Vision</h2>
            <p>Establishing benchmarks for operational excellence, transparency, and quality assurance in chemical distribution across the subcontinent.</p>
          </div>
        </div>
      </section>

      <section className="sec field">
        <div className="container">
          <div className="head">
            <h2>Revenue, FY 23 to FY 26</h2>
            <p className="lead">Figures in INR crores</p>
          </div>
          <ol className="bars">
            {revenueByYear.map(({ year, revenue }) => (
              <li key={year}>
                <b>₹{revenue} Cr</b>
                <i style={{ '--share': revenue / highestRevenue } as CSSProperties} />
                <span>FY {String(year).slice(-2)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <dl className="stats">
            <div><dt>{growthYears}-year growth</dt><dd>2.55×</dd></div>
            <div><dt>Growth in FY 26</dt><dd>+67.2%</dd></div>
            <div><dt>Chemical products</dt><dd>{productCount}</dd></div>
            <div><dt>Principal partners</dt><dd>9</dd></div>
          </dl>
        </div>
      </section>

      <section className="sec sec--tight">
        <div className="container">
          <div className="head">
            <h2>Where we work from</h2>
            <p className="lead">Warehousing and routing that connect India&apos;s key industrial manufacturing corridors.</p>
          </div>
          <div className="cols">
            <IndiaMap />
            <div className="stack" style={{ gap: 'var(--space-xl)' }}>
              <div>
                <h3>Mumbai headquarters</h3>
                <p>Mulund West, Maharashtra 400080</p>
                <p className="muted">Corporate headquarters, centralized trading desk, finance and key account logistics coordination.</p>
              </div>
              <div>
                <h3>Bhiwandi hub</h3>
                <p>HAZ-Category Chemical Facility, our primary warehouse</p>
                <p className="muted">40,000+ sq.ft. certified chemical warehousing, bulk storage tanks, repacking units, and batch testing lab.</p>
              </div>
              <div>
                <h3>Planned expansion</h3>
                <p>Vapi, Bangalore, Hyderabad, Kolkata</p>
                <p className="muted">Active expansion into dedicated regional inventory hubs covering western, southern, and eastern industrial belts.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
