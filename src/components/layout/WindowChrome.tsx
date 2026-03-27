'use client';

import { ThemeToggle } from '../theme/ThemeToggle';

export function WindowChrome() {
  return (
    <div
      className="h-12 flex items-center px-5 border-b sticky top-0 z-50 relative overflow-hidden"
      style={{
        background: 'var(--monitor-sidebar-bg)',
        backdropFilter: 'blur(30px) saturate(200%)',
        WebkitBackdropFilter: 'blur(30px) saturate(200%)',
        borderColor: 'var(--monitor-border)',
      }}
    >
      {/* Subtle wave line in header */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none" preserveAspectRatio="none">
        <path d="M0,24 C120,18 240,30 360,24 C480,18 600,30 720,24 C840,18 960,30 1080,24 C1200,18 1320,30 1440,24" stroke="var(--ocean-teal)" strokeWidth="1" fill="none" />
        <path d="M0,28 C100,22 220,34 340,28 C460,22 580,34 700,28 C820,22 940,34 1060,28 C1180,22 1300,34 1440,28" stroke="var(--ocean-light)" strokeWidth="0.5" fill="none" />
      </svg>

      {/* Traffic lights */}
      <div className="flex items-center gap-[7px] group relative z-10">
        <div className="w-[13px] h-[13px] rounded-full bg-[#ff5f57] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.15),0_0_4px_rgba(255,95,87,0.3)] group-hover:shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.15),0_0_8px_rgba(255,95,87,0.5)] transition-all cursor-pointer" />
        <div className="w-[13px] h-[13px] rounded-full bg-[#febc2e] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.15),0_0_4px_rgba(254,188,46,0.3)] group-hover:shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.15),0_0_8px_rgba(254,188,46,0.5)] transition-all cursor-pointer" />
        <div className="w-[13px] h-[13px] rounded-full bg-[#28c840] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.15),0_0_4px_rgba(40,200,64,0.3)] group-hover:shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.15),0_0_8px_rgba(40,200,64,0.5)] transition-all cursor-pointer" />
      </div>

      {/* Title */}
      <div className="flex-1 text-center relative z-10">
        <span className="text-[13px] font-semibold gradient-text-ocean tracking-wide">
          System Monitor
        </span>
      </div>

      {/* Theme toggle */}
      <div className="relative z-10">
        <ThemeToggle />
      </div>
    </div>
  );
}
