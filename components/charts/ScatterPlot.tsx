// components/charts/ScatterPlot.tsx
'use client';
import React, { useRef, useEffect } from 'react';
import { DataPoint } from '@/lib/types';

export function ScatterPlot({ data, height = 400 }: { data: DataPoint[], height?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || data.length === 0) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // ... (Similar setup for DPR and clearing as LineChart) ...
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, rect.width, height);

    // Simple auto-scaling
    let minT = data[0].timestamp, maxT = data[0].timestamp;
    let minV = data[0].value, maxV = data[0].value;
    for(let i=1; i<data.length; i++) {
        minT = Math.min(minT, data[i].timestamp);
        maxT = Math.max(maxT, data[i].timestamp);
        minV = Math.min(minV, data[i].value);
        maxV = Math.max(maxV, data[i].value);
    }

    const padding = 30;
    const w = rect.width - padding * 2;
    const h = height - padding * 2;

    // Draw points efficiently
    ctx.fillStyle = 'rgba(59, 130, 246, 0.5)'; // Semi-transparent blue
    for (let i = 0; i < data.length; i++) {
        const x = padding + ((data[i].timestamp - minT) / (maxT - minT)) * w;
        const y = padding + h - ((data[i].value - minV) / (maxV - minV)) * h;
        ctx.fillRect(x, y, 2, 2); // Faster than arc() for many points
    }
  }, [data, height]);

  return <canvas ref={canvasRef} className="w-full" style={{ height: `${height}px` }} />;
}