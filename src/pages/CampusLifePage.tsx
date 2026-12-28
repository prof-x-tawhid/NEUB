import React from 'react';
import { Music, Users } from 'lucide-react';
import { IMAGES, STUDENT_CLUBS } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { MediaFrame } from '../components/MediaFrame';
import { PageHeader } from '../components/PageHeader';

interface CampusLifePageProps {
  onNavigate: (route: RouteState) => void;
}

export const CampusLifePage: React.FC<CampusLifePageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        kicker="Campus Life · Sylhet"
        title="Student Societies, Culture & Co-Curricular Life"
        subtitle="Eight active academic, cultural, debating, social service, and musical organizations shaping student community at North East University Bangladesh."
        breadcrumbs={[{ label: 'Campus Life' }]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <MediaFrame
              src={IMAGES.campusCourtyard}
              alt="NEUB students collaborating outdoors on campus steps"
              className="rounded-xl border border-slate-200 h-80 sm:h-96"
              caption="Students gathering across the shaded walkways and courtyard at Telihaor campus."
            />
          </div>
          <div className="lg:col-span-5 space-y-4">
            <Users className="w-8 h-8 text-[#856108]" aria-hidden="true" />
            <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
              Learning Beyond the Classroom
            </h2>
            <p className="text-slate-600 text-[15px] leading-relaxed">
              NEUB encourages well-rounded intellectual, civic, and artistic growth. Students run
              technical coding fests, parliamentary debates, moot court rounds, cultural evenings,
              and community outreach campaigns across Sylhet.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-slate-600">
              <Music className="w-4 h-4 text-[#856108]" aria-hidden="true" />
              <span>Featuring student musical ensemble Cosmic Ray & 7 chartered clubs</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mb-6">
            Registered Student Clubs & Organizations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {STUDENT_CLUBS.map((club, idx) => (
              <div
                key={club.name}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono tabular-nums text-[#856108]">0{idx + 1}</div>
                  <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mt-1.5">
                    {club.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{club.focus}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                  {club.department}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
