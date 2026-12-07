import React from 'react';
import { ElevateLogo } from './ElevateLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B0F14] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-5">
            <a href="#top" aria-label="Back to top" className="inline-flex items-center">
              <ElevateLogo variant="dark" />
            </a>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              Enterprise ERP, CRM, and custom software engineering partner helping growing
              organizations unify operations, automate workflows, and scale reliably in the cloud.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-semibold text-white mb-4">Solutions</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#solutions" className="hover:text-[#2DD4BF] transition-colors">
                  Enterprise ERP
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-[#2DD4BF] transition-colors">
                  CRM &amp; Sales Ops
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-[#2DD4BF] transition-colors">
                  Custom Software
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-[#2DD4BF] transition-colors">
                  Cloud &amp; DevOps
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#services" className="hover:text-[#2DD4BF] transition-colors">
                  Implementation &amp; Rollout
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#2DD4BF] transition-colors">
                  API &amp; Middleware Sync
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#2DD4BF] transition-colors">
                  Data Migration &amp; Cleansing
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#2DD4BF] transition-colors">
                  24/7 Managed Support
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#process" className="hover:text-[#2DD4BF] transition-colors">
                  Delivery Process
                </a>
              </li>
              <li>
                <a href="#cases" className="hover:text-[#2DD4BF] transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#2DD4BF] transition-colors">
                  Schedule Demo
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Elevateclouds IT Solutions. All rights reserved.</p>
          <p>Enterprise ERP · CRM Automation · Cloud Engineering</p>
        </div>
      </div>
    </footer>
  );
};
