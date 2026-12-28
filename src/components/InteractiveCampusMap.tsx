import React, { useState } from 'react';
import { Clock, Compass, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { CAMPUS_LANDMARKS, UNIVERSITY_INFO } from '../data/universityData';

export const InteractiveCampusMap: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(CAMPUS_LANDMARKS[0].id);
  const [zoom, setZoom] = useState<number>(1);

  const selected =
    CAMPUS_LANDMARKS.find((item) => item.id === selectedId) || CAMPUS_LANDMARKS[0];

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'North East University Bangladesh, Telihaor, Sheikhghat, Sylhet-3100'
  )}`;
  const osmUrl = `https://www.openstreetmap.org/?mlat=${UNIVERSITY_INFO.coordinates.lat}&mlon=${UNIVERSITY_INFO.coordinates.lng}#map=16/${UNIVERSITY_INFO.coordinates.lat}/${UNIVERSITY_INFO.coordinates.lng}`;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Interactive Vector Campus & Sylhet Location Explorer */}
        <div className="lg:col-span-7 relative bg-[#0B1F3A] text-white p-5 sm:p-6 flex flex-col justify-between min-h-[380px]">
          <div className="flex flex-wrap items-center justify-between gap-3 z-10">
            <div>
              <p className="text-xs font-medium text-[#D8B44A]">
                Interactive Campus Map · Telihaor, Sheikhghat
              </p>
              <h3 className="font-serif text-xl font-semibold text-white mt-0.5">
                Sylhet-3100 Campus Precinct
              </h3>
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 p-1 rounded-md">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
                aria-label="Zoom out campus map"
                className="px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/10 rounded transition-colors"
              >
                -
              </button>
              <span className="text-xs font-mono tabular-nums px-1.5 text-slate-200">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.35, Number((z + 0.15).toFixed(2))))}
                aria-label="Zoom in campus map"
                className="px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/10 rounded transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Interactive SVG Map Canvas */}
          <div className="relative my-5 rounded-lg border border-white/15 bg-[#08172C] overflow-hidden h-64 sm:h-72">
            <div
              className="w-full h-full transition-transform duration-200 origin-center relative"
              style={{ transform: `scale(${zoom})` }}
            >
              <svg
                viewBox="0 0 600 320"
                className="w-full h-full"
                role="img"
                aria-label="Interactive map of North East University Bangladesh campus zones in Telihaor, Sheikhghat, Sylhet"
              >
                {/* Architectural Grid */}
                <defs>
                  <pattern
                    id="campusGrid"
                    width="30"
                    height="30"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 30 0 L 0 0 0 30"
                      fill="none"
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="600" height="320" fill="url(#campusGrid)" />

                {/* Surma River / Sheikhghat Approach Context */}
                <path
                  d="M0 285 Q 180 260 360 280 T 600 265 L 600 320 L 0 320 Z"
                  fill="rgba(28, 64, 115, 0.35)"
                />
                <text
                  x="22"
                  y="305"
                  fill="rgba(216, 180, 74, 0.7)"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  Sheikhghat — Surma Riverfront Corridor
                </text>

                {/* Telihaor Main Road */}
                <path
                  d="M 35 235 L 565 235"
                  stroke="rgba(216,180,74,0.35)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <text
                  x="42"
                  y="254"
                  fill="rgba(226,232,240,0.65)"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  Telihaor Main Approach Road · Sylhet-3100
                </text>

                {/* Campus Courtyard & Academic Footprint */}
                <rect
                  x="95"
                  y="42"
                  width="420"
                  height="168"
                  rx="14"
                  fill="rgba(255,255,255,0.04)"
                  stroke="rgba(216,180,74,0.28)"
                  strokeDasharray="5 4"
                />
                <text
                  x="110"
                  y="62"
                  fill="rgba(255,255,255,0.55)"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  NEUB ACADEMIC PRECINCT
                </text>

                {/* Connecting Walkways */}
                <line
                  x1="145"
                  y1="185"
                  x2="310"
                  y2="105"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="2"
                />
                <line
                  x1="310"
                  y1="105"
                  x2="445"
                  y2="140"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="2"
                />
                <line
                  x1="145"
                  y1="185"
                  x2="290"
                  y2="210"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="2"
                />
              </svg>

              {/* Interactive Landmark Pins */}
              {CAMPUS_LANDMARKS.map((landmark, index) => {
                const active = landmark.id === selected.id;
                return (
                  <button
                    key={landmark.id}
                    type="button"
                    onClick={() => setSelectedId(landmark.id)}
                    style={{ left: `${landmark.x}%`, top: `${landmark.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-white ${
                      active
                        ? 'bg-[#C59B27] text-[#061326] shadow-lg scale-105 z-20'
                        : 'bg-[#132E54]/95 text-white border border-white/25 hover:border-[#D8B44A] z-10'
                    }`}
                  >
                    <span className="font-mono tabular-nums text-[11px]">0{index + 1}</span>
                    <span className="hidden sm:inline whitespace-nowrap">
                      {landmark.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300 z-10">
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <Compass className="w-3.5 h-3.5 text-[#D8B44A]" aria-hidden="true" />
              <span>
                {UNIVERSITY_INFO.coordinates.lat}° N, {UNIVERSITY_INFO.coordinates.lng}° E
              </span>
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white hover:text-[#D8B44A] font-medium transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={osmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
              >
                <span>OpenStreetMap</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Landmark Selector & Active Zone Details */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-slate-50/70">
          <div>
            <p className="text-xs font-semibold text-[#856108]">Campus Directory & Landmarks</p>
            <div className="mt-3 space-y-1.5">
              {CAMPUS_LANDMARKS.map((landmark, index) => {
                const active = landmark.id === selected.id;
                return (
                  <button
                    key={landmark.id}
                    type="button"
                    onClick={() => setSelectedId(landmark.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-white border-[#0B1F3A] text-[#0B1F3A]'
                        : 'bg-transparent border-slate-200/80 text-slate-600 hover:bg-white hover:text-[#0B1F3A]'
                    }`}
                  >
                    <span className="text-xs font-semibold flex items-center gap-2.5">
                      <span className="font-mono tabular-nums text-[#856108]">0{index + 1}</span>
                      <span>{landmark.name}</span>
                    </span>
                    <MapPin
                      className={`w-3.5 h-3.5 shrink-0 ${
                        active ? 'text-[#856108]' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200">
            <p className="text-xs text-slate-500">{selected.zone}</p>
            <h4 className="font-serif text-lg font-semibold text-[#0B1F3A] mt-0.5">
              {selected.name}
            </h4>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{selected.summary}</p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
              <Clock className="w-3.5 h-3.5 text-[#856108]" aria-hidden="true" />
              <span>{selected.hours}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
