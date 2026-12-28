import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { UNIVERSITY_INFO } from '../data/universityData';
import { RouteState } from '../types/navigation';
import { ContactForm } from '../components/ContactForm';
import { InteractiveCampusMap } from '../components/InteractiveCampusMap';
import { PageHeader } from '../components/PageHeader';

interface ContactPageProps {
  onNavigate: (route: RouteState) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        kicker="Contact & Campus Map"
        title="Connect with North East University Bangladesh"
        subtitle="Visit our campus at Telihaor, Sheikhghat, Sylhet-3100 or reach our admission and administrative desks directly."
        breadcrumbs={[{ label: 'Contact' }]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="border border-slate-200 rounded-xl p-6 bg-white">
            <MapPin className="w-5 h-5 text-[#856108] mb-3" aria-hidden="true" />
            <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">Campus Location</h2>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
              {UNIVERSITY_INFO.address}
            </p>
          </div>
          <div className="border border-slate-200 rounded-xl p-6 bg-white">
            <Phone className="w-5 h-5 text-[#856108] mb-3" aria-hidden="true" />
            <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">Telephone & Mobile</h2>
            <p className="text-sm text-slate-600 mt-1.5 tabular-nums leading-relaxed">
              Landline: {UNIVERSITY_INFO.landline}
              <br />
              Mobile: {UNIVERSITY_INFO.mobile}
            </p>
          </div>
          <div className="border border-slate-200 rounded-xl p-6 bg-white">
            <Mail className="w-5 h-5 text-[#856108] mb-3" aria-hidden="true" />
            <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">Official Emails</h2>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
              {UNIVERSITY_INFO.emailPrimary}
              <br />
              {UNIVERSITY_INFO.emailSecondary}
              <br />
              VC Office: {UNIVERSITY_INFO.emailVC}
            </p>
          </div>
          <div className="border border-slate-200 rounded-xl p-6 bg-white">
            <Clock className="w-5 h-5 text-[#856108] mb-3" aria-hidden="true" />
            <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">Official Portals</h2>
            <div className="mt-2 space-y-1.5 text-sm">
              <a
                href={UNIVERSITY_INFO.admissionPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-[#856108] font-semibold hover:underline"
              >
                <span>Admission Portal</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={UNIVERSITY_INFO.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-[#0B1F3A] hover:underline"
              >
                <span>www.neub.edu.bd</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <InteractiveCampusMap />

        <div className="max-w-3xl">
          <ContactForm />
        </div>
      </div>
    </div>
  );
};
