import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { NEWS_ITEMS } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { MediaFrame } from '../components/MediaFrame';
import { PageHeader } from '../components/PageHeader';

interface NewsPageProps {
  onNavigate: (route: RouteState) => void;
}

const CATEGORIES = ['All', 'Governance', 'Engineering & Tech', 'Student Life', 'Campus'] as const;

export const NewsPage: React.FC<NewsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered =
    selectedCategory === 'All'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <PageHeader
        kicker="University Dispatch"
        title="News & Campus Events"
        subtitle="Institutional features, departmental technology highlights, and student society activities at North East University Bangladesh."
        breadcrumbs={[{ label: 'News & Events' }]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-200">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-slate-100 text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => onNavigate({ page: 'news-detail', slug: article.id })}
              className="text-left bg-white border border-slate-200 hover:border-[#0B1F3A] rounded-xl overflow-hidden transition-colors flex flex-col group"
            >
              <MediaFrame
                src={article.image}
                alt={article.title}
                className="h-56 w-full"
                imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-slate-500">
                    <span className="text-[#856108] font-medium">{article.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{article.dateLabel}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A] mt-2 group-hover:underline">
                    {article.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{article.excerpt}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A]">
                  <span>Read Full Story</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
