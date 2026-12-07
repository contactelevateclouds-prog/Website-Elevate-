import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ElevateLogo } from './ElevateLogo';

interface NavbarProps {
  onSelectSolution?: (solution: string) => void;
}

const NAV_LINKS = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Case Studies', href: '#cases' },
];

export const Navbar: React.FC<NavbarProps> = ({ onSelectSolution }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleBookDemo = () => {
    if (onSelectSolution) {
      onSelectSolution('ERP Implementation');
    }
    setMobileOpen(false);
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean Brand Wordmark */}
        <a
          href="#top"
          aria-label="Elevateclouds Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#088488] rounded-md"
        >
          <ElevateLogo variant="light" />
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-[#088488] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#088488] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (plus mobile menu toggle on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleBookDemo}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#088488] hover:bg-[#066669] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#088488] focus-visible:ring-offset-2"
          >
            Schedule Demo
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-900 hover:bg-slate-100 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#088488]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center px-3 text-base font-medium text-slate-700 hover:text-[#088488] hover:bg-slate-50 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleBookDemo}
              className="mt-2 min-h-[44px] w-full flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#088488] hover:bg-[#066669] rounded-lg transition-colors cursor-pointer"
            >
              Schedule Demo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
