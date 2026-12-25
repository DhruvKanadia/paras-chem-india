'use client';

import React, { useState } from 'react';
import mapData from '@/data/indiaMapData.json';

export interface HubNode {
  id: string;
  name: string;
  type: 'headquarters' | 'warehouse' | 'planned';
  coords: { x: number; y: number };
  latLon: string;
  location: string;
  details: string;
}

export const DISTRIBUTION_HUBS: HubNode[] = [
  {
    id: 'mumbai',
    name: 'Mumbai HQ',
    type: 'headquarters',
    coords: { x: 112, y: 432 },
    latLon: 'LAT 19.0760 / LON 72.8777',
    location: 'Mulund West, Maharashtra 400080',
    details: 'Corporate operations, centralized trading desk & procurement command',
  },
  {
    id: 'bhiwandi',
    name: 'Bhiwandi Hub',
    type: 'warehouse',
    coords: { x: 124, y: 418 },
    latLon: 'LAT 19.2813 / LON 73.0483',
    location: 'Bhiwandi Logistics Park, Maharashtra',
    details: 'Primary HAZ-compliant chemical storage (5 dedicated structural facilities)',
  },
  {
    id: 'vapi',
    name: 'Vapi',
    type: 'planned',
    coords: { x: 108, y: 402 },
    latLon: 'LAT 20.3893 / LON 72.9106',
    location: 'GIDC Industrial Corridor, South Gujarat',
    details: 'Strategic chlor-alkali & polymer corridor distribution node',
  },
  {
    id: 'blr',
    name: 'Bangalore (BLR)',
    type: 'planned',
    coords: { x: 186, y: 562 },
    latLon: 'LAT 12.9716 / LON 77.5946',
    location: 'Peenya Industrial Area, Karnataka',
    details: 'Southern India pharmaceutical & specialty solvent supply node',
  },
  {
    id: 'hyd',
    name: 'Hyderabad (HYD)',
    type: 'planned',
    coords: { x: 232, y: 466 },
    latLon: 'LAT 17.3850 / LON 78.4867',
    location: 'Genome Valley / Pashamylaram, Telangana',
    details: 'Active bulk drug API synthesis & pharma manufacturing supply link',
  },
  {
    id: 'ccu',
    name: 'Kolkata (CCU)',
    type: 'planned',
    coords: { x: 405, y: 345 },
    latLon: 'LAT 22.5726 / LON 88.3639',
    location: 'Dankuni Logistics Terminal, West Bengal',
    details: 'Eastern India industrial belt & Haldia port feeder hub',
  },
];

interface IndiaMapProps {
  selectedHubId?: string;
  onSelectHub?: (hub: HubNode) => void;
  className?: string;
}

export default function IndiaMap({ selectedHubId, onSelectHub, className = '' }: IndiaMapProps) {
  const [hoveredHub, setHoveredHub] = useState<HubNode | null>(null);

  const activeHub = hoveredHub || DISTRIBUTION_HUBS.find(h => h.id === selectedHubId);

  // Network connections radiating from Mumbai / Bhiwandi
  const connections = [
    { from: { x: 112, y: 432 }, to: { x: 124, y: 418 } }, // Mumbai to Bhiwandi
    { from: { x: 112, y: 432 }, to: { x: 108, y: 402 } }, // Mumbai to Vapi
    { from: { x: 112, y: 432 }, to: { x: 186, y: 562 } }, // Mumbai to Bangalore
    { from: { x: 112, y: 432 }, to: { x: 232, y: 466 } }, // Mumbai to Hyderabad
    { from: { x: 112, y: 432 }, to: { x: 405, y: 345 } }, // Mumbai to Kolkata
  ];

  return (
    <div className={className}>
      <svg viewBox="0 0 612 696" className="hubs" role="img" aria-label="Map of India: Mumbai headquarters, Bhiwandi warehouses, and planned hubs in Vapi, Bangalore, Hyderabad and Kolkata">
        <g>
          {mapData.locations.map((loc) => (
            <path key={loc.id} id={loc.id} d={loc.path} className={loc.id === 'mh' ? 'state state--home' : 'state'}>
              <title>{loc.name}</title>
            </path>
          ))}
        </g>

        <g>
          {connections.map((c, idx) => (
            <line key={idx} x1={c.from.x} y1={c.from.y} x2={c.to.x} y2={c.to.y} className="route" />
          ))}
        </g>

        <g>
          {DISTRIBUTION_HUBS.map((hub) => {
            const planned = hub.type === 'planned';
            const size = activeHub?.id === hub.id ? 14 : 10;
            // Vapi, Mumbai and Bhiwandi sit within a few pixels, so their labels fan out.
            const label = {
              mumbai: { x: hub.coords.x - 12, y: hub.coords.y + 12, anchor: 'end' },
              vapi: { x: hub.coords.x - 12, y: hub.coords.y, anchor: 'end' },
            }[hub.id] ?? { x: hub.coords.x + 12, y: hub.coords.y + 4, anchor: 'start' };

            return (
              <g
                key={hub.id}
                onClick={() => onSelectHub && onSelectHub(hub)}
                onMouseEnter={() => setHoveredHub(hub)}
                onMouseLeave={() => setHoveredHub(null)}
              >
                <title>{`${hub.name}: ${hub.details}`}</title>
                <rect x={hub.coords.x - size / 2} y={hub.coords.y - size / 2} width={size} height={size} className={planned ? 'plan' : 'now'} />
                <text x={label.x} y={label.y} textAnchor={label.anchor as 'start' | 'end'}>
                  {hub.name.replace(/\s*(\(.*\)|HQ|Hub)/, '')}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      <ul className="key">
        <li><span className="on" />Mumbai headquarters and Bhiwandi warehouses</li>
        <li><span />Planned</li>
      </ul>
    </div>
  );
}
