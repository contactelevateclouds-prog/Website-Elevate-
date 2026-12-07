import React from 'react';
import { PLATFORM_GROUPS, SERVICES } from '../data/solutionsData';

export const ServicesAndStackSection: React.FC = () => {
  return (
    <>
      {/* Numbered Editorial Services List */}
      <section id="services" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold text-[#088488] mb-2">
              Full-Lifecycle IT Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0F14] text-balance">
              End-to-end engineering from blueprint to managed support
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Every engagement is staffed with senior ERP functional consultants, backend engineers,
              and cloud architects accountable for production stability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-slate-200">
            {SERVICES.map((service, index) => (
              <div
                key={service.number}
                className={`py-8 border-b border-slate-200 ${
                  index % 2 === 0 ? 'md:pr-10 md:border-r' : 'md:pl-10'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <span className="font-mono tabular-nums text-sm font-semibold text-[#088488]">
                    {service.number}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {service.scope}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight text-[#0B0F14] mb-2.5">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Obsidian Platforms & Engineering Stack Directory */}
      <section className="py-20 bg-[#0B0F14] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-[#2DD4BF] mb-2">
                Supported Ecosystem
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white text-balance">
                Platforms and stacks we build on
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed tracking-[0.01em]">
                Proven enterprise ERP and CRM cores paired with modern cloud-native engineering frameworks.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {PLATFORM_GROUPS.map((group) => (
                <div key={group.category} className="border-t border-white/15 pt-5">
                  <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
                    {group.category}
                  </h3>
                  <ul className="space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-slate-300 py-1.5 border-b border-white/10 last:border-b-0"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
