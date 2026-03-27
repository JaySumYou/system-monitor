'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Gauge,
  Cpu,
  MemoryStick,
  HardDrive,
  Wifi,
  List,
  Anchor,
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: Gauge },
  { href: '/cpu', label: 'CPU', icon: Cpu },
  { href: '/memory', label: 'Memory', icon: MemoryStick },
  { href: '/disk', label: 'Disk', icon: HardDrive },
  { href: '/network', label: 'Network', icon: Wifi },
  { href: '/processes', label: 'Processes', icon: List },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="w-[220px] min-w-[220px] h-full bg-monitor-sidebar-bg backdrop-blur-2xl border-r border-monitor-border p-4 flex flex-col gap-1 relative overflow-hidden">
      {/* Subtle wave decoration */}
      <svg className="absolute bottom-0 left-0 right-0 h-24 opacity-[0.04] pointer-events-none" preserveAspectRatio="none" viewBox="0 0 220 100">
        <path d="M0,50 C40,35 80,65 120,50 C160,35 200,65 220,50 L220,100 L0,100 Z" fill="var(--ocean-teal)" />
        <path d="M0,60 C50,45 90,75 130,60 C170,45 210,75 220,60 L220,100 L0,100 Z" fill="var(--ocean-400)" />
      </svg>

      {/* Logo area */}
      <div className="flex items-center gap-2.5 px-3 mb-3">
        <div className="p-1.5 rounded-lg bg-gradient-to-br from-ocean-teal to-ocean-500 shadow-md">
          <Anchor className="w-4 h-4 text-white" />
        </div>
        <span className="text-[13px] font-bold gradient-text-ocean">Monitor</span>
      </div>

      <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-monitor-text-secondary/50 px-3 mb-2">
        System
      </div>

      {navItems.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;

        return (
          <Link key={item.href} href={item.href}>
            <motion.div
              className={`sidebar-item-glow ${isActive ? 'active' : ''} relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 ${
                isActive
                  ? 'text-ocean-teal'
                  : 'text-monitor-text-secondary hover:text-monitor-text hover:bg-monitor-surface-hover'
              }`}
              whileTap={{ scale: 0.97 }}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-monitor-sidebar-active rounded-xl"
                  style={{ boxShadow: '0 0 20px rgba(6, 182, 212, 0.08)' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <div className={`relative z-10 p-1 rounded-lg ${
                isActive ? 'bg-ocean-teal/10' : ''
              }`}>
                <Icon className="w-[18px] h-[18px]" />
              </div>
              <span className="relative z-10">{item.label}</span>
            </motion.div>
          </Link>
        );
      })}

      <div className="mt-auto px-3 pb-2 relative z-10">
        <div className="h-px bg-monitor-border mb-3" />
        <div className="text-[10px] text-monitor-text-secondary/30 font-medium">
          v1.0 &middot; Ocean Theme
        </div>
      </div>
    </nav>
  );
}
