import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { NEWS_ITEMS, UNIVERSITY_INFO } from '../data/universityData';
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

  const verifiedProfiles = filtered.filter((n) => n.contentStatus === 'verified-reference');
  const sampleTemplates = filtered.filter((n) => n.contentStatus === 'sample-template');

  return (
    <div>
      <PageHeader
        kicker="University Profiles & Dispatch"
        title="Institutional Profiles & Sample News Templates"
        subtitle="Verified overview profiles of North East University Bangladesh alongside clearly marked editable news templates."
        breadcrumbs={[{ label: 'News & Events' }]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <div className="p-5 rounded-xl border border-slate-200 bg-[#F8F9FB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong>Editorial Transparency:</strong> Verified institutional profiles below summarize
            documented facts about NEUB. Any editable placeholder news template is isolated in its
            own section and is never presented as a live campus event report.
          </p>
          <a
            href={UNIVERSITY_INFO.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E54] rounded-md whitespace-nowrap shrink-0"
          >
            <span>Live News (neub.edu.bd)</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#D8B44A]" aria-hidden="true" />
          </a>
        </div>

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

        {verifiedProfiles.length > 0 && (
          <section aria-labelledby="verified-news-heading" className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#856108]">Verified Overview</p>
              <h2
                id="verified-news-heading"
                className="font-serif text-2xl font-semibold text-[#0B1F3A] mt-0.5"
              >
                Institutional & Departmental Profiles
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {verifiedProfiles.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => onNavigate({ page: 'news-detail', slug: article.id })}
                  className="text-left bg-white border border-slate-200 hover:border-[#0B1F3A] rounded-xl overflow-hidden transition-colors flex flex-col group"
                >
                  <MediaFrame
                    src={article.image}
                    alt={article.title}
                    className="h-52 w-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-500">
                        <span className="text-[#856108] font-medium">{article.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{article.dateLabel}</span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-2 group-hover:underline">
                        {article.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A]">
                      <span>Read Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {sampleTemplates.length > 0 && (
          <section
            aria-labelledby="sample-news-heading"
            className="space-y-6 pt-8 border-t border-slate-200"
          >
            <div>
              <p className="text-xs font-semibold text-slate-500">
                Editable Placeholder Content — Not a Genuine News Report
              </p>
              <h2
                id="sample-news-heading"
                className="font-serif text-2xl font-semibold text-slate-700 mt-0.5"
              >
                Sample Event Recap Template (Demo Only)
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sampleTemplates.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => onNavigate({ page: 'news-detail', slug: article.id })}
                  className="text-left bg-slate-50/80 border border-dashed border-slate-300 hover:border-[#0B1F3A] rounded-xl overflow-hidden transition-colors flex flex-col group"
                >
                  <MediaFrame src={article.image} alt={article.title} className="h-48 w-full" />
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-500">
                        <span className="font-medium text-slate-700">{article.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{article.dateLabel}</span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-slate-800 mt-2 group-hover:underline">
                        {article.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-200 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                      <span>Inspect Template</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {filtered.length === 0 && (
          <div className="py-12 text-center border border-slate-200 rounded-xl bg-slate-50">
            <p className="text-sm font-semibold text-[#0B1F3A]">
              No items found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
