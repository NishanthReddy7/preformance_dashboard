// components/charts/Heatmap.tsx
'use client';
import React, { useRef, useEffect, useMemo } from 'react';
import { DataPoint } from '@/lib/types';
import { useChartRenderer } from '@/hooks/useChartRenderer';

export function Heatmap({ data, height = 300 }: { data: DataPoint[], height?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { canvasRef, width, height: h } = useChartRenderer({ containerRef, height });

  // Process data into a grid for heatmap
  const grid = useMemo(() => {
      if (data.length === 0) return { grid: [], maxCount: 0 };
      
      const xBuckets = 50; // Time slices
      const yBuckets = 20; // Value ranges
      const gridData = Array(xBuckets).fill(0).map(() => Array(yBuckets).fill(0));
      
      const minTime = data[0].timestamp;
      const maxTime = data[data.length - 1].timestamp;
      const timeRange = maxTime - minTime || 1;

      let maxCount = 0;

      for (const point of data) {
          const xIndex = Math.min(xBuckets - 1, Math.floor(((point.timestamp - minTime) / timeRange) * xBuckets));
          // Assume values 0-100 based on generator
          const yIndex = Math.min(yBuckets - 1, Math.floor((point.value / 100) * yBuckets));
          
          if (xIndex >= 0 && yIndex >= 0) {
            gridData[xIndex][yIndex]++;
            maxCount = Math.max(maxCount, gridData[xIndex][yIndex]);
          }
      }
      return { grid: gridData, maxCount };
  }, [data]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d', { alpha: false });
    if (!ctx || width === 0) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, h);

    const cellWidth = width / grid.grid.length;
    const cellHeight = h / grid.grid[0].length;

    for (let x = 0; x < grid.grid.length; x++) {
        for (let y = 0; y < grid.grid[0].length; y++) {
            const count = grid.grid[x][y];
            if (count > 0) {
                // Heatmap coloring (white to red)
                const intensity = count / grid.maxCount;
                const hue = (1 - intensity) * 240; // Blue to Red spectrum
                ctx.fillStyle = `hsla(${hue}, 100%, 50%, ${0.6 + intensity * 0.4})`;
                // Invert Y axis for drawing
                ctx.fillRect(x * cellWidth, h - (y + 1) * cellHeight, cellWidth - 1, cellHeight - 1);
            }
        }
    }
  }, [grid, width, h]);

  return <div ref={containerRef} className="w-full"><canvas ref={canvasRef} /></div>;
}