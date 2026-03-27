'use client';

import { ArrowDown, ArrowUp } from 'lucide-react';
import { formatBytesPerSec } from '@/lib/formatters';

interface SpeedIndicatorProps {
  rxPerSec: number;
  txPerSec: number;
}

export function SpeedIndicator({ rxPerSec, txPerSec }: SpeedIndicatorProps) {
  return (
    <div className="flex gap-6">
      <div className="flex items-center gap-2.5">
        <div className="p-1.5 rounded-lg bg-gauge-blue/10">
          <ArrowDown className="w-3.5 h-3.5 text-gauge-blue" />
        </div>
        <div>
          <div className="text-[14px] font-bold tabular-nums text-monitor-text">
            {formatBytesPerSec(rxPerSec)}
          </div>
          <div className="text-[10px] text-monitor-text-secondary">Download</div>
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <div className="p-1.5 rounded-lg bg-gauge-purple/10">
          <ArrowUp className="w-3.5 h-3.5 text-gauge-purple" />
        </div>
        <div>
          <div className="text-[14px] font-bold tabular-nums text-monitor-text">
            {formatBytesPerSec(txPerSec)}
          </div>
          <div className="text-[10px] text-monitor-text-secondary">Upload</div>
        </div>
      </div>
    </div>
  );
}
