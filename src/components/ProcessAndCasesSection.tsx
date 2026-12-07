import React from 'react';
import { CASE_STUDIES, PROCESS_PHASES } from '../data/solutionsData';

export const ProcessAndCasesSection: React.FC = () => {
  return (
    <>
      {/* 4-Step Delivery Framework */}
      <section id="process" className="py-20 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold text-[#088488] mb-2">
              Delivery Methodology
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0F14] text-balance">
              Predictable 4-phase rollout with zero operational blind spots
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_PHASES.map((phase) => (
              <div
                key={phase.step}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 mb-4">
                    <span className="font-mono tabular-nums text-base font-bold text-[#088488]">
                      {phase.step}
                    </span>
                    <span className="font-mono tabular-nums">{phase.duration}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#0B0F14] mb-2.5">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {phase.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies & Executive Proof */}
      <section id="cases" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold text-[#088488] mb-2">
              Verified Outcomes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0F14] text-balance">
              Measurable operational impact across client deployments
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.title}
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-3">
                    {cs.sector} · {cs.location}
                  </p>
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#0B0F14] mb-3">
                    {cs.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {cs.challengeAndSolution}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-200">
                  <p className="font-mono tabular-nums text-2xl font-bold text-[#088488]">
                    {cs.metricValue}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {cs.metricContext}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Attributable Executive Testimonial */}
          <div className="mt-10 bg-white border border-slate-200 rounded-xl p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <blockquote className="lg:col-span-8 font-display text-lg sm:text-xl font-semibold text-[#0B0F14] leading-snug text-balance">
                “Before Elevateclouds, our four plants closed monthly inventory six days late on manual
                spreadsheets. Within 90 days of go-live, our MRP, GST billing, and warehouse dispatch
                ran on a single audited ERP—cutting order fulfillment times by 42%.”
              </blockquote>
              <div className="lg:col-span-4 lg:text-right">
                <p className="font-display text-sm font-bold text-[#0B0F14]">
                  Vikramaditya Rao
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  VP of Operations · Meridian Precision Castings
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
