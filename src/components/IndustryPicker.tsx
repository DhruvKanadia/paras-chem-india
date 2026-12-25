'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export interface PickerIndustry {
  title: string;
  slug: string;
  image: string;
  tagline: string;
  count: number;
}

/** Point at a name to see its photograph; without a mouse, a grid with every photograph showing. */
export default function IndustryPicker({ industries }: { industries: PickerIndustry[] }) {
  const [current, setCurrent] = useState(0);

  return (
    <ul className="picker">
      {industries.map((industry, i) => (
        <li key={industry.slug} className={i === current ? 'now' : undefined}>
          <Link
            href={`/products?category=${industry.slug}`}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setCurrent(i); }}
            onFocus={() => setCurrent(i)}
          >
            <span className="shot photo">
              <Image src={industry.image} alt="" width={1018} height={500} unoptimized />
            </span>
            <h3>{industry.title}</h3>
            <span className="about">
              <span>{industry.tagline}</span>
              <span className="more">See {industry.count} products</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
