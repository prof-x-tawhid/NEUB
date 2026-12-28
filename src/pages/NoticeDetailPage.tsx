import React from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { NOTICES, UNIVERSITY_INFO } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { NotFoundPage } from './NotFoundPage';

interface NoticeDetailPageProps {
  slug: string;
  onNavigate: (route: RouteState) => void;
  onOpenSearch?: () => void;
}

export const NoticeDetailPage: React.FC<NoticeDetailPageProps> = ({
  slug,
  onNavigate,
  onOpenSearch,
}) => {
  const notice = NOTICES.find((n) => n.id === slug);

  if (!notice) {
    return (
      <NotFoundPage
        requestedPath={`#/notices/${slug}`}
        resourceType="notice"
        onNavigate={onNavigate}
        onOpenSearch={onOpenSearch}
      />
    );
  }

  return (
    <div>
      <PageHeader
        kicker={`${notice.referenceCode} · ${notice.category} · ${notice.dateLabel}`}
        title={notice.title}
        breadcrumbs={[
          { label: 'Notices', route: { page: 'notices' } },
          { label: notice.referenceCode },
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        {notice.contentStatus === 'sample-template' && (
          <div className="p-4 rounded-xl border border-amber-300 bg-amber-50/70 text-xs sm:text-sm text-amber-950">
            <strong>Sample Template Notice:</strong> This entry is an editable layout placeholder
            and is <strong>not</strong> an official announcement from North East University
            Bangladesh.
          </div>
        )}

        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-5">
          <div className="pb-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>Issued by: {notice.issuedBy}</span>
            <span className="font-mono tabular-nums">Ref: {notice.referenceCode}</span>
          </div>

          <div className="space-y-4 text-slate-700 text-[15px] leading-relaxed max-w-prose">
            {notice.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="p-4 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-600">
            <strong>Verification Note:</strong> Always verify time-sensitive intake dates,
            examination seat plans, and signed official circulars on{' '}
            <a
              href={UNIVERSITY_INFO.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#856108] font-semibold underline inline-flex items-center gap-1"
            >
              <span>www.neub.edu.bd</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            .
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ page: 'notices' })}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#856108]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Notices Archive</span>
        </button>
      </div>
    </div>
  );
};
