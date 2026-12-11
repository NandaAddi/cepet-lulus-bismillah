import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  GraduationCap,
  Layers,
  Menu,
  MessageSquareText,
  Microscope,
  Scale,
  BarChart3,
  X,
} from 'lucide-react';
import type { AnalyticsSummary, PageId } from '../types/thesis';
import { THESIS_IDENTITY } from '../data/thesisCore';

interface LayoutProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  analytics: AnalyticsSummary;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{
  id: PageId;
  label: string;
  section: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'home', label: 'Command Center', section: 'Utama', icon: Compass },
  { id: 'overview', label: 'Thesis Overview', section: 'Utama', icon: BookOpen },
  { id: 'chapters', label: 'BAB I–V Modules', section: 'Kurikulum', icon: Layers },
  { id: 'metabody', label: 'METABODY Explorer', section: 'Kurikulum', icon: Microscope },
  { id: 'recall', label: 'Active Recall', section: 'Latihan', icon: GraduationCap },
  { id: 'defense', label: 'Mock Defense', section: 'Latihan', icon: Scale },
  { id: 'tutor', label: 'Ask Your Thesis', section: 'Pendamping', icon: MessageSquareText },
  { id: 'analytics', label: 'Analytics & Audit', section: 'Pendamping', icon: BarChart3 },
];

export const Layout: React.FC<LayoutProps> = ({
  activePage,
  onNavigate,
  analytics,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-[#002147] text-[#F8F7F2]">
      {/* Brand Crest Area */}
      <div className="px-5 pt-7 pb-6 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          {/* Classical academic column SVG emblem — inspired by scholarly architecture, not official Oxford crest */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[#B69A58]"
          >
            <path d="M4 9L16 3L28 9H4Z" stroke="currentColor" strokeWidth="1.6" />
            <path d="M6 12H26" stroke="currentColor" strokeWidth="1.5" />
            <path d="M9 12V24M16 12V24M23 12V24" stroke="currentColor" strokeWidth="1.6" />
            <path d="M5 25H27M4 28H28" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <div className="min-w-0">
            <p className="font-serif text-[13px] font-bold tracking-normal text-white leading-tight whitespace-nowrap">
              {THESIS_IDENTITY.appName}
            </p>
            <p className="text-[11px] text-[#B69A58] mt-0.5 truncate">
              Portal Sidang · UM 2026
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1" aria-label="Navigasi utama">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-left text-sm transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58] ${
                isActive
                  ? 'bg-[#00152E] text-white font-semibold border border-[#B69A58]/50'
                  : 'text-white/80 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive ? 'text-[#B69A58]' : 'text-white/60'
                }`}
              />
              <span className="truncate whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Subtle Real Progress Footer */}
      <div className="px-6 py-5 border-t border-white/10 bg-[#00152E]/70">
        <div className="flex items-center justify-between text-xs text-white/75 mb-2">
          <span>Progres Pemahaman</span>
          <span className="font-mono tabular-nums text-[#B69A58] font-medium">
            {analytics.overallProgress}%
          </span>
        </div>
        <div className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#B69A58] transition-all duration-300"
            style={{ width: `${analytics.overallProgress}%` }}
          />
        </div>
        <p className="text-[11px] text-white/60 mt-3 leading-snug">
          {THESIS_IDENTITY.studentName} · {THESIS_IDENTITY.nim}
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8F7F2] text-[#00152E]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#00152E] sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#00152E]/60"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Tutup menu navigasi"
              className="absolute top-4 right-4 p-2 text-white/80 hover:text-white rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58]"
            >
              <X className="w-5 h-5" />
            </button>
            {renderSidebarContent()}
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Minimal Top Navigation Bar — 3 clean zones */}
        <header className="sticky top-0 z-30 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E7E5DF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
            {/* Zone 1: Brand on Mobile / Scholarly Context on Desktop */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Buka menu navigasi"
                className="lg:hidden p-2 -ml-2 text-[#002147] hover:bg-[#F8F7F2] rounded-md shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58]"
              >
                <Menu className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleSelect('home')}
                className="lg:hidden font-serif text-sm sm:text-base font-bold tracking-tight text-[#002147] truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58] rounded"
              >
                THE THESIS ACADEMY
              </button>
              <button
                type="button"
                onClick={() => handleSelect('home')}
                className="hidden lg:inline-block text-xs font-medium text-[#595959] hover:text-[#002147] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58] rounded"
              >
                S1 Teknologi Pendidikan · UM 2026
              </button>
            </div>

            {/* Zone 2: Concise Quick Links */}
            <nav
              className="hidden md:flex items-center gap-6 text-sm text-[#595959]"
              aria-label="Navigasi cepat"
            >
              {(
                [
                  ['overview', 'Overview'],
                  ['chapters', 'BAB I–V'],
                  ['metabody', 'METABODY'],
                  ['recall', 'Active Recall'],
                  ['tutor', 'Ask Thesis'],
                ] as Array<[PageId, string]>
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58] ${
                    activePage === id
                      ? 'border-[#B69A58] text-[#002147] font-semibold'
                      : 'border-transparent hover:text-[#002147] hover:border-[#E7E5DF]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => handleSelect('defense')}
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium bg-[#002147] text-white rounded-md hover:bg-[#00152E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58]"
              >
                <span className="sm:hidden">Mock Defense</span>
                <span className="hidden sm:inline">Start Mock Defense</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Canvas */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
          {children}
        </main>

        {/* Quiet Academic Footer */}
        <footer className="border-t border-[#E7E5DF] bg-[#FFFFFF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#595959]">
            <p>
              {THESIS_IDENTITY.appName} · Sumber Tunggal: Skripsi {THESIS_IDENTITY.studentName} ({THESIS_IDENTITY.university}, {THESIS_IDENTITY.year})
            </p>
            <p>
              Progres tersimpan lokal (offline-ready) · Tanpa klaim afiliasi resmi Oxford University
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};
