import React from 'react';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { DEPARTMENTS, PROGRAMS } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { MediaFrame } from '../components/MediaFrame';
import { PageHeader } from '../components/PageHeader';
import { NotFoundPage } from './NotFoundPage';

interface DepartmentDetailPageProps {
  slug: string;
  onNavigate: (route: RouteState) => void;
  onOpenSearch?: () => void;
}

export const DepartmentDetailPage: React.FC<DepartmentDetailPageProps> = ({
  slug,
  onNavigate,
  onOpenSearch,
}) => {
  const dept = DEPARTMENTS.find((d) => d.slug === slug);

  if (!dept) {
    return (
      <NotFoundPage
        requestedPath={`#/academics/departments/${slug}`}
        resourceType="academic department"
        onNavigate={onNavigate}
        onOpenSearch={onOpenSearch}
      />
    );
  }

  const deptPrograms = PROGRAMS.filter((p) => p.departmentSlug === dept.slug);

  return (
    <div>
      <PageHeader
        kicker={dept.facultyName}
        title={dept.name}
        subtitle={
          dept.established
            ? `Established ${dept.established} · North East University Bangladesh, Sylhet`
            : 'Academic Department · North East University Bangladesh, Sylhet'
        }
        breadcrumbs={[
          { label: 'Academics', route: { page: 'academics', subSection: 'departments' } },
          { label: 'Departments', route: { page: 'academics', subSection: 'departments' } },
          { label: dept.shortCode },
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
              Department Profile
            </h2>
            <p className="text-slate-600 text-[15px] sm:text-base leading-relaxed max-w-prose">
              {dept.overview}
            </p>

            <div>
              <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-3">
                Laboratories & Academic Facilities
              </h3>
              <ul className="space-y-2.5">
                {dept.facilities.map((facility) => (
                  <li key={facility} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="w-4 h-4 text-[#856108] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{facility}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-600">
              {dept.headOfficeNote}
            </div>

            {dept.externalPortalUrl && (
              <div>
                <a
                  href={dept.externalPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E54] rounded-md transition-colors"
                >
                  <span>{dept.externalPortalLabel || 'Visit Department Portal'}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#D8B44A]" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <MediaFrame
              src={dept.image}
              alt={dept.name}
              className="rounded-xl border border-slate-200 h-72 sm:h-88"
              caption={`${dept.name} — North East University Bangladesh.`}
            />
          </div>
        </div>

        {/* Programs Offered by this Department */}
        <div className="pt-8 border-t border-slate-200">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mb-6">
            Degrees Offered by {dept.shortCode}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {deptPrograms.map((prog) => (
              <button
                key={prog.slug}
                type="button"
                onClick={() => onNavigate({ page: 'program-detail', slug: prog.slug })}
                className="text-left bg-white border border-slate-200 hover:border-[#0B1F3A] rounded-xl p-6 transition-colors flex items-start justify-between gap-4 group"
              >
                <div>
                  <div className="text-xs font-medium text-[#856108]">{prog.level}</div>
                  <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-1 group-hover:underline">
                    {prog.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5">{prog.durationNote}</p>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-slate-400 group-hover:text-[#0B1F3A] shrink-0 mt-1"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
