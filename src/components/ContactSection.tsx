import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Globe, Mail, Phone } from 'lucide-react';

interface ContactSectionProps {
  preselectedSolution: string;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

const SOLUTION_OPTIONS = [
  'ERP Implementation',
  'CRM Solution',
  'Custom Software',
  'Cloud & Integration',
  'Managed Support',
];

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedSolution }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    service: preselectedSolution || '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedSolution) {
      setForm((prev) => ({ ...prev, service: preselectedSolution }));
    }
  }, [preselectedSolution]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your work email.';
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.service) {
      nextErrors.service = 'Please select a primary solution area.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief summary of your requirements (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRecord({ ...form });
    setForm({
      name: '',
      email: '',
      company: '',
      service: '',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#088488] mb-2">
              Project Scoping
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0B0F14] text-balance">
              Schedule an ERP, CRM, or engineering consultation
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Share your current software stack, team size, and operational bottlenecks. A senior
              solution architect will respond within one business day with a tailored technical demo.
            </p>

            <div className="mt-8 space-y-5 pt-8 border-t border-slate-200">
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#088488] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#0B0F14]">Direct Architecture Desk</p>
                  <a
                    href="mailto:solutions@elevateclouds.com"
                    className="text-sm text-slate-600 hover:text-[#088488] transition-colors"
                  >
                    solutions@elevateclouds.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#088488] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#0B0F14]">Advisory Line</p>
                  <p className="text-sm text-slate-600 font-mono tabular-nums">
                    +91 (022) 4890-4567 · Mon–Sat, 9 AM – 7 PM IST
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Globe className="w-5 h-5 text-[#088488] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#0B0F14]">Delivery Regions</p>
                  <p className="text-sm text-slate-600">
                    India · Middle East · United Kingdom · North America
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            {submittedRecord ? (
              <div role="status" className="py-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#088488] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0B0F14]">
                      Consultation Request Received
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Thank you, <span className="font-semibold text-[#0B0F14]">{submittedRecord.name}</span>.
                      Our solution engineering desk has logged your inquiry for{' '}
                      <span className="font-semibold text-[#0B0F14]">{submittedRecord.service}</span> and
                      will reach out to <span className="font-semibold text-[#0B0F14]">{submittedRecord.email}</span> within
                      24 business hours.
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    {submittedRecord.company ? `Organization: ${submittedRecord.company}` : 'Elevateclouds Advisory'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-4 py-2 text-sm font-semibold text-[#088488] border border-slate-200 hover:border-[#088488] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Rohan Kulkarni"
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B0F14] bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#088488] focus:ring-2 focus:ring-[#088488]/20"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="rohan@company.com"
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B0F14] bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#088488] focus:ring-2 focus:ring-[#088488]/20"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Company Name
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Meridian Precision Ltd."
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B0F14] bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#088488] focus:ring-2 focus:ring-[#088488]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Interested Solution *
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => {
                        setForm({ ...form, service: e.target.value });
                        if (errors.service) setErrors({ ...errors, service: undefined });
                      }}
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B0F14] bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#088488] focus:ring-2 focus:ring-[#088488]/20"
                    >
                      <option value="">Select a solution...</option>
                      {SOLUTION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Project Scope &amp; Objectives *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Outline your current ERP/CRM tools, number of users, and key workflows you want to automate..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#0B0F14] bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#088488] focus:ring-2 focus:ring-[#088488]/20"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#088488] hover:bg-[#066669] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#088488] focus-visible:ring-offset-2"
                >
                  Request Free Architecture Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
