import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Download, ExternalLink } from 'lucide-react';
import { PROGRAMS, UNIVERSITY_INFO } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';

interface AdmissionPageProps {
  subSection?: string;
  onNavigate: (route: RouteState) => void;
}

const TABS = [
  { id: 'why-neub', label: 'Why NEUB' },
  { id: 'requirements', label: 'Admission Requirements' },
  { id: 'programs-fees', label: 'Programs & Tuition Fees' },
  { id: 'scholarships', label: 'Scholarships & Waivers' },
  { id: 'how-to-apply', label: 'How to Apply' },
] as const;

export const AdmissionPage: React.FC<AdmissionPageProps> = ({
  subSection = 'why-neub',
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<string>(subSection);

  useEffect(() => {
    setActiveTab(subSection || 'why-neub');
  }, [subSection]);

  const selectTab = (id: string) => {
    setActiveTab(id);
    onNavigate({ page: 'admission', subSection: id });
  };

  return (
    <div>
      <PageHeader
        kicker="Admissions · Spring & Fall Intakes"
        title="Admissions at North East University Bangladesh"
        subtitle="Clear eligibility standards, merit tuition waivers, and direct access to the official NEUB online admission system."
        breadcrumbs={[{ label: 'Admission' }]}
        onNavigate={onNavigate}
      />

      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 overflow-x-auto">
          <div className="flex items-center justify-between gap-4 py-2.5 min-w-max">
            <div className="flex items-center gap-1" role="tablist">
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
            <a
              href={UNIVERSITY_INFO.admissionPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#061326] bg-[#D8B44A] hover:bg-[#e3c362] rounded-md whitespace-nowrap shrink-0"
            >
              <span>Apply Online</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {activeTab === 'why-neub' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Affordable Quality Education',
                body: 'Founded in 2012 in Sylhet specifically to offer rigorous undergraduate and postgraduate degrees at an accessible cost structure with generous merit waivers.',
              },
              {
                num: '02',
                title: 'Modern Laboratories & Library',
                body: 'Dedicated Core i5/i7 computing labs, hardware/robotics prototyping benches, moot court facilities, and central library access.',
              },
              {
                num: '03',
                title: 'Active Student Societies',
                body: 'Discipline-aligned societies (CSE Society, Business Club, English Council, Law Students Forum) alongside Debate, Cultural, and Social Services clubs.',
              },
            ].map((item) => (
              <div key={item.num} className="border border-slate-200 rounded-xl p-6 bg-white">
                <div className="font-mono tabular-nums text-sm font-semibold text-[#856108]">
                  {item.num}
                </div>
                <h2 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-2">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'requirements' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                Eligibility & Required Documents
              </h2>
              <div className="border border-slate-200 rounded-xl p-6 bg-white space-y-4">
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
                  Undergraduate Criteria
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#856108] shrink-0 mt-0.5" />
                    <span>
                      Minimum GPA of <strong>2.50</strong> (or 2nd division) in both SSC and HSC
                      examinations, OR
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#856108] shrink-0 mt-0.5" />
                    <span>
                      Combined aggregate GPA of <strong>6.00</strong> with at least GPA{' '}
                      <strong>2.00</strong> in either examination, OR
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#856108] shrink-0 mt-0.5" />
                    <span>Equivalent O-Level and A-Level qualifications per UGC guidelines.</span>
                  </li>
                </ul>
              </div>

              <div className="border border-slate-200 rounded-xl p-6 bg-white space-y-4">
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
                  Required Application Documents
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {[
                    'Official academic transcripts and certificates (SSC/HSC or O/A-Level; Bachelor certificates for Master programs)',
                    'Recent passport-size color photographs',
                    'Institutional recommendation / character testimonials',
                    'Copy of National ID Card (NID) or Birth Registration Certificate',
                  ].map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#856108] shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#0B1F3A] text-white rounded-xl p-6 space-y-4">
                <h3 className="font-serif text-xl font-semibold text-white">
                  Download Document Checklist
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Keep a printable summary of NEUB admission requirements and official desk
                  contacts before visiting campus or applying online.
                </p>
                <a
                  href="/resources/neub-admission-checklist.txt"
                  download="neub-admission-checklist.txt"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#061326] bg-[#D8B44A] hover:bg-[#e3c362] rounded-md"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Checklist (.txt)</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'programs-fees' && (
          <div className="space-y-6">
            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                Programs & Cost Schedule Guidance
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Total semester costs depend on credit hours, admission fees, and merit waivers. To
                avoid publishing unverified figures, exact per-credit BDT amounts should be checked
                with the NEUB Accounts / Admission Office or via the interactive calculator on{' '}
                <a
                  href={UNIVERSITY_INFO.csePortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#856108] font-semibold underline"
                >
                  neubcse.org
                </a>
                . Application form processing is typically around BDT 500 (confirm current term
                circular).
              </p>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0B1F3A] text-white text-xs">
                    <th className="py-3.5 px-5 font-semibold">Degree Program</th>
                    <th className="py-3.5 px-5 font-semibold">Level</th>
                    <th className="py-3.5 px-5 font-semibold">Cost & Fee Schedule</th>
                    <th className="py-3.5 px-5 font-semibold">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {PROGRAMS.map((prog) => (
                    <tr key={prog.slug} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-5 font-semibold text-[#0B1F3A]">{prog.title}</td>
                      <td className="py-3.5 px-5 text-slate-600">{prog.level}</td>
                      <td className="py-3.5 px-5 text-xs text-slate-600">
                        [Editable — Confirm active per-credit BDT schedule with Admission Office]
                      </td>
                      <td className="py-3.5 px-5">
                        <button
                          type="button"
                          onClick={() => onNavigate({ page: 'program-detail', slug: prog.slug })}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#856108] hover:underline whitespace-nowrap"
                        >
                          <span>Program Page</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'scholarships' && (
          <div className="max-w-4xl space-y-6">
            <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
              Scholarships & Tuition Fee Waivers
            </h2>
            <p className="text-slate-600 text-[15px] leading-relaxed">
              North East University Bangladesh provides merit-based and promotional tuition fee
              waivers ranging between <strong className="text-[#0B1F3A]">30% and 100%</strong>,
              alongside special admission fee waivers (up to 30% during designated admission fairs
              and intake windows).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="border border-slate-200 rounded-xl p-6 bg-white">
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#856108]">
                  30% – 100%
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mt-2">
                  Merit & Intake Tuition Fee Waivers
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Awarded based on SSC/HSC or O/A-Level GPA achievement and continued semester CGPA
                  performance per university financial aid policy.
                </p>
              </div>
              <div className="border border-slate-200 rounded-xl p-6 bg-white">
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#856108]">
                  Up to 30%
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mt-2">
                  Special Admission Fair Fee Waiver
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Available during official university admission fairs and promotional enrollment
                  drives. Verify active intake dates with the Admission Office.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'how-to-apply' && (
          <div className="max-w-4xl space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                How to Apply for Admission
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Submit your application online via NEUB’s official admission system or visit the
                Admission Office at Telihaor, Sheikhghat, Sylhet.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  step: '01',
                  title: 'Verify Eligibility & Documents',
                  text: 'Confirm GPA eligibility for your target program and gather transcripts, photographs, testimonials, and NID/Birth Certificate.',
                },
                {
                  step: '02',
                  title: 'Apply Online or On Campus',
                  text: 'Complete your application via admission.neu.ac.bd or collect a physical application form from the campus Admission Office.',
                },
                {
                  step: '03',
                  title: 'Assessment & Enrollment',
                  text: 'Attend required admission verification, confirm applicable merit waivers, and complete semester course registration.',
                },
              ].map((s) => (
                <div key={s.step} className="border border-slate-200 rounded-xl p-6 bg-white">
                  <div className="font-mono tabular-nums text-sm font-semibold text-[#856108]">
                    Step {s.step}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mt-1.5">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>

            <div>
              <a
                href={UNIVERSITY_INFO.admissionPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E54] rounded-md transition-colors"
              >
                <span>Proceed to Official Admission Portal (admission.neu.ac.bd)</span>
                <ExternalLink className="w-4 h-4 text-[#D8B44A]" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
