'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { DataPoint } from '@/lib/types';

interface LineChartProps {
  data: DataPoint[];
  color?: string;
  height?: number;
}

export function LineChart({ data, color = '#3b82f6', height = 400 }: LineChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [viewWindow, setViewWindow] = useState({ start: 0, end: 0 });
  const isDragging = useRef(false);
  const lastX = useRef(0);

  useEffect(() => {
    if (data.length > 0 && viewWindow.end === 0) {
       setViewWindow({ start: 0, end: data.length - 1 });
    }
  }, [data.length]);

  useEffect(() => {
      setViewWindow(prev => {
           const windowSize = prev.end - prev.start;
           if (data.length > 0 && prev.end >= data.length - 101) { 
               return { start: Math.max(0, data.length - 1 - windowSize), end: data.length - 1 };
           }
           return prev;
      });
  }, [data.length]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || data.length === 0) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = height * dpr;
    ctx.resetTransform();
    ctx.scale(dpr, dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${height}px`;

    const width = rect.width;
    const h = height;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, h);

    const padding = { top: 20, right: 20, bottom: 30, left: 40 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = h - padding.top - padding.bottom;

    const startIndex = Math.max(0, Math.floor(viewWindow.start));
    const endIndex = Math.min(data.length - 1, Math.ceil(viewWindow.end));
    const visibleData = data.slice(startIndex, endIndex + 1);

    if (visibleData.length < 2) return;

    let minVal = visibleData[0].value;
    let maxVal = visibleData[0].value;
    for (let i = 1; i < visibleData.length; i++) {
      minVal = Math.min(minVal, visibleData[i].value);
      maxVal = Math.max(maxVal, visibleData[i].value);
    }
    minVal -= 5; 
    maxVal += 5;
    const yRange = maxVal - minVal || 1;

    const minTime = visibleData[0].timestamp;
    const maxTime = visibleData[visibleData.length - 1].timestamp;
    const timeRange = maxTime - minTime || 1;

    const getX = (timestamp: number) => padding.left + ((timestamp - minTime) / timeRange) * chartWidth;
    const getY = (value: number) => padding.top + chartHeight - ((value - minVal) / yRange) * chartHeight;

    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, h - padding.bottom);
    ctx.lineTo(width - padding.right, h - padding.bottom);
    ctx.stroke();

    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(getX(visibleData[0].timestamp), getY(visibleData[0].value));

    // FIXED: Defined lastPixelX here
    let lastPixelX = -1;
    for (let i = 1; i < visibleData.length; i++) {
        const pixelX = getX(visibleData[i].timestamp);
        // Optimization: only draw if we moved at least half a pixel
        if (pixelX - lastPixelX >= 0.5) { 
             ctx.lineTo(pixelX, getY(visibleData[i].value));
             lastPixelX = pixelX;
        }
    }
    ctx.stroke();

    ctx.fillStyle = '#000';
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(maxVal.toFixed(0), padding.left - 5, padding.top);
    ctx.fillText(minVal.toFixed(0), padding.left - 5, h - padding.bottom);

  }, [data, height, color, viewWindow]);

  useEffect(() => {
    draw();
  }, [draw]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    if (data.length === 0) return;
    const zoomFactor = 1 + e.deltaY * 0.001;
    const windowSize = viewWindow.end - viewWindow.start;
    const newSize = Math.max(50, windowSize * zoomFactor);
    const center = (viewWindow.start + viewWindow.end) / 2;
    
    setViewWindow({
        start: Math.max(0, center - newSize / 2),
        end: Math.min(data.length - 1, center + newSize / 2)
    });
  }, [viewWindow, data.length]);

  const handleMouseDown = (e: React.MouseEvent) => {
      isDragging.current = true;
      lastX.current = e.clientX;
  };

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
      if (!isDragging.current || data.length === 0) return;
      const deltaX = e.clientX - lastX.current;
      lastX.current = e.clientX;
      
      const rect = containerRef.current!.getBoundingClientRect();
      const chartWidth = rect.width - 60;
      if (chartWidth <= 0) return;

      const pointsPerPixel = (viewWindow.end - viewWindow.start) / chartWidth;
      const movePoints = deltaX * pointsPerPixel;

      let newStart = viewWindow.start - movePoints;
      let newEnd = viewWindow.end - movePoints;

      if (newStart < 0) {
          newEnd += (0 - newStart);
          newStart = 0;
      }
      if (newEnd > data.length - 1) {
          newStart -= (newEnd - (data.length - 1));
          newEnd = data.length - 1;
      }
       setViewWindow({ start: Math.max(0, newStart), end: Math.min(data.length - 1, newEnd) });

  }, [viewWindow, data.length]);

  const handleMouseUp = () => {
      isDragging.current = false;
  };

  return (
    <div 
        ref={containerRef} 
        className="w-full relative cursor-move" 
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
    >
      <canvas ref={canvasRef} style={{ display: 'block' }} />
    </div>
  );
}