import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { NAVIGATION_ITEMS, UNIVERSITY_INFO } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  currentRoute: RouteState;
  onNavigate: (route: RouteState) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenSearch,
}) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('academics');
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleRouteClick = (route: RouteState) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route);
  };

  const isActive = (id: string) => {
    if (id === 'home' && currentRoute.page === 'home') return true;
    if (id === 'about' && currentRoute.page === 'about') return true;
    if (
      id === 'academics' &&
      (currentRoute.page === 'academics' ||
        currentRoute.page === 'department-detail' ||
        currentRoute.page === 'program-detail')
    )
      return true;
    if (id === 'admission' && currentRoute.page === 'admission') return true;
    if (id === 'research' && currentRoute.page === 'research') return true;
    if (id === 'campus-life' && currentRoute.page === 'campus-life') return true;
    if (id === 'news' && (currentRoute.page === 'news' || currentRoute.page === 'news-detail'))
      return true;
    if (
      id === 'notices' &&
      (currentRoute.page === 'notices' || currentRoute.page === 'notice-detail')
    )
      return true;
    if (id === 'contact' && currentRoute.page === 'contact') return true;
    return false;
  };

  return (
    <>
      {/* Top Institutional Information Bar (scrolls naturally, keeps sticky bar compact) */}
      <div className="hidden lg:block bg-[#061326] text-slate-200 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-6 h-9 flex items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#D8B44A]" aria-hidden="true" />
              <span>{UNIVERSITY_INFO.address}</span>
            </span>
            <a
              href={`tel:${UNIVERSITY_INFO.landline.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#D8B44A]" aria-hidden="true" />
              <span>{UNIVERSITY_INFO.landline}</span>
            </a>
            <a
              href={`mailto:${UNIVERSITY_INFO.emailPrimary}`}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#D8B44A]" aria-hidden="true" />
              <span>{UNIVERSITY_INFO.emailPrimary}</span>
            </a>
          </div>
          <div className="flex items-center gap-5 text-slate-300">
            <a
              href={UNIVERSITY_INFO.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#D8B44A] transition-colors"
            >
              <span>neub.edu.bd</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <span aria-hidden="true" className="text-slate-600">
              /
            </span>
            <a
              href={UNIVERSITY_INFO.csePortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#D8B44A] transition-colors"
            >
              <span>neubcse.org</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header
        ref={navRef}
        className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleRouteClick({ page: 'home' })}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27] rounded"
          >
            <BrandMark className="w-9 h-9 shrink-0" />
            <span className="font-serif text-base sm:text-lg font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap">
              <span className="hidden 2xl:inline">North East University Bangladesh</span>
              <span className="2xl:hidden">NEUB Sylhet</span>
            </span>
          </button>

          {/* Zone 2: Desktop Single-Line Dropdown Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1 2xl:gap-2"
          >
            {NAVIGATION_ITEMS.map((item) => {
              const active = isActive(item.id);
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.id;

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.id)}
                  onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-current={active ? 'page' : undefined}
                    aria-expanded={hasChildren ? isOpen : undefined}
                    aria-haspopup={hasChildren ? 'true' : undefined}
                    onClick={() => {
                      if (hasChildren) {
                        setOpenDropdown(isOpen ? null : item.id);
                      } else {
                        handleRouteClick(item.route);
                      }
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27] ${
                      active
                        ? 'text-[#0B1F3A] font-semibold bg-slate-100/80'
                        : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#856108]' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {hasChildren && isOpen && (
                    <div className="absolute left-0 top-full pt-1.5 w-80 z-50">
                      <div className="bg-white border border-slate-200 rounded-lg shadow-xl p-2">
                        <div className="px-3 py-2 border-b border-slate-100 mb-1 flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#0B1F3A]">
                            {item.label}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRouteClick(item.route)}
                            className="text-xs font-medium text-[#856108] hover:underline"
                          >
                            View Section
                          </button>
                        </div>
                        <div className="space-y-0.5">
                          {item.children!.map((child) =>
                            child.externalUrl ? (
                              <a
                                key={child.label}
                                href={child.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start justify-between gap-2 px-3 py-2 rounded-md hover:bg-[#0B1F3A] hover:text-white group transition-colors"
                              >
                                <div>
                                  <div className="text-xs font-semibold text-[#0B1F3A] group-hover:text-white">
                                    {child.label}
                                  </div>
                                  {child.description && (
                                    <p className="text-[11px] text-slate-500 group-hover:text-slate-200 mt-0.5 leading-snug">
                                      {child.description}
                                    </p>
                                  )}
                                </div>
                                <ExternalLink
                                  className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#856108] group-hover:text-[#D8B44A]"
                                  aria-hidden="true"
                                />
                              </a>
                            ) : (
                              <button
                                key={child.label}
                                type="button"
                                onClick={() => child.route && handleRouteClick(child.route)}
                                className="w-full text-left px-3 py-2 rounded-md hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-[#C59B27]"
                              >
                                <div className="text-xs font-semibold text-[#0B1F3A]">
                                  {child.label}
                                </div>
                                {child.description && (
                                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                                    {child.description}
                                  </p>
                                )}
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Search & Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search NEUB programs, notices, and departments"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C59B27]"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <a
              href={UNIVERSITY_INFO.admissionPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E54] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
            >
              <span>Apply Now</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#D8B44A]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#0B1F3A] hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#C59B27]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto">
            <div className="px-4 py-4 space-y-1">
              {NAVIGATION_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const expanded = mobileExpanded === item.id;
                return (
                  <div key={item.id} className="border-b border-slate-100 last:border-b-0 pb-1">
                    {hasChildren ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setMobileExpanded(expanded ? null : item.id)}
                          aria-expanded={expanded}
                          className="w-full flex items-center justify-between py-2.5 px-2 text-sm font-semibold text-[#0B1F3A] rounded-md hover:bg-slate-50"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              expanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {expanded && (
                          <div className="pl-4 pr-2 pb-2 space-y-1">
                            {item.children!.map((child) =>
                              child.externalUrl ? (
                                <a
                                  key={child.label}
                                  href={child.externalUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between py-2 px-2.5 text-sm font-medium text-[#856108] rounded-md hover:bg-slate-50"
                                >
                                  <span>{child.label}</span>
                                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                              ) : (
                                <button
                                  key={child.label}
                                  type="button"
                                  onClick={() => child.route && handleRouteClick(child.route)}
                                  className="w-full text-left py-2 px-2.5 text-sm text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-50 rounded-md"
                                >
                                  {child.label}
                                </button>
                              )
                            )}
                          </div>
                        )}
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleRouteClick(item.route)}
                        className={`w-full text-left py-2.5 px-2 text-sm font-semibold rounded-md ${
                          isActive(item.id)
                            ? 'text-[#0B1F3A] bg-slate-100'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {item.label}
                      </button>
                    )}
                  </div>
                );
              })}

              <div className="pt-3 space-y-2.5">
                <a
                  href={UNIVERSITY_INFO.admissionPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#132E54]"
                >
                  <span>Apply Online (Official Portal)</span>
                  <ExternalLink className="w-4 h-4 text-[#D8B44A]" aria-hidden="true" />
                </a>
                <div className="text-xs text-slate-500 px-1 space-y-1">
                  <p>{UNIVERSITY_INFO.address}</p>
                  <p className="tabular-nums">
                    Tel: {UNIVERSITY_INFO.landline} · {UNIVERSITY_INFO.emailPrimary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
