import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { NOTICES } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';

interface NoticesPageProps {
  onNavigate: (route: RouteState) => void;
}

const NOTICE_CATEGORIES = [
  'All',
  'Admission',
  'Academic',
  'Examination',
  'Administrative',
  'Events',
] as const;

export const NoticesPage: React.FC<NoticesPageProps> = ({ onNavigate }) => {
  const [category, setCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = useMemo(() => {
    return NOTICES.filter((n) => {
      const matchCat = category === 'All' || n.category === category;
      const q = searchTerm.trim().toLowerCase();
      const matchQuery =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.referenceCode.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, searchTerm]);

  return (
    <div>
      <PageHeader
        kicker="Notices Archive"
        title="University Notices & Circulars"
        subtitle="Structured institutional notices covering admission procedures, library access, examinations, and academic calendar guidelines."
        breadcrumbs={[{ label: 'Notices' }]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-1.5">
            {NOTICE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  category === cat
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-slate-100 text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter notices by keyword or ref code..."
              aria-label="Filter notices"
              className="w-full pl-9 pr-3.5 py-2 text-sm rounded-md border border-slate-300 bg-white focus:outline-none focus:border-[#0B1F3A]"
            />
          </div>
        </div>

        {/* Notice List */}
        {filtered.length === 0 ? (
          <div className="py-12 text-center border border-slate-200 rounded-xl bg-slate-50">
            <p className="text-sm font-semibold text-[#0B1F3A]">
              No notices matched your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setSearchTerm('');
              }}
              className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-md"
            >
              Reset Archive Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
            {filtered.map((notice) => (
              <button
                key={notice.id}
                type="button"
                onClick={() => onNavigate({ page: 'notice-detail', slug: notice.id })}
                className="w-full text-left p-6 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="space-y-1.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums font-semibold text-[#856108]">
                      {notice.referenceCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700">{notice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{notice.dateLabel}</span>
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-[#0B1F3A] group-hover:underline">
                    {notice.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{notice.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] shrink-0">
                  <span>View Notice</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
