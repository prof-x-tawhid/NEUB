import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { NEWS_ITEMS } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { MediaFrame } from '../components/MediaFrame';
import { PageHeader } from '../components/PageHeader';

interface NewsDetailPageProps {
  slug: string;
  onNavigate: (route: RouteState) => void;
}

export const NewsDetailPage: React.FC<NewsDetailPageProps> = ({ slug, onNavigate }) => {
  const article = NEWS_ITEMS.find((n) => n.id === slug) || NEWS_ITEMS[0];

  return (
    <div>
      <PageHeader
        kicker={`${article.category} · ${article.dateLabel} · ${article.readTime}`}
        title={article.title}
        breadcrumbs={[
          { label: 'News & Events', route: { page: 'news' } },
          { label: article.category },
        ]}
        onNavigate={onNavigate}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <MediaFrame
          src={article.image}
          alt={article.title}
          className="rounded-xl border border-slate-200 h-72 sm:h-[420px]"
        />

        <div className="space-y-5 text-slate-700 text-base leading-relaxed max-w-prose">
          <p className="text-lg font-serif text-[#0B1F3A] leading-relaxed">{article.excerpt}</p>
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="pt-6 border-t border-slate-200">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'news' })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#856108]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All News & Events</span>
          </button>
        </div>
      </article>
    </div>
  );
};
