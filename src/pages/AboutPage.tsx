import React, { useEffect, useState } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { IMAGES, UNIVERSITY_INFO } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { MediaFrame } from '../components/MediaFrame';
import { PageHeader } from '../components/PageHeader';

interface AboutPageProps {
  subSection?: string;
  onNavigate: (route: RouteState) => void;
}

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'vision-mission', label: 'Vision & Mission' },
  { id: 'vice-chancellor', label: 'Vice-Chancellor' },
  { id: 'administration', label: 'Administration' },
  { id: 'governing-bodies', label: 'Governing Bodies' },
  { id: 'campus-facilities', label: 'Campus & Facilities' },
] as const;

export const AboutPage: React.FC<AboutPageProps> = ({ subSection = 'overview', onNavigate }) => {
  const [activeTab, setActiveTab] = useState<string>(subSection);

  useEffect(() => {
    setActiveTab(subSection || 'overview');
  }, [subSection]);

  const selectTab = (id: string) => {
    setActiveTab(id);
    onNavigate({ page: 'about', subSection: id });
  };

  return (
    <div>
      <PageHeader
        kicker={`About NEUB · Established ${UNIVERSITY_INFO.established}`}
        title="North East University Bangladesh"
        subtitle="Advancing accessible, ethical, and innovative higher education in Sylhet since 2012."
        breadcrumbs={[{ label: 'About NEUB' }]}
        onNavigate={onNavigate}
      />

      {/* Sub-navigation tabs */}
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
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                Institutional Overview
              </h2>
              <div className="space-y-4 text-slate-600 text-[15px] leading-relaxed max-w-prose">
                <p>
                  North East University Bangladesh (NEUB) was established in{' '}
                  <strong className="text-[#0B1F3A]">2012</strong> in Sylhet with the founding goal
                  of making rigorous, career-focused higher education accessible at an affordable
                  cost across the north-eastern region of Bangladesh.
                </p>
                <p>
                  Guided by the institutional motto{' '}
                  <strong className="text-[#0B1F3A]">“Education with Innovation”</strong>, NEUB
                  operates across five academic schools covering Business Administration, Computer
                  Science and Engineering, English, Law and Justice, Development Studies and Public
                  Administration, and Public Health.
                </p>
                <p>
                  Located at Telihaor, Sheikhghat in the heart of Sylhet city, the campus integrates
                  academic classrooms, Core i5/i7 computing laboratories, robotics and hardware
                  prototyping benches, moot court instruction, and a central university library.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
                <div className="border border-slate-200 rounded-lg p-4">
                  <div className="font-mono tabular-nums text-2xl font-semibold text-[#0B1F3A]">
                    2012
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Year Founded</div>
                </div>
                <div className="border border-slate-200 rounded-lg p-4">
                  <div className="font-mono tabular-nums text-2xl font-semibold text-[#0B1F3A]">
                    06
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Academic Departments</div>
                </div>
                <div className="border border-slate-200 rounded-lg p-4 col-span-2 sm:col-span-1">
                  <div className="font-mono tabular-nums text-2xl font-semibold text-[#0B1F3A]">
                    10
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Degree Programs</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <MediaFrame
                src={IMAGES.heroCampus}
                alt="NEUB Campus at Telihaor, Sheikhghat, Sylhet"
                className="rounded-xl border border-slate-200 h-80 sm:h-96"
                caption="North East University Bangladesh — Telihaor, Sheikhghat, Sylhet-3100."
              />
            </div>
          </div>
        )}

        {activeTab === 'vision-mission' && (
          <div className="space-y-10 max-w-4xl">
            <div className="bg-[#0B1F3A] text-white rounded-xl p-8 sm:p-10">
              <p className="text-xs font-semibold text-[#D8B44A]">Institutional Vision</p>
              <h2 className="font-serif text-3xl font-semibold text-white mt-2">
                “Education with Innovation”
              </h2>
              <p className="text-slate-200 mt-4 leading-relaxed">
                North East University Bangladesh aims to create a transformative impact on society
                through continuous innovation in education, research, creativity, and leadership so
                as to remain a center of excellence nationally and internationally.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mb-6">
                Core Institutional Mission (M1 – M3)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    code: 'M1',
                    title: 'Career-Oriented Academic Programs',
                    text: 'Provide cutting-edge, career-oriented academic programs in a supportive and stimulating environment for the intellectual and ethical growth of a diverse student community.',
                  },
                  {
                    code: 'M2',
                    title: 'Critical & Ethical Preparation',
                    text: 'Prepare graduates equipped with critical, creative, and effective communication skills alongside sound value judgments supported by appropriate physical facilities.',
                  },
                  {
                    code: 'M3',
                    title: 'Good Governance & Industry Collaboration',
                    text: 'Practice good governance, build a strong educational foundation to master future challenges while honoring social norms, and foster collaboration between university and industry.',
                  },
                ].map((m) => (
                  <div key={m.code} className="border border-slate-200 rounded-xl p-6 bg-white">
                    <div className="font-mono tabular-nums text-sm font-semibold text-[#856108]">
                      {m.code}
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mt-2">
                      {m.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'vice-chancellor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 bg-[#F8F9FB] border border-slate-200 rounded-xl p-6">
              <p className="text-xs font-semibold text-[#856108]">Office of the Vice-Chancellor</p>
              <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A] mt-2">
                Prof. Dr. Ranjit Kumar Dey
              </h2>
              <p className="text-sm font-medium text-slate-700 mt-1">
                Vice-Chancellor (Acting)
              </p>
              <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#856108]" aria-hidden="true" />
                <span>{UNIVERSITY_INFO.emailVC}</span>
              </p>
              <p className="text-xs text-slate-500 mt-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#856108]" aria-hidden="true" />
                <span>{UNIVERSITY_INFO.address}</span>
              </p>
            </div>
            <div className="lg:col-span-8 space-y-5 max-w-prose">
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                Message from the Office of the Vice-Chancellor
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Since its establishment in 2012, North East University Bangladesh has been dedicated
                to nurturing curious minds, ethical citizens, and skilled professionals in Sylhet.
                Our commitment to “Education with Innovation” drives every academic school to
                combine strong theoretical foundations with practical, real-world engagement.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Whether students enter our laboratories in Computer Science and Engineering, case
                discussions in Business Administration, literary and policy seminars in Humanities
                and Development Studies, courtroom advocacy in Law and Justice, or public health
                training, they join a welcoming scholarly community committed to lifelong growth.
              </p>
              <div className="p-4 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-600">
                <strong>Editorial Note:</strong> The full signed annual convocation or welcome
                letter from the Vice-Chancellor may be inserted directly into this section from{' '}
                <code className="font-mono">neub.edu.bd</code>.
              </div>
            </div>
          </div>
        )}

        {activeTab === 'administration' && (
          <div className="space-y-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                University Administration Directory
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Verified institutional offices serving students, faculty, and prospective
                applicants. Individual officeholder names not verified in public records are marked
                as editable placeholders so accurate appointments are always maintained.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  office: 'Office of the Vice-Chancellor',
                  holder: 'Prof. Dr. Ranjit Kumar Dey (Vice-Chancellor, Acting)',
                  contact: UNIVERSITY_INFO.emailVC,
                },
                {
                  office: 'Office of the Registrar',
                  holder: '[Editable: Confirm current Registrar appointment via neub.edu.bd]',
                  contact: UNIVERSITY_INFO.emailPrimary,
                },
                {
                  office: 'Office of the Treasurer & Accounts',
                  holder: '[Editable: Confirm current Treasurer / Accounts officer]',
                  contact: UNIVERSITY_INFO.landline,
                },
                {
                  office: 'Office of the Controller of Examinations',
                  holder: '[Editable: Confirm current Controller of Examinations]',
                  contact: UNIVERSITY_INFO.emailPrimary,
                },
                {
                  office: 'Office of Admissions & Student Affairs',
                  holder: 'Admission Desk · Telihaor Campus',
                  contact: `${UNIVERSITY_INFO.mobile} · ${UNIVERSITY_INFO.emailPrimary}`,
                },
                {
                  office: 'Central Library & Proctorial Office',
                  holder: '[Editable: Confirm Librarian & Proctor directory entries]',
                  contact: UNIVERSITY_INFO.landline,
                },
              ].map((row) => (
                <div key={row.office} className="border border-slate-200 rounded-xl p-5 bg-white">
                  <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">{row.office}</h3>
                  <p className="text-sm text-slate-700 mt-2">{row.holder}</p>
                  <p className="text-xs font-mono text-[#856108] mt-3 tabular-nums">
                    {row.contact}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'governing-bodies' && (
          <div className="space-y-8 max-w-4xl">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                Governing Bodies & Statutory Leadership
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                NEUB operates under the Private University Act framework through its Board of
                Trustees, Syndicate, and Academic Council.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-6 sm:p-8 bg-white space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#856108]">Board of Trustees</p>
                <h3 className="font-serif text-2xl font-semibold text-[#0B1F3A] mt-1">
                  Trustees & Founding Stewardship
                </h3>
              </div>
              <dl className="divide-y divide-slate-200 text-sm">
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-semibold text-[#0B1F3A]">Chairman, Board of Trustees</dt>
                  <dd className="sm:col-span-2 text-slate-700">
                    Prof. Dr. Shahriar Hussain Chowdhury
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-semibold text-[#0B1F3A]">Former Chairmen Recognized</dt>
                  <dd className="sm:col-span-2 text-slate-700">
                    Prof. Dr. Mohammed Afzal Miah · Late Advocate Iqbal Ahmed Chy
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-semibold text-[#0B1F3A]">Syndicate & Academic Council</dt>
                  <dd className="sm:col-span-2 text-slate-600">
                    [Editable Roster: Update full statutory Syndicate & Academic Council member list
                    from the official NEUB governance circular.]
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {activeTab === 'campus-facilities' && (
          <div className="space-y-10">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                Campus & Academic Facilities
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Designed to support instruction, technical experimentation, legal advocacy, and
                collaborative student life at Telihaor, Sheikhghat.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Computing & Hardware / Robotics Labs',
                  image: IMAGES.cseLab,
                  description:
                    'Equipped with Core i5/i7 desktop systems, high-speed internet, campus-wide Wi-Fi, and dedicated Arduino and Raspberry Pi hardware benches for CSE students.',
                },
                {
                  title: 'NEUB Central Library',
                  image: IMAGES.libraryStudy,
                  description:
                    'Provides quiet study tables, print collections across all academic disciplines, digital resources, and 14-day book borrowing privileges with a valid Student ID.',
                },
                {
                  title: 'Moot Court & Law Seminar Room',
                  image: IMAGES.mootCourtLaw,
                  description:
                    'Dedicated space for legal research, constitutional debate, and moot court advocacy training for School of Law and Justice students.',
                },
                {
                  title: 'Auditorium & Multimedia Classrooms',
                  image: IMAGES.convocationHall,
                  description:
                    'Tiered seminar and lecture auditorium alongside multimedia-equipped classrooms and active student society gathering spaces.',
                },
              ].map((fac) => (
                <div
                  key={fac.title}
                  className="border border-slate-200 rounded-xl overflow-hidden bg-white"
                >
                  <MediaFrame src={fac.image} alt={fac.title} className="h-56 w-full" />
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
                      {fac.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {fac.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
