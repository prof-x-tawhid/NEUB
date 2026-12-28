import React from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { UNIVERSITY_INFO } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (route: RouteState) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#061326] text-slate-300 border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Institutional Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <BrandMark className="w-11 h-11 shrink-0" light />
              <div>
                <h2 className="font-serif text-lg font-bold text-white leading-tight">
                  North East University Bangladesh
                </h2>
                <p className="text-xs text-[#D8B44A] mt-0.5">
                  {UNIVERSITY_INFO.motto} · Est. {UNIVERSITY_INFO.established}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Established in 2012 in Sylhet, North East University Bangladesh advances accessible,
              career-oriented higher education across Business, Engineering, Humanities, Law, and
              Public Health.
            </p>
            <div className="pt-2 space-y-2 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D8B44A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{UNIVERSITY_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="w-4 h-4 text-[#D8B44A] shrink-0" aria-hidden="true" />
                <span>
                  {UNIVERSITY_INFO.landline} · Mobile: {UNIVERSITY_INFO.mobile}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D8B44A] shrink-0" aria-hidden="true" />
                <span>
                  {UNIVERSITY_INFO.emailPrimary} · {UNIVERSITY_INFO.emailSecondary}
                </span>
              </p>
            </div>
          </div>

          {/* About & Governance */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-white mb-4">
              University
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Overview', route: { page: 'about', subSection: 'overview' } as RouteState },
                {
                  label: 'Vision & Mission',
                  route: { page: 'about', subSection: 'vision-mission' } as RouteState,
                },
                {
                  label: 'Vice-Chancellor',
                  route: { page: 'about', subSection: 'vice-chancellor' } as RouteState,
                },
                {
                  label: 'Governing Bodies',
                  route: { page: 'about', subSection: 'governing-bodies' } as RouteState,
                },
                {
                  label: 'Campus & Facilities',
                  route: { page: 'about', subSection: 'campus-facilities' } as RouteState,
                },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="text-slate-300 hover:text-[#D8B44A] transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Academics & Research
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                {
                  label: 'Faculties & Schools',
                  route: { page: 'academics', subSection: 'faculties' } as RouteState,
                },
                {
                  label: 'Academic Departments',
                  route: { page: 'academics', subSection: 'departments' } as RouteState,
                },
                {
                  label: 'Undergraduate Programs',
                  route: { page: 'academics', subSection: 'undergraduate' } as RouteState,
                },
                {
                  label: 'Postgraduate Programs',
                  route: { page: 'academics', subSection: 'postgraduate' } as RouteState,
                },
                {
                  label: 'Academic Calendar & Syllabus',
                  route: { page: 'academics', subSection: 'calendar' } as RouteState,
                },
                { label: 'Research & Resources', route: { page: 'research' } as RouteState },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="text-slate-300 hover:text-[#D8B44A] transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions & Portals */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Admissions & Portals
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={UNIVERSITY_INFO.admissionPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#D8B44A] hover:text-white transition-colors"
                >
                  <span>Online Admission Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'admission', subSection: 'requirements' })}
                  className="text-slate-300 hover:text-[#D8B44A] transition-colors"
                >
                  Admission Requirements
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'admission', subSection: 'scholarships' })}
                  className="text-slate-300 hover:text-[#D8B44A] transition-colors"
                >
                  Scholarships & Tuition Waivers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'notices' })}
                  className="text-slate-300 hover:text-[#D8B44A] transition-colors"
                >
                  Notices Archive
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'news' })}
                  className="text-slate-300 hover:text-[#D8B44A] transition-colors"
                >
                  News & Events
                </button>
              </li>
              <li>
                <a
                  href={UNIVERSITY_INFO.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <span>Official Site (neub.edu.bd)</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={UNIVERSITY_INFO.csePortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <span>CSE Department (neubcse.org)</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} North East University Bangladesh (NEUB), Telihaor, Sheikhghat, Sylhet-3100.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="hover:text-white transition-colors"
            >
              Contact Directory
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'campus-life' })}
              className="hover:text-white transition-colors"
            >
              Campus Life
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
