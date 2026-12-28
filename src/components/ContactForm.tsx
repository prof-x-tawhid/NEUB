import React, { useState } from 'react';
import { Check, Copy, Info, Mail, Send } from 'lucide-react';
import { UNIVERSITY_INFO } from '../data/universityData';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const INITIAL_STATE: FormState = {
  fullName: '',
  email: '',
  phone: '',
  inquiryType: 'Undergraduate Admission',
  message: '',
};

export const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedInquiry, setPreparedInquiry] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (form.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid contact number (7–20 digits).';
    }
    if (form.message.trim().length < 15) {
      next.message = 'Please enter an inquiry message of at least 15 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setPreparedInquiry({ ...form });
      setCopied(false);
    }
  };

  const buildEmailBody = (data: FormState) =>
    `Full Name: ${data.fullName}\nReply Email: ${data.email}\nPhone: ${
      data.phone || 'Not provided'
    }\nTopic: ${data.inquiryType}\n\nMessage:\n${data.message}`;

  const handleCopy = async () => {
    if (!preparedInquiry || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(buildEmailBody(preparedInquiry));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (preparedInquiry) {
    const mailtoHref = `mailto:${UNIVERSITY_INFO.emailPrimary}?subject=${encodeURIComponent(
      `[NEUB Inquiry] ${preparedInquiry.inquiryType} — ${preparedInquiry.fullName}`
    )}&body=${encodeURIComponent(buildEmailBody(preparedInquiry))}`;

    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <Info className="w-6 h-6 text-[#856108] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold text-[#856108]">
                Not Sent Automatically · Static Portal Notice
              </p>
              <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-0.5">
                Inquiry Validated Locally — Ready to Send via Email
              </h3>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              This website runs as a static frontend portal without a live backend mail server, so{' '}
              <strong className="text-[#0B1F3A]">your message has not been transmitted yet</strong>.
              Use your email application below to send the formatted inquiry directly to{' '}
              <span className="font-semibold text-[#0B1F3A]">{UNIVERSITY_INFO.emailPrimary}</span>,
              or contact the campus office by telephone at{' '}
              <span className="tabular-nums font-medium">{UNIVERSITY_INFO.mobile}</span>.
            </p>

            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 whitespace-pre-line font-mono">
              {buildEmailBody(preparedInquiry)}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E54] rounded-md transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D8B44A]" aria-hidden="true" />
                <span>Open in Email App ({UNIVERSITY_INFO.emailPrimary})</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] border border-slate-300 hover:bg-slate-50 rounded-md transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Copied Inquiry</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setPreparedInquiry(null)}
                className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-[#0B1F3A] rounded-md"
              >
                Edit Message
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
          Prepare an Institutional Inquiry
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Validates your message locally and prepares an email addressed to{' '}
          <span className="font-medium text-slate-700">{UNIVERSITY_INFO.emailPrimary}</span> (no
          backend server submission is performed on this static site).
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="neub-fullname"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Full Name <span className="text-rose-700">*</span>
          </label>
          <input
            id="neub-fullname"
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            aria-invalid={Boolean(errors.fullName)}
            placeholder="Your full name"
            className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B27]/50 ${
              errors.fullName ? 'border-rose-600' : 'border-slate-300 focus:border-[#0B1F3A]'
            }`}
          />
          {errors.fullName && (
            <p className="text-xs text-rose-700 mt-1" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="neub-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Email Address <span className="text-rose-700">*</span>
          </label>
          <input
            id="neub-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            placeholder="name@example.com"
            className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B27]/50 ${
              errors.email ? 'border-rose-600' : 'border-slate-300 focus:border-[#0B1F3A]'
            }`}
          />
          {errors.email && (
            <p className="text-xs text-rose-700 mt-1" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="neub-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Phone Number (Optional)
          </label>
          <input
            id="neub-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            placeholder="+880 1XXX-XXXXXX"
            className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#C59B27]/50 ${
              errors.phone ? 'border-rose-600' : 'border-slate-300 focus:border-[#0B1F3A]'
            }`}
          />
          {errors.phone && (
            <p className="text-xs text-rose-700 mt-1" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="neub-topic" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Department / Office
          </label>
          <select
            id="neub-topic"
            value={form.inquiryType}
            onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white focus:outline-none focus:border-[#0B1F3A] focus:ring-2 focus:ring-[#C59B27]/50"
          >
            <option>Undergraduate Admission</option>
            <option>Postgraduate Admission</option>
            <option>Scholarships & Tuition Waivers</option>
            <option>Office of the Registrar</option>
            <option>Department of CSE</option>
            <option>School of Business</option>
            <option>School of Law and Justice</option>
            <option>General Campus Inquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="neub-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
          Message <span className="text-rose-700">*</span>
        </label>
        <textarea
          id="neub-message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          placeholder="Describe your academic program question, admission query, or campus visit request..."
          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B27]/50 ${
            errors.message ? 'border-rose-600' : 'border-slate-300 focus:border-[#0B1F3A]'
          }`}
        />
        {errors.message && (
          <p className="text-xs text-rose-700 mt-1" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E54] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
      >
        <Send className="w-4 h-4 text-[#D8B44A]" aria-hidden="true" />
        <span>Prepare Email Inquiry</span>
      </button>
    </form>
  );
};
