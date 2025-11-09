// components/charts/BarChart.tsx
'use client';
import React, { useRef, useEffect } from 'react';
import { DataPoint } from '@/lib/types';
import { useChartRenderer } from '@/hooks/useChartRenderer';

interface BarChartProps {
  data: DataPoint[];
  height?: number;
  color?: string;
}

export function BarChart({ data, height = 300, color = '#10b981' }: BarChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { canvasRef, width: chartWidth, height: chartHeight } = useChartRenderer({ containerRef, height });

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d', { alpha: false });
    if (!ctx || data.length === 0 || chartWidth === 0) return;

    // Clear and set background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, chartWidth, chartHeight);

    // Aggregate data into bins if too many points for pixels
    // simple aggregation: render max 200 bars for visibility
    const maxBars = Math.min(data.length, 200);
    const pointsPerBar = Math.ceil(data.length / maxBars);
    const barWidth = (chartWidth / maxBars) * 0.8; // 80% width, 20% gap

    let maxVal = 0;
    for (let i = 0; i < data.length; i++) maxVal = Math.max(maxVal, data[i].value);

    ctx.fillStyle = color;
    for (let i = 0; i < maxBars; i++) {
        // Calculate average value for this bin
        let sum = 0;
        let count = 0;
        for (let j = 0; j < pointsPerBar && (i * pointsPerBar + j) < data.length; j++) {
            sum += data[i * pointsPerBar + j].value;
            count++;
        }
        const avgValue = count > 0 ? sum / count : 0;

        const barHeight = (avgValue / maxVal) * chartHeight;
        const x = i * (chartWidth / maxBars);
        const y = chartHeight - barHeight;
        
        ctx.fillRect(x, y, barWidth, barHeight);
    }

  }, [data, chartWidth, chartHeight, color]);

  return <div ref={containerRef} className="w-full"><canvas ref={canvasRef} /></div>;
}