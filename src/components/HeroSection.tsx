import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onScheduleClick: () => void;
}

const HERO_METRICS = [
  {
    value: '150+',
    label: 'ERP & CRM Deployments',
    detail: 'Across manufacturing, retail & services',
  },
  {
    value: '99.9%',
    label: 'Cloud Production SLA',
    detail: 'Multi-region AWS & Azure deployments',
  },
  {
    value: '40%',
    label: 'Faster Order-to-Cash',
    detail: 'Measured across audited cutovers',
  },
  {
    value: '24h',
    label: 'Architecture Response',
    detail: 'Direct senior engineer scoping',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onScheduleClick }) => {
  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-20 lg:pb-16">
        {/* Split Hero Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#088488] tracking-normal mb-4">
              Enterprise ERP · CRM Automation · Custom Software Engineering
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold tracking-tight text-[#0B0F14] leading-[1.08] text-balance mb-6">
              Unify operations and scale with{' '}
              <span className="text-[#088488]">Elevateclouds</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
              We architect, customize, and deploy production-grade ERP systems, structured CRM
              pipelines, and custom cloud middleware—connecting finance, supply chain, and customer
              revenue in a single source of truth.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#088488] hover:bg-[#066669] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#088488] focus-visible:ring-offset-2"
              >
                Schedule Discovery Call
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#solutions"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#0B0F14] bg-white border border-slate-300 hover:border-[#0B0F14] hover:bg-slate-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#088488]"
              >
                Explore Solutions
              </a>
            </div>
          </div>

          {/* Right Column: Dominant Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
              <ResilientImage
                src="/src/assets/images/hero_enterprise_ops_1796659066246.jpg"
                alt="Elevateclouds enterprise software architects reviewing system topology in modern glass office"
                fallbackTitle="Elevateclouds Enterprise Engineering Headquarters"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/85 via-[#0B0F14]/25 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
                <p className="text-xs font-medium text-teal-300 mb-1">
                  Odoo · SAP Business One · Dynamics 365 · Salesforce · Custom Cloud
                </p>
                <p className="font-display text-lg sm:text-xl font-bold tracking-tight leading-snug max-w-md">
                  One engineering partner from functional blueprint through 24/7 production support.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-mono tabular-nums text-3xl font-bold tracking-tight text-[#0B0F14]">
                {metric.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-slate-900">
                {metric.label}
              </span>
              <span className="mt-0.5 text-sm text-slate-500">
                {metric.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
