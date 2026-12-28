import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import {
  DEPARTMENTS,
  DOWNLOADABLE_RESOURCES,
  FACULTIES,
  PROGRAMS,
} from '../data/universityData';
import { RouteState } from '../types/navigation';
import { MediaFrame } from '../components/MediaFrame';
import { PageHeader } from '../components/PageHeader';

interface AcademicsPageProps {
  subSection?: string;
  onNavigate: (route: RouteState) => void;
}

const TABS = [
  { id: 'faculties', label: 'Faculties' },
  { id: 'departments', label: 'Departments' },
  { id: 'undergraduate', label: 'Undergraduate Programs' },
  { id: 'postgraduate', label: 'Postgraduate Programs' },
  { id: 'calendar', label: 'Academic Calendar' },
  { id: 'syllabus', label: 'Syllabus & Resources' },
] as const;

export const AcademicsPage: React.FC<AcademicsPageProps> = ({
  subSection = 'faculties',
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<string>(subSection);

  useEffect(() => {
    setActiveTab(subSection || 'faculties');
  }, [subSection]);

  const selectTab = (id: string) => {
    setActiveTab(id);
    onNavigate({ page: 'academics', subSection: id });
  };

  const undergraduate = PROGRAMS.filter((p) => p.level === 'Undergraduate');
  const postgraduate = PROGRAMS.filter((p) => p.level === 'Postgraduate');

  return (
    <div>
      <PageHeader
        kicker="Academics · North East University Bangladesh"
        title="Faculties, Departments & Degree Programs"
        subtitle="Explore NEUB’s five academic schools, six specialized departments, undergraduate honours degrees, graduate tracks, academic calendar structure, and downloadable syllabus outlines."
        breadcrumbs={[{ label: 'Academics' }]}
        onNavigate={onNavigate}
      />

      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 overflow-x-auto">
          <div className="flex items-center gap-1 py-2.5 min-w-max" role="tablist">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => selectTab(tab.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {activeTab === 'faculties' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FACULTIES.map((faculty, idx) => (
              <div
                key={faculty.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <MediaFrame src={faculty.image} alt={faculty.name} className="h-48 w-full" />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-mono tabular-nums text-[#856108]">
                      School 0{idx + 1}
                    </div>
                    <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A] mt-1">
                      {faculty.name}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {faculty.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                    <div className="text-xs font-semibold text-slate-500">
                      Affiliated Departments
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {faculty.departmentSlugs.map((slug) => {
                        const dept = DEPARTMENTS.find((d) => d.slug === slug);
                        if (!dept) return null;
                        return (
                          <button
                            key={slug}
                            type="button"
                            onClick={() => onNavigate({ page: 'department-detail', slug })}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] bg-slate-100 hover:bg-[#0B1F3A] hover:text-white rounded-md transition-colors"
                          >
                            <span>{dept.name}</span>
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'departments' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept) => (
              <div
                key={dept.slug}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <MediaFrame src={dept.image} alt={dept.name} className="h-44 w-full" />
                  <div className="p-6">
                    <div className="text-xs text-[#856108] font-medium">{dept.facultyName}</div>
                    <h2 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-1">
                      {dept.name}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed line-clamp-3">
                      {dept.overview}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'department-detail', slug: dept.slug })}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#856108]"
                  >
                    <span>Department Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  {dept.externalPortalUrl && (
                    <a
                      href={dept.externalPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0B1F3A]"
                    >
                      <span>neubcse.org</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {(activeTab === 'undergraduate' || activeTab === 'postgraduate') && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                {activeTab === 'undergraduate'
                  ? 'Undergraduate Degree Programs'
                  : 'Postgraduate Degree Programs'}
              </h2>
              <p className="text-sm text-slate-600 mt-1.5">
                Select any program to review curriculum pillars, admission criteria, and career
                pathways.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {(activeTab === 'undergraduate' ? undergraduate : postgraduate).map((prog) => (
                <button
                  key={prog.slug}
                  type="button"
                  onClick={() => onNavigate({ page: 'program-detail', slug: prog.slug })}
                  className="text-left bg-white border border-slate-200 hover:border-[#0B1F3A] rounded-xl p-6 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <div className="text-xs text-[#856108] font-medium">
                      {prog.facultyName} · {prog.level}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-1.5 group-hover:underline">
                      {prog.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{prog.departmentName}</p>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                      {prog.eligibilitySummary}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0B1F3A]">
                    <span>View Program Curriculum & Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'calendar' && (
          <div className="space-y-8 max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                  Academic Calendar Structure
                </h2>
                <p className="text-sm text-slate-600 mt-1.5">
                  NEUB operates on Spring and Fall semester intakes. Exact calendar dates are
                  published by the Office of the Registrar prior to each term.
                </p>
              </div>
              <a
                href="/resources/neub-academic-calendar-reference.html"
                download="neub-academic-calendar-reference.html"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E54] rounded-md whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-[#D8B44A]" aria-hidden="true" />
                <span>Download Calendar Reference</span>
              </a>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0B1F3A] text-white text-xs">
                    <th className="py-3.5 px-5 font-semibold">Semester Milestone</th>
                    <th className="py-3.5 px-5 font-semibold">Spring Intake (Placeholder)</th>
                    <th className="py-3.5 px-5 font-semibold">Fall Intake (Placeholder)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {[
                    [
                      'Orientation & Commencement of Classes',
                      'January (Verify Registrar Notice)',
                      'July / August (Verify Registrar Notice)',
                    ],
                    ['Course Registration Without Fine', 'First two weeks of semester', 'First two weeks of semester'],
                    ['Mid-Term Examinations', 'Mid-semester (Approx. March)', 'Mid-semester (Approx. October)'],
                    ['Preparatory Study Break', 'Prior to final exams', 'Prior to final exams'],
                    ['Semester Final Examinations', 'Term end (Approx. April–May)', 'Term end (Approx. Nov–Dec)'],
                  ].map(([milestone, spring, fall]) => (
                    <tr key={milestone} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-5 font-semibold text-[#0B1F3A]">{milestone}</td>
                      <td className="py-3.5 px-5 text-slate-600 tabular-nums">{spring}</td>
                      <td className="py-3.5 px-5 text-slate-600 tabular-nums">{fall}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'syllabus' && (
          <div className="space-y-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                Syllabus Outlines & Academic Downloads
              </h2>
              <p className="text-sm text-slate-600 mt-1.5">
                Download curriculum summaries, calendar templates, and admission document checklists
                directly.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {DOWNLOADABLE_RESOURCES.map((res) => (
                <a
                  key={res.id}
                  href={res.href}
                  download={res.filename}
                  className="bg-white border border-slate-200 hover:border-[#0B1F3A] rounded-xl p-6 flex items-start justify-between gap-4 transition-colors group"
                >
                  <div>
                    <div className="text-xs font-medium text-[#856108]">
                      {res.category} · {res.format}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-1">
                      {res.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{res.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0B1F3A] bg-slate-100 group-hover:bg-[#0B1F3A] group-hover:text-white rounded-md shrink-0 transition-colors">
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
