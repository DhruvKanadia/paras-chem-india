'use client';

import { useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export interface PieShare {
  name: string;
  shortName: string;
  logo: string;
  tonnes: number;
  supplies: string;
}

const RADIUS = 200;
const at = (turn: number, r: number) =>
  `${(Math.sin(turn * 2 * Math.PI) * r).toFixed(2)} ${(-Math.cos(turn * 2 * Math.PI) * r).toFixed(2)}`;

/** Share of monthly off-take per principal; pointing at a slice or a name shows its details. */
export default function OfftakePie({ shares }: { shares: PieShare[] }) {
  const [current, setCurrent] = useState(0);
  const total = shares.reduce((sum, s) => sum + s.tonnes, 0);
  const active = shares[current];
  let turned = 0;
  const slices = shares.map((share) => {
    const from = turned;
    turned += share.tonnes / total;
    const middle = (from + turned) / 2;
    const [x, y] = at(middle, RADIUS * 0.74).split(' ');
    const [outX, outY] = at(middle, 12).split(' ');
    return {
      x, y,
      out: `translate(${outX}px, ${outY}px)`,
      d: `M0 0L${at(from, RADIUS)}A${RADIUS} ${RADIUS} 0 ${turned - from > 0.5 ? 1 : 0} 1 ${at(turned, RADIUS)}Z`,
    };
  });
  const tint = (i: number) => ({ '--tint': `${Math.round((i / (shares.length - 1)) * 62)}%` }) as CSSProperties;

  return (
    <div className="pie">
      <svg viewBox="-216 -216 432 432" role="img" aria-label="Pie chart of monthly off-take by principal. The same figures are in the list that follows.">
        {slices.map((slice, i) => (
          <g
            key={shares[i].name}
            className={i === current ? 'slice now' : 'slice'}
            style={{ ...tint(i), transform: i === current ? slice.out : undefined }}
            onPointerEnter={() => setCurrent(i)}
          >
            <path d={slice.d} />
            <text x={slice.x} y={slice.y} className={i < 3 ? undefined : 'dark'}>{shares[i].tonnes}</text>
          </g>
        ))}
      </svg>
      <div>
        <div className="pie-info">
          <span className="logo"><Image src={active.logo} alt="" width={240} height={120} /></span>
          <h3>{active.name}</h3>
          <p><b>{active.tonnes} tonnes a month</b>, {Math.round((active.tonnes / total) * 100)}% of the total</p>
          <p className="muted">{active.supplies}</p>
        </div>
        <ul>
          {shares.map((share, i) => (
            <li key={share.name}>
              <Link
                href="/principals"
                className={i === current ? 'now' : undefined}
                style={tint(i)}
                onPointerEnter={(e) => { if (e.pointerType === 'mouse') setCurrent(i); }}
                onFocus={() => setCurrent(i)}
              >
                <i />
                <span>{share.shortName}</span>
                <b>{share.tonnes}</b>
                <span className="sr-only">tonnes a month. {share.supplies}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
