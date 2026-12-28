import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, FileText, GraduationCap, Search, X } from 'lucide-react';
import {
  DEPARTMENTS,
  DOWNLOADABLE_RESOURCES,
  FACULTIES,
  NEWS_ITEMS,
  NOTICES,
  PROGRAMS,
} from '../data/universityData';
import { RouteState } from '../types/navigation';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: RouteState) => void;
}

interface SearchEntry {
  id: string;
  title: string;
  category: string;
  snippet: string;
  route?: RouteState;
  downloadHref?: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const focusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      focusTimerRef.current = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
    } else {
      setQuery('');
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
        focusTimerRef.current = null;
      }
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
        previousFocusRef.current = null;
      }
    }

    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
        focusTimerRef.current = null;
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const getFocusableElements = (): HTMLElement[] => {
      if (!dialogRef.current) return [];
      return Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        const focusables = getFocusableElements();
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !dialogRef.current?.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current?.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const index = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];

    PROGRAMS.forEach((p) =>
      entries.push({
        id: `prog-${p.slug}`,
        title: p.title,
        category: `${p.level} Program`,
        snippet: `${p.departmentName} · ${p.facultyName}`,
        route: { page: 'program-detail', slug: p.slug },
      })
    );

    DEPARTMENTS.forEach((d) =>
      entries.push({
        id: `dept-${d.slug}`,
        title: d.name,
        category: 'Academic Department',
        snippet: d.facultyName,
        route: { page: 'department-detail', slug: d.slug },
      })
    );

    FACULTIES.forEach((f) =>
      entries.push({
        id: `fac-${f.id}`,
        title: f.name,
        category: 'Faculty / School',
        snippet: f.description,
        route: { page: 'academics', subSection: 'faculties' },
      })
    );

    NOTICES.forEach((n) =>
      entries.push({
        id: `notice-${n.id}`,
        title: n.title,
        category:
          n.contentStatus === 'sample-template'
            ? `Sample Notice Template · ${n.category}`
            : `Reference Notice · ${n.category}`,
        snippet: n.summary,
        route: { page: 'notice-detail', slug: n.id },
      })
    );

    NEWS_ITEMS.forEach((news) =>
      entries.push({
        id: `news-${news.id}`,
        title: news.title,
        category:
          news.contentStatus === 'sample-template'
            ? `Sample News Template · ${news.category}`
            : `Institutional Profile · ${news.category}`,
        snippet: news.excerpt,
        route: { page: 'news-detail', slug: news.id },
      })
    );

    DOWNLOADABLE_RESOURCES.forEach((res) =>
      entries.push({
        id: `res-${res.id}`,
        title: res.title,
        category: `Resource · ${res.format}`,
        snippet: res.description,
        downloadHref: res.href,
      })
    );

    return entries;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return index.slice(0, 7);
    }
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.snippet.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [index, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#061326]/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="neub-search-heading"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-2xl bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="neub-search-heading" className="sr-only">
          Search North East University Bangladesh programs, departments, notices, and resources
        </h2>
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search NEUB programs, departments, notices, and resources"
            placeholder="Search programs (BBA, CSE, LL.B., MPH), notices, departments, or resources..."
            className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="p-1.5 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#C59B27]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100">
          {results.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <GraduationCap className="w-8 h-8 text-slate-300 mx-auto mb-2" aria-hidden="true" />
              <p className="text-sm font-medium text-slate-700">
                No matching academic programs, notices, or pages found.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Try searching for CSE, BBA, Law, English, MPH, Scholarships, or Library.
              </p>
            </div>
          ) : (
            results.map((item) =>
              item.downloadHref ? (
                <a
                  key={item.id}
                  href={item.downloadHref}
                  download
                  onClick={onClose}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C59B27]"
                >
                  <div>
                    <div className="text-xs text-[#856108] font-medium">{item.category}</div>
                    <div className="text-sm font-semibold text-[#0B1F3A] mt-0.5">{item.title}</div>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.snippet}</p>
                  </div>
                  <FileText className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.route) {
                      onNavigate(item.route);
                      onClose();
                    }
                  }}
                  className="w-full text-left flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C59B27]"
                >
                  <div>
                    <div className="text-xs text-[#856108] font-medium">{item.category}</div>
                    <div className="text-sm font-semibold text-[#0B1F3A] mt-0.5">{item.title}</div>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.snippet}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </button>
              )
            )
          )}
        </div>

        <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {results.length} matching items</span>
          <span>Tab to navigate · Esc to close</span>
        </div>
      </div>
    </div>
  );
};
