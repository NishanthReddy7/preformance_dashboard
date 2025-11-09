'use client';

import React, { useRef, useState, useMemo } from 'react';
import { DataPoint } from '@/lib/types';

const ROW_HEIGHT = 35;
const VISIBLE_ROWS = 15;
const TABLE_HEIGHT = ROW_HEIGHT * VISIBLE_ROWS;

export function DataTable({ data }: { data: DataPoint[] }) {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalHeight = data.length * ROW_HEIGHT;
  const startIndex = Math.floor(scrollTop / ROW_HEIGHT);
  const endIndex = Math.min(data.length - 1, startIndex + VISIBLE_ROWS + 5);

  const visibleData = useMemo(() => {
      return data.slice(startIndex, endIndex + 1).map((item, index) => ({
          ...item,
          virtualIndex: startIndex + index
      }));
  }, [data, startIndex, endIndex]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  return (
    <div className="border rounded-md overflow-hidden dark:border-zinc-700">
        <div className="grid grid-cols-3 bg-zinc-100 dark:bg-zinc-800 p-2 font-semibold text-sm sticky top-0 z-10">
            <div>Time</div>
            <div>Category</div>
            <div className="text-right">Value</div>
        </div>
        <div 
            ref={containerRef}
            className="overflow-auto relative"
            style={{ height: `${TABLE_HEIGHT}px` }}
            onScroll={handleScroll}
        >
            <div style={{ height: `${totalHeight}px`, position: 'relative' }}>
                {visibleData.map((point) => (
                    <div 
                        key={point.timestamp}
                        className="absolute w-full grid grid-cols-3 p-2 text-sm border-b dark:border-zinc-800 items-center"
                        style={{ top: `${point.virtualIndex * ROW_HEIGHT}px`, height: `${ROW_HEIGHT}px` }}
                    >
                        {/* FIXED: added suppressHydrationWarning to ignore server/client time mismatch */}
                        <div className="truncate" suppressHydrationWarning>
                            {new Date(point.timestamp).toLocaleTimeString()}
                        </div>
                        <div className="truncate">{point.category}</div>
                        <div className="text-right font-mono">{point.value.toFixed(2)}</div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
}