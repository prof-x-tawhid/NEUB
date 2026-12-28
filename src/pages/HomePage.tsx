import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Quote,
} from 'lucide-react';
import {
  DEPARTMENTS,
  DOWNLOADABLE_RESOURCES,
  FACULTIES,
  IMAGES,
  NEWS_ITEMS,
  NOTICES,
  PROGRAMS,
  STUDENT_CLUBS,
  UNIVERSITY_INFO,
} from '../data/universityData';
import { RouteState } from '../types/navigation';
import { ContactForm } from '../components/ContactForm';
import { InteractiveCampusMap } from '../components/InteractiveCampusMap';
import { getResponsiveImageSources, MediaFrame } from '../components/MediaFrame';

interface HomePageProps {
  onNavigate: (route: RouteState) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [programTab, setProgramTab] = useState<'Undergraduate' | 'Postgraduate'>('Undergraduate');

  const filteredPrograms = PROGRAMS.filter((p) => p.level === programTab);
  const verifiedNotices = NOTICES.filter((n) => n.contentStatus === 'verified-reference');
  const verifiedNews = NEWS_ITEMS.filter((n) => n.contentStatus === 'verified-reference');
  const heroSources = getResponsiveImageSources(IMAGES.heroCampus);

  return (
    <div>
      {/* 1. Large Campus Photographic Hero Section */}
      <section className="relative bg-[#061326] text-white overflow-hidden">
        <div className="relative min-h-[560px] lg:min-h-[640px] flex items-center">
          <picture className="absolute inset-0 w-full h-full block">
            {heroSources && (
              <>
                <source type="image/avif" srcSet={heroSources.avifSrcSet} sizes="100vw" />
                <source type="image/webp" srcSet={heroSources.webpSrcSet} sizes="100vw" />
              </>
            )}
            <img
              src={IMAGES.heroCampus}
              alt="North East University Bangladesh modern academic campus building and landscaped courtyard in Sylhet"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
          </picture>
          {/* Measured gradient scrim for WCAG AA legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#061326]/95 via-[#0B1F3A]/80 to-[#061326]/35"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 py-20 lg:py-24 w-full">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#D8B44A] tracking-wide mb-4">
                Telihaor, Sheikhghat, Sylhet-3100 · Established {UNIVERSITY_INFO.established}
              </p>

              <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[1.12] tracking-tight text-white text-balance">
                Education with Innovation in the Heart of Sylhet
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                North East University Bangladesh unites academic rigor, practical laboratory
                training, and ethical leadership across Business, Engineering, Humanities, Law, and
                Public Health.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={UNIVERSITY_INFO.admissionPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#061326] bg-[#D8B44A] hover:bg-[#e3c362] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Apply Online</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'academics', subSection: 'departments' })}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/35 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B44A]"
                >
                  <span>Explore Academics</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Institutional Figures Row Below Hero */}
        <div className="bg-[#0B1F3A] border-t border-white/10">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="pt-2 lg:pt-0 lg:pr-6">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#D8B44A]">
                2012
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Established in Sylhet, Bangladesh
              </p>
            </div>
            <div className="pt-2 lg:pt-0 lg:px-6">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-white">
                05 Schools
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Across 06 specialized academic departments
              </p>
            </div>
            <div className="pt-2 lg:pt-0 lg:px-6">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-white">
                10 Programs
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Undergraduate honours and graduate tracks
              </p>
            </div>
            <div className="pt-2 lg:pt-0 lg:pl-6">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#D8B44A]">
                30%–100%
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Merit & admission fair tuition fee waivers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Welcome Message & About NEUB */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#856108] tracking-wide">
                Welcome to North East University Bangladesh
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A] mt-2 text-balance">
                Accessible Higher Education Anchored in Scholarship & Character
              </h2>
              <div className="mt-6 space-y-4 text-slate-600 text-[15px] sm:text-base leading-relaxed max-w-2xl">
                <p>
                  Founded in 2012 with the mission of delivering quality higher education at an
                  affordable cost in the Sylhet region, North East University Bangladesh (NEUB)
                  cultivates graduates equipped with analytical rigor, ethical judgment, and
                  industry readiness.
                </p>
                <p>
                  Our academic community is led by{' '}
                  <span className="font-semibold text-[#0B1F3A]">
                    Prof. Dr. Ranjit Kumar Dey
                  </span>{' '}
                  (Vice-Chancellor, Acting) alongside the Board of Trustees chaired by{' '}
                  <span className="font-semibold text-[#0B1F3A]">
                    Prof. Dr. Shahriar Hussain Chowdhury
                  </span>
                  , advancing a governance model grounded in academic integrity and community
                  collaboration.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about', subSection: 'vision-mission' })}
                className="text-left group p-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="text-xs font-mono tabular-nums text-[#856108]">01</div>
                <div className="text-sm font-semibold text-[#0B1F3A] group-hover:underline mt-0.5">
                  Vision & Mission
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Core M1–M3 institutional commitments
                </p>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about', subSection: 'vice-chancellor' })}
                className="text-left group p-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="text-xs font-mono tabular-nums text-[#856108]">02</div>
                <div className="text-sm font-semibold text-[#0B1F3A] group-hover:underline mt-0.5">
                  Vice-Chancellor’s Office
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Leadership perspective & vc@neub.edu.bd
                </p>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about', subSection: 'governing-bodies' })}
                className="text-left group p-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="text-xs font-mono tabular-nums text-[#856108]">03</div>
                <div className="text-sm font-semibold text-[#0B1F3A] group-hover:underline mt-0.5">
                  Governing Bodies
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Board of Trustees & Academic Council
                </p>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <MediaFrame
              src={IMAGES.convocationHall}
              alt="North East University Bangladesh academic seminar auditorium and lectern"
              className="rounded-xl border border-slate-200 flex-1 min-h-[300px]"
              imgClassName="w-full h-full lg:h-full object-cover"
              caption="Fig. 1 — Main academic seminar hall supporting convocation lectures, faculty symposia, and inter-departmental colloquia."
            />
          </div>
        </div>
      </section>

      {/* 3. Faculties, Departments & Programs */}
      <section className="py-16 lg:py-24 bg-[#F8F9FB] border-b border-slate-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#856108] tracking-wide">
                Academic Structure
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A] mt-1.5 text-balance">
                Faculties, Departments & Degree Programs
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'academics', subSection: 'faculties' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#856108] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Complete Academic Catalog</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Five Faculties Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {FACULTIES.map((faculty, idx) => (
              <div
                key={faculty.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-[#0B1F3A]/40 transition-colors"
              >
                <div>
                  <div className="text-xs font-mono tabular-nums text-[#856108]">
                    0{idx + 1} · Academic School
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-2">
                    {faculty.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {faculty.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                  {faculty.departmentSlugs.map((slug) => {
                    const dept = DEPARTMENTS.find((d) => d.slug === slug);
                    if (!dept) return null;
                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => onNavigate({ page: 'department-detail', slug })}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] hover:text-[#856108] transition-colors"
                      >
                        <span>{dept.shortCode} Department</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Undergraduate / Postgraduate Degree Directory */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                  Verified Degree Programs
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Select a track to explore curriculum highlights, eligibility, and syllabus
                  resources.
                </p>
              </div>
              <div
                role="tablist"
                aria-label="Program level filter"
                className="inline-flex items-center p-1 bg-slate-100 rounded-lg shrink-0 self-start"
              >
                {(['Undergraduate', 'Postgraduate'] as const).map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={programTab === tab}
                    onClick={() => setProgramTab(tab)}
                    className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      programTab === tab
                        ? 'bg-[#0B1F3A] text-white'
                        : 'text-slate-600 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPrograms.map((program) => (
                <button
                  key={program.slug}
                  type="button"
                  onClick={() => onNavigate({ page: 'program-detail', slug: program.slug })}
                  className="text-left p-5 rounded-lg border border-slate-200 hover:border-[#0B1F3A] hover:bg-slate-50/70 transition-colors flex items-start justify-between gap-4 group"
                >
                  <div>
                    <div className="text-xs text-slate-500">
                      <span>{program.facultyName}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-[#856108] font-medium">{program.level}</span>
                    </div>
                    <h4 className="font-serif text-lg font-semibold text-[#0B1F3A] mt-1 group-hover:text-[#132E54]">
                      {program.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1.5">{program.departmentName}</p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 group-hover:text-[#0B1F3A] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Admission Announcement Banner */}
      <section className="py-14 bg-[#0B1F3A] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#D8B44A] tracking-wide">
              Spring & Fall Intake Cycles · Official Admission Portal
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white mt-2 text-balance">
              Begin Your Academic Journey at North East University Bangladesh
            </h2>
            <p className="text-sm sm:text-base text-slate-200 mt-3 leading-relaxed">
              Undergraduate applicants require a minimum GPA of 2.50 in both SSC and HSC (or
              combined GPA 6.00 with at least 2.00 in one exam, or O/A-Level equivalents). Merit
              tuition waivers range from 30% to 100%.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={UNIVERSITY_INFO.admissionPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#061326] bg-[#D8B44A] hover:bg-[#e3c362] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Apply Online</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'admission', subSection: 'requirements' })}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Requirements & Waivers</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Verified Institutional Notices & Profiles */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Verified Reference Notices */}
          <div className="lg:col-span-5">
            <div className="flex items-end justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-[#856108]">
                  Verified Institutional Guides
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mt-1">
                  Reference Notices
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'notices' })}
                className="text-xs font-semibold text-[#0B1F3A] hover:text-[#856108] whitespace-nowrap shrink-0"
              >
                Notices Archive →
              </button>
            </div>

            <div className="divide-y divide-slate-200">
              {verifiedNotices.map((notice) => (
                <button
                  key={notice.id}
                  type="button"
                  onClick={() => onNavigate({ page: 'notice-detail', slug: notice.id })}
                  className="w-full text-left py-4 group block focus-visible:outline-2 focus-visible:outline-[#C59B27]"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums text-[#856108] font-medium">
                      {notice.referenceCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{notice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{notice.dateLabel}</span>
                  </div>
                  <h3 className="font-serif text-base font-semibold text-[#0B1F3A] group-hover:text-[#1C4073] group-hover:underline mt-1.5 leading-snug">
                    {notice.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {notice.summary}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-slate-500">
              For time-sensitive live circulars and exam routines, check{' '}
              <a
                href={UNIVERSITY_INFO.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#856108] hover:underline inline-flex items-center gap-1"
              >
                <span>neub.edu.bd</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              .
            </div>
          </div>

          {/* Institutional Highlights & Profiles */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-[#856108]">University Profiles</p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mt-1">
                  Institutional Spotlights
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'news' })}
                className="text-xs font-semibold text-[#0B1F3A] hover:text-[#856108] whitespace-nowrap shrink-0"
              >
                All Profiles & Dispatch →
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {verifiedNews.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => onNavigate({ page: 'news-detail', slug: article.id })}
                  className="text-left group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#0B1F3A]/50 transition-colors flex flex-col"
                >
                  <MediaFrame
                    src={article.image}
                    alt={article.title}
                    className="h-44 w-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-500">
                        <span className="text-[#856108] font-medium">{article.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{article.dateLabel}</span>
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mt-1.5 leading-snug group-hover:underline">
                        {article.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Campus Life, Student Clubs & Research Resources */}
      <section className="py-16 lg:py-24 bg-[#F8F9FB] border-b border-slate-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <MediaFrame
                src={IMAGES.campusCourtyard}
                alt="NEUB students collaborating on campus courtyard steps in Sylhet"
                className="rounded-xl border border-slate-200 col-span-2 h-60"
              />
              <MediaFrame
                src={IMAGES.cseLab}
                alt="NEUB Computer Science and Robotics Laboratory workstations"
                className="rounded-xl border border-slate-200 h-44"
              />
              <MediaFrame
                src={IMAGES.libraryStudy}
                alt="NEUB Central Library reading hall"
                className="rounded-xl border border-slate-200 h-44"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#856108] tracking-wide">
                  Campus Life & Research Infrastructure
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A] mt-2 text-balance">
                  Eight Student Societies, Modern Computing Labs & Central Library
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed">
                  Students engage across academic societies and cultural clubs—including the NEUB
                  Business Club, NEUB CSE Society, NEUB English Council, NEUB Law Students Forum,
                  Cultural Club, Debating Society, Social Services Club, and student musical band
                  Cosmic Ray—supported by Core i5/i7 laboratories, Arduino/Raspberry Pi hardware
                  benches, and the Central Library.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {STUDENT_CLUBS.slice(0, 6).map((club) => (
                    <div
                      key={club.name}
                      className="bg-white border border-slate-200 rounded-lg px-4 py-3"
                    >
                      <div className="text-xs font-semibold text-[#0B1F3A]">{club.name}</div>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                        {club.department}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'campus-life' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E54] rounded-md transition-colors"
                >
                  <span>Explore Campus Life</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'research' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0B1F3A] border border-slate-300 bg-white hover:bg-slate-50 rounded-md transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#856108]" aria-hidden="true" />
                  <span>Research & Library Resources</span>
                </button>
              </div>
            </div>
          </div>

          {/* Downloadable Academic Resources Bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1F3A]">
                  Downloadable Academic Resources
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Reference outlines and checklists ready for offline review.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'academics', subSection: 'syllabus' })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#856108] hover:underline whitespace-nowrap shrink-0"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Calendar & Syllabus Center</span>
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {DOWNLOADABLE_RESOURCES.map((res) => (
                <a
                  key={res.id}
                  href={res.href}
                  download={res.filename}
                  className="p-4 rounded-lg border border-slate-200 hover:border-[#0B1F3A] hover:bg-slate-50 transition-colors flex flex-col justify-between gap-3 group"
                >
                  <div>
                    <div className="text-xs text-[#856108] font-medium">
                      {res.category} · {res.format}
                    </div>
                    <div className="text-sm font-semibold text-[#0B1F3A] mt-1 leading-snug">
                      {res.title}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] group-hover:text-[#856108]">
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download File</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Academic Environment & Editable Alumni Spotlight Slot */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#856108]">
              Student Experience · Verified Institutional Summary
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A] mt-1.5">
              Learning Environment Across Academic Cohorts
            </h2>
            <p className="text-xs text-slate-500 mt-2">
              This section summarizes verified academic facilities and club structures across NEUB
              schools. Verified, named alumni testimonials may be inserted here once approved by the
              university communications office.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                cohort: 'Engineering & Computing Cohort',
                affiliation: 'Department of CSE (Est. 2012)',
                summary:
                  'Access Core i5/i7 computing laboratories, Arduino and Raspberry Pi hardware prototyping kits, campus Wi-Fi, and coding activities organized through the NEUB CSE Society and NEUB ICT Fest.',
              },
              {
                cohort: 'Business & Legal Studies Cohorts',
                affiliation: 'Schools of Business & Law and Justice',
                summary:
                  'Combine BBA/MBA management coursework and LL.B. (Hons.) / LL.M. legal training with moot court practice, the NEUB Business Club, and the NEUB Law Students Forum.',
              },
              {
                cohort: 'Humanities, Policy & Public Health',
                affiliation: 'Humanities, Development Studies & MPH',
                summary:
                  'Engage in literary criticism, development policy, and public health inquiry supported by the Central Library, NEUB English Council, Debating Society, and Social Services Club.',
              },
            ].map((item) => (
              <div
                key={item.cohort}
                className="bg-[#F8F9FB] border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-5 h-5 text-[#C59B27] mb-3" aria-hidden="true" />
                  <p className="text-sm text-slate-700 leading-relaxed">{item.summary}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200">
                  <div className="text-sm font-semibold text-[#0B1F3A]">{item.cohort}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{item.affiliation}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact Section & Interactive Campus Map */}
      <section className="py-16 lg:py-24 bg-[#F8F9FB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#856108]">Campus Visit & Inquiries</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A] mt-1.5">
                Connect with NEUB in Sylhet
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#856108]" aria-hidden="true" />
                <span>{UNIVERSITY_INFO.address}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#856108]" aria-hidden="true" />
                <span>{UNIVERSITY_INFO.landline}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-[#856108]" aria-hidden="true" />
                <span>{UNIVERSITY_INFO.emailPrimary}</span>
              </span>
            </div>
          </div>

          <InteractiveCampusMap />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-[#0B1F3A] text-white rounded-xl p-6 sm:p-8 space-y-5">
              <GraduationCap className="w-8 h-8 text-[#D8B44A]" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-white">
                Direct University Desks
              </h3>
              <dl className="space-y-4 text-sm">
                <div className="pb-3 border-b border-white/10">
                  <dt className="text-xs text-[#D8B44A]">Campus Address</dt>
                  <dd className="text-slate-100 mt-1">{UNIVERSITY_INFO.address}</dd>
                </div>
                <div className="pb-3 border-b border-white/10">
                  <dt className="text-xs text-[#D8B44A]">Telephone & Mobile</dt>
                  <dd className="text-slate-100 mt-1 tabular-nums">
                    Landline: {UNIVERSITY_INFO.landline}
                    <br />
                    Mobile: {UNIVERSITY_INFO.mobile}
                  </dd>
                </div>
                <div className="pb-3 border-b border-white/10">
                  <dt className="text-xs text-[#D8B44A]">Official Emails</dt>
                  <dd className="text-slate-100 mt-1">
                    General & Admissions: {UNIVERSITY_INFO.emailPrimary}
                    <br />
                    Alternate Desk: {UNIVERSITY_INFO.emailSecondary}
                    <br />
                    Office of the Vice-Chancellor: {UNIVERSITY_INFO.emailVC}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#D8B44A]">Office Hours</dt>
                  <dd className="text-slate-200 mt-1">{UNIVERSITY_INFO.officeHours}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
