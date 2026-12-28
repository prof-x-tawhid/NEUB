import React from 'react';
import { ArrowRight, CheckCircle2, Download, ExternalLink } from 'lucide-react';
import { PROGRAMS, UNIVERSITY_INFO } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { NotFoundPage } from './NotFoundPage';

interface ProgramDetailPageProps {
  slug: string;
  onNavigate: (route: RouteState) => void;
  onOpenSearch?: () => void;
}

export const ProgramDetailPage: React.FC<ProgramDetailPageProps> = ({
  slug,
  onNavigate,
  onOpenSearch,
}) => {
  const program = PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    return (
      <NotFoundPage
        requestedPath={`#/academics/programs/${slug}`}
        resourceType="degree program"
        onNavigate={onNavigate}
        onOpenSearch={onOpenSearch}
      />
    );
  }

  return (
    <div>
      <PageHeader
        kicker={`${program.level} Program · ${program.facultyName}`}
        title={program.title}
        subtitle={program.durationNote}
        breadcrumbs={[
          { label: 'Academics', route: { page: 'academics', subSection: 'departments' } },
          {
            label: program.departmentName,
            route: { page: 'department-detail', slug: program.departmentSlug },
          },
          { label: program.shortTitle },
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-10">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A] mb-3">
              Admission Eligibility
            </h2>
            <p className="text-slate-600 text-[15px] leading-relaxed max-w-prose">
              {program.eligibilitySummary}
            </p>
          </div>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
              <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                Core Curriculum Areas
              </h2>
              <span className="text-xs text-slate-500">
                General discipline summary — verify exact course codes with Department Office
              </span>
            </div>
            <ul className="space-y-3">
              {program.curriculumHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2
                    className="w-4 h-4 text-[#856108] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A] mb-4">
              Illustrative Career Pathways
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {program.careerPathways.map((path) => (
                <div
                  key={path}
                  className="p-4 rounded-lg border border-slate-200 bg-[#F8F9FB] text-sm font-medium text-[#0B1F3A]"
                >
                  {path}
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-[#0B1F3A] text-white rounded-xl p-6 space-y-4">
            <h3 className="font-serif text-xl font-semibold text-white">Tuition & Application</h3>
            <p className="text-xs text-slate-200 leading-relaxed">{program.tuitionNote}</p>
            <a
              href={UNIVERSITY_INFO.admissionPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-[#061326] bg-[#D8B44A] hover:bg-[#e3c362] rounded-md transition-colors"
            >
              <span>Apply Online (Official Portal)</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'admission', subSection: 'scholarships' })}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white border border-white/25 hover:bg-white/10 rounded-md transition-colors"
            >
              <span>View Merit Waivers (30%–100%)</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {program.syllabusFile && (
            <a
              href={program.syllabusFile.href}
              download
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-[#0B1F3A] bg-white border border-slate-200 hover:border-[#0B1F3A] rounded-xl transition-colors"
            >
              <Download className="w-4 h-4 text-[#856108]" aria-hidden="true" />
              <span>{program.syllabusFile.label}</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => onNavigate({ page: 'department-detail', slug: program.departmentSlug })}
            className="w-full text-left p-5 rounded-xl border border-slate-200 hover:border-[#0B1F3A] bg-white transition-colors"
          >
            <div className="text-xs text-[#856108] font-medium">Host Department</div>
            <div className="text-sm font-semibold text-[#0B1F3A] mt-1">
              {program.departmentName}
            </div>
            <div className="text-xs text-slate-500 mt-1">View labs & faculty details →</div>
          </button>
        </aside>
      </div>
    </div>
  );
};
