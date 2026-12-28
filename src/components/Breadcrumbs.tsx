import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { BreadcrumbItem, RouteState } from '../types/navigation';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (route: RouteState) => void;
  light?: boolean;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate, light = false }) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
          light ? 'text-slate-300' : 'text-slate-500'
        }`}
      >
        <li className="inline-flex items-center">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className={`inline-flex items-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27] rounded px-1 py-0.5 ${
              light ? 'hover:text-white' : 'hover:text-[#0B1F3A]'
            }`}
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Home</span>
          </button>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              <ChevronRight
                className={`w-3.5 h-3.5 ${light ? 'text-slate-500' : 'text-slate-400'}`}
                aria-hidden="true"
              />
              {item.route && !isLast ? (
                <button
                  type="button"
                  onClick={() => onNavigate(item.route!)}
                  className={`transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27] rounded px-1 py-0.5 ${
                    light ? 'hover:text-white' : 'hover:text-[#0B1F3A]'
                  }`}
                >
                  {item.label}
                </button>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={light ? 'text-[#D8B44A] font-semibold' : 'text-[#0B1F3A] font-semibold'}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
