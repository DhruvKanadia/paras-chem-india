import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Services',
}

export default function ServicesPage() {
  return (
    <>
      <section className="poster poster--short">
        <div className="container">
          <div className="say">
            <h1><span className="keep">End-to-end</span> distribution</h1>
            <p className="lead">From global procurement and strict quality assurance to pan-India logistics.</p>
          </div>
          <div className="fld">
            <div><b className="num-xl">100%</b></div>
            <p>Pan-India logistics coverage</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container side">
          <b className="num-xl">5</b>
          <div>
            <h2>Logistics and warehousing</h2>
            <p className="lead">Five dedicated HAZ-category warehouses in Bhiwandi.</p>
            <p>
              Our infrastructure is built for scale and safety. With a dedicated hazardous materials fleet and specialized storage facilities, we ensure your materials arrive securely and on time.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec--tint">
        <div className="container pair">
          <div>
            <h2>Import and export</h2>
            <p>We handle complex cross-border compliance, DGFT licensing, and port-to-door logistics without friction.</p>
          </div>
          <div>
            <h2>Quality assurance</h2>
            <p>Every batch is rigorously tested. Our state-of-the-art QA labs ensure zero compromises on purity, consistency, and international standards.</p>
          </div>
        </div>
      </section>

      <section className="sec mark">
        <div className="container side">
          <h2>Custom formulations</h2>
          <div>
            <p className="lead" style={{ marginTop: 0 }}>
              Partner with our technical experts to develop bespoke solutions engineered specifically for your manufacturing processes.
            </p>
            <div className="acts"><Link href="/contact" className="btn btn--primary">Consult with our experts</Link></div>
          </div>
        </div>
      </section>
    </>
  )
}
