import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PRACTICE_AREAS, PracticeKey } from '../data/solutionsData';
import { ResilientImage } from './ResilientImage';

interface SolutionsSectionProps {
  onSelectSolutionForInquiry: (solutionOption: string) => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({
  onSelectSolutionForInquiry,
}) => {
  const [activeKey, setActiveKey] = useState<PracticeKey>('erp');
  const activePractice = PRACTICE_AREAS.find((p) => p.key === activeKey) ?? PRACTICE_AREAS[0];

  const handleRequestModule = (option: string) => {
    onSelectSolutionForInquiry(option);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="solutions" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#088488] mb-2">
              Core Practice Areas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0F14] text-balance">
              Tailored ERP, CRM, and Custom Engineering
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {activePractice.description}
            </p>
          </div>

          {/* Interactive Practice Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Solution Practice Areas"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-slate-200/75 rounded-lg self-start lg:self-auto"
          >
            {PRACTICE_AREAS.map((practice) => {
              const isSelected = practice.key === activeKey;
              return (
                <button
                  key={practice.key}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveKey(practice.key)}
                  className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#088488] ${
                    isSelected
                      ? 'bg-white text-[#0B0F14] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B0F14]'
                  }`}
                >
                  {practice.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          role="tabpanel"
          aria-label={activePractice.label}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Marquee Bento Card (col-span-7) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between">
            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900 relative">
              <ResilientImage
                src={activePractice.imageSrc}
                alt={activePractice.imageAlt}
                fallbackTitle={activePractice.featured.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/80 via-[#0B0F14]/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <p className="text-xs font-medium text-teal-300">
                  {activePractice.label} · Flagship Architecture
                </p>
                <p className="mt-1 text-sm text-slate-200">{activePractice.imageCaption}</p>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B0F14]">
                  {activePractice.featured.title}
                </h3>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {activePractice.featured.summary}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {activePractice.featured.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#088488] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block text-xs text-slate-500">Measured Client Impact</span>
                  <span className="font-mono tabular-nums text-base font-bold text-[#088488]">
                    {activePractice.featured.outcomeMetric}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleRequestModule(activePractice.featured.inquiryOption)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#088488] hover:bg-[#066669] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#088488]"
                >
                  Scope This Solution
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Supporting Bento Cards (col-span-5 stacked) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {activePractice.supporting.map((mod) => (
              <div
                key={mod.id}
                className="flex-1 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-2">
                    {activePractice.label} · Module
                  </p>
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#0B0F14]">
                    {mod.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {mod.summary}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {mod.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#088488] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
                  <span className="font-mono tabular-nums text-xs font-semibold text-slate-700">
                    {mod.outcomeMetric}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRequestModule(mod.inquiryOption)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#088488] hover:text-[#066669] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#088488] rounded-sm"
                  >
                    Request Demo
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
