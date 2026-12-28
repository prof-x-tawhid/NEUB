import React from 'react';
import { BookOpen, Cpu, Download, ExternalLink, Library } from 'lucide-react';
import { DOWNLOADABLE_RESOURCES, IMAGES, UNIVERSITY_INFO } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { MediaFrame } from '../components/MediaFrame';
import { PageHeader } from '../components/PageHeader';

interface ResearchPageProps {
  onNavigate: (route: RouteState) => void;
}

export const ResearchPage: React.FC<ResearchPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        kicker="Research & Academic Resources"
        title="Scholarship, Computing Labs & Central Library"
        subtitle="Supporting undergraduate capstone projects, graduate dissertations, computing experimentation, and community health and development inquiry."
        breadcrumbs={[{ label: 'Research' }]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6">
            <MediaFrame
              src={IMAGES.libraryStudy}
              alt="NEUB Central Library reading room"
              className="rounded-xl border border-slate-200 h-full min-h-[280px]"
              caption="NEUB Central Library — quiet reading halls, reference archives, and digital workstations."
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <Library className="w-8 h-8 text-[#856108]" aria-hidden="true" />
            <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
              NEUB Central Library & Knowledge Access
            </h2>
            <p className="text-slate-600 text-[15px] leading-relaxed">
              The university library provides reading rooms, physical book collections across all
              academic departments, and digital academic resources. Registered students holding a
              valid NEUB Student ID Card may borrow circulating books for up to 14 days subject to
              library circulation policies.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="border border-slate-200 rounded-lg p-4 bg-[#F8F9FB]">
                <div className="font-mono tabular-nums text-lg font-semibold text-[#0B1F3A]">
                  14 Days
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  Standard book borrowing privilege for registered students
                </div>
              </div>
              <div className="border border-slate-200 rounded-lg p-4 bg-[#F8F9FB]">
                <div className="font-mono tabular-nums text-lg font-semibold text-[#0B1F3A]">
                  5 Schools
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  Disciplines supported across print & digital catalogs
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pt-8 border-t border-slate-200">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5 order-2 lg:order-1">
            <Cpu className="w-8 h-8 text-[#856108]" aria-hidden="true" />
            <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
              Engineering, Robotics & Applied Research Areas
            </h2>
            <p className="text-slate-600 text-[15px] leading-relaxed">
              Students in the Department of Computer Science and Engineering utilize Core i5/i7
              workstations, high-speed internet, and specialized hardware prototyping benches
              (Arduino, Raspberry Pi) alongside active research supervision in software systems,
              public health (MPH), development studies (MDS), business strategy, and law.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={UNIVERSITY_INFO.csePortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E54] rounded-md"
              >
                <span>CSE Research & Portal (neubcse.org)</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D8B44A]" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'academics', subSection: 'postgraduate' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0B1F3A] border border-slate-300 hover:bg-slate-50 rounded-md"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#856108]" aria-hidden="true" />
                <span>Graduate Programs (MBA, LL.M., MDS, MPH)</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <MediaFrame
              src={IMAGES.cseLab}
              alt="NEUB computing and robotics laboratory"
              className="rounded-xl border border-slate-200 h-full min-h-[280px]"
              caption="CSE computing and embedded hardware prototyping laboratory."
            />
          </div>
        </div>

        {/* Downloadable Academic Resource Shelf */}
        <div className="pt-8 border-t border-slate-200">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mb-6">
            Downloadable Academic Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DOWNLOADABLE_RESOURCES.map((res) => (
              <a
                key={res.id}
                href={res.href}
                download={res.filename}
                className="p-5 rounded-xl border border-slate-200 hover:border-[#0B1F3A] bg-white flex items-start justify-between gap-4 transition-colors group"
              >
                <div>
                  <div className="text-xs font-medium text-[#856108]">
                    {res.category} · {res.format}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mt-1">
                    {res.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{res.description}</p>
                </div>
                <Download
                  className="w-4 h-4 text-slate-400 group-hover:text-[#0B1F3A] shrink-0 mt-1"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
