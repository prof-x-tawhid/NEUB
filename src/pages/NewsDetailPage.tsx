import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { NEWS_ITEMS } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { MediaFrame } from '../components/MediaFrame';
import { PageHeader } from '../components/PageHeader';
import { NotFoundPage } from './NotFoundPage';

interface NewsDetailPageProps {
  slug: string;
  onNavigate: (route: RouteState) => void;
  onOpenSearch?: () => void;
}

export const NewsDetailPage: React.FC<NewsDetailPageProps> = ({
  slug,
  onNavigate,
  onOpenSearch,
}) => {
  const article = NEWS_ITEMS.find((n) => n.id === slug);

  if (!article) {
    return (
      <NotFoundPage
        requestedPath={`#/news/${slug}`}
        resourceType="news article"
        onNavigate={onNavigate}
        onOpenSearch={onOpenSearch}
      />
    );
  }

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
        {article.contentStatus === 'sample-template' && (
          <div className="p-4 rounded-xl border border-amber-300 bg-amber-50/70 text-xs sm:text-sm text-amber-950">
            <strong>Sample News Template:</strong> This article is an editable placeholder showing
            how dated event recaps can be formatted. It is not a live campus news report.
          </div>
        )}

        <MediaFrame
          src={article.image}
          alt={article.title}
          className="rounded-xl border border-slate-200 h-72 sm:h-[420px]"
          sizes="(max-width: 900px) 100vw, 896px"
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
            <span>Back to All News & Profiles</span>
          </button>
        </div>
      </article>
    </div>
  );
};
