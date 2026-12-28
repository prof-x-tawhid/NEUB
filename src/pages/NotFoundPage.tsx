import React from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { RouteState } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';

interface NotFoundPageProps {
  requestedPath?: string;
  resourceType?: string;
  onNavigate: (route: RouteState) => void;
  onOpenSearch?: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  requestedPath,
  resourceType = 'page',
  onNavigate,
  onOpenSearch,
}) => {
  return (
    <div>
      <PageHeader
        kicker="HTTP 404 · Page Not Found"
        title="The Requested Resource Could Not Be Found"
        subtitle={`No matching ${resourceType} exists at this address. It may have been moved, renamed, or typed with an incorrect identifier.`}
        breadcrumbs={[{ label: '404 Not Found' }]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="max-w-2xl bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="font-mono tabular-nums text-4xl font-semibold text-[#856108]">404</div>
          {requestedPath && (
            <p className="text-xs font-mono text-slate-500 break-all bg-slate-50 border border-slate-200 rounded-md px-3 py-2">
              Requested path: {requestedPath}
            </p>
          )}
          <p className="text-sm text-slate-600 leading-relaxed">
            Use the navigation links below to browse North East University Bangladesh’s academic
            departments, degree programs, notices archive, or search across the site.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E54] rounded-md transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to Homepage</span>
            </button>
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0B1F3A] border border-slate-300 hover:bg-slate-50 rounded-md transition-colors"
              >
                <Search className="w-3.5 h-3.5 text-[#856108]" aria-hidden="true" />
                <span>Search NEUB Portal</span>
              </button>
            )}
          </div>

          <div className="pt-5 border-t border-slate-200 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#856108]">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'academics', subSection: 'departments' })}
              className="hover:underline"
            >
              Departments & Programs
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'notices' })}
              className="hover:underline"
            >
              Notices Archive
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'news' })}
              className="hover:underline"
            >
              News & Events
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'admission', subSection: 'requirements' })}
              className="hover:underline"
            >
              Admission Requirements
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
