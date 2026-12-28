import React from 'react';
import { BreadcrumbItem, RouteState } from '../types/navigation';
import { Breadcrumbs } from './Breadcrumbs';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  kicker?: string;
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (route: RouteState) => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  kicker,
  breadcrumbs,
  onNavigate,
}) => {
  return (
    <section className="bg-[#0B1F3A] text-white border-b border-[#C59B27]/30">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} light />
        {kicker && (
          <p className="text-xs font-semibold text-[#D8B44A] tracking-wide mb-2">{kicker}</p>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white text-balance max-w-4xl leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};
