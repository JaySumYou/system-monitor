'use client';

import { useState, useMemo } from 'react';
import { useSystemData } from '@/hooks/useSystemData';
import { GlassCard } from '@/components/cards/GlassCard';
import { PageTransition } from '@/components/layout/PageTransition';
import { formatBytes } from '@/lib/formatters';
import type { ProcessesData } from '@/types/system';
import { Search, ChevronUp, ChevronDown, Activity, Cpu, MemoryStick } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type SortKey = 'cpu' | 'memory' | 'memRss' | 'pid' | 'name';
type SortDir = 'asc' | 'desc';

export default function ProcessesPage() {
  const { data, loading } = useSystemData<ProcessesData>('processes', 3000);
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('cpu');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const sorted = useMemo(() => {
    if (!data) return [];
    let list = [...data.list];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || String(p.pid).includes(q));
    }

    list.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string' && typeof bv === 'string') {
        return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortDir === 'asc' ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });

    return list;
  }, [data, search, sortKey, sortDir]);

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return null;
    return sortDir === 'asc' ? (
      <ChevronUp className="w-3 h-3 inline ml-0.5" />
    ) : (
      <ChevronDown className="w-3 h-3 inline ml-0.5" />
    );
  };

  if (loading || !data) {
    return (
      <PageTransition>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="w-10 h-10 spinner" />
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[22px] font-extrabold gradient-text-ocean inline-block">Processes</h1>
            <div className="flex gap-4 mt-1">
              <div className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-monitor-text-secondary" />
                <span className="text-[12px] text-monitor-text-secondary">{data.all} total</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-gauge-green status-dot-active" />
                <span className="text-[12px] text-gauge-green">{data.running} running</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-monitor-text-secondary" />
                <span className="text-[12px] text-monitor-text-secondary">{data.sleeping} sleeping</span>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-monitor-text-secondary" />
            <input
              type="text"
              placeholder="Search processes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2.5 text-[13px] rounded-xl border border-monitor-border bg-monitor-surface backdrop-blur-xl text-monitor-text placeholder:text-monitor-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-gauge-blue/20 focus:border-gauge-blue/30 w-72 transition-all"
            />
          </div>
        </div>

        {/* Table */}
        <GlassCard>
          <div className="overflow-x-auto -mx-1">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-monitor-border">
                  {[
                    { key: 'pid' as SortKey, label: 'PID', width: 'w-16' },
                    { key: 'name' as SortKey, label: 'Process', width: '' },
                    { key: 'cpu' as SortKey, label: 'CPU', width: 'w-20' },
                    { key: 'memory' as SortKey, label: 'MEM', width: 'w-20' },
                    { key: 'memRss' as SortKey, label: 'RSS', width: 'w-24' },
                  ].map(({ key, label, width }) => (
                    <th
                      key={key}
                      className={`text-left text-[10px] font-semibold text-monitor-text-secondary uppercase tracking-[0.08em] py-2.5 px-3 cursor-pointer hover:text-monitor-text transition-colors select-none ${width}`}
                      onClick={() => toggleSort(key)}
                    >
                      {label}
                      <SortIcon col={key} />
                    </th>
                  ))}
                  <th className="text-left text-[10px] font-semibold text-monitor-text-secondary uppercase tracking-[0.08em] py-2.5 px-3 w-24">User</th>
                  <th className="text-left text-[10px] font-semibold text-monitor-text-secondary uppercase tracking-[0.08em] py-2.5 px-3 w-20">State</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="popLayout">
                  {sorted.map((proc) => (
                    <motion.tr
                      key={proc.pid}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="process-row border-b border-monitor-border/30"
                    >
                      <td className="py-2 px-3 text-monitor-text-secondary tabular-nums text-[12px]">{proc.pid}</td>
                      <td className="py-2 px-3 font-medium text-monitor-text truncate max-w-[220px]">{proc.name}</td>
                      <td className="py-2 px-3 tabular-nums text-right">
                        <span className={`inline-flex items-center gap-1 ${
                          proc.cpu > 50 ? 'text-gauge-red font-semibold' : proc.cpu > 10 ? 'text-gauge-orange font-medium' : 'text-monitor-text'
                        }`}>
                          {proc.cpu > 50 && <Cpu className="w-3 h-3" />}
                          {proc.cpu.toFixed(1)}
                        </span>
                      </td>
                      <td className="py-2 px-3 tabular-nums text-right">
                        <span className={proc.memory > 5 ? 'text-gauge-purple font-medium' : 'text-monitor-text'}>
                          {proc.memory.toFixed(1)}
                        </span>
                      </td>
                      <td className="py-2 px-3 tabular-nums text-right text-monitor-text-secondary text-[12px]">{formatBytes(proc.memRss * 1024)}</td>
                      <td className="py-2 px-3 text-monitor-text-secondary text-[12px] truncate max-w-[100px]">{proc.user}</td>
                      <td className="py-2 px-3">
                        <span className="inline-flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            proc.state === 'running' ? 'bg-gauge-green status-dot-active' : 'bg-monitor-text-secondary/30'
                          }`} />
                          <span className="text-[12px] text-monitor-text-secondary">{proc.state}</span>
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
