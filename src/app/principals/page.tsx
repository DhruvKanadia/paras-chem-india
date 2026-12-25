import { Metadata } from 'next'
import Image from 'next/image'
import { principals } from '@/data/principals'

export const metadata: Metadata = {
  title: 'Principals & Partners',
}

const rows = [principals.slice(0, 5), principals.slice(5)]

export default function PrincipalsPage() {
  return (
    <section className="partners container">
      <h1>Strategic Alliances Built on Trust.</h1>
      <p className="lead">Connecting premier domestic and global chemical manufacturers with over 500+ industrial plants across India.</p>
      <div className="lines">
        {rows.map((row) => (
          <ul key={row[0].name}>
            {row.map(({ name, logo }) => (
              <li key={name}><Image src={logo} alt={name} width={480} height={280} priority unoptimized /></li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
