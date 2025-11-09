// hooks/useChartRenderer.ts
import { useRef, useEffect, useState, RefObject } from 'react';

interface UseChartRendererProps {
  containerRef: RefObject<HTMLDivElement | null>;
  height: number;
}

export function useChartRenderer({ containerRef, height }: UseChartRendererProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dims, setDims] = useState({ width: 0, height: 0 });

  // Handle resizing and DPI scaling
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const updateDimensions = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      
      canvas.width = rect.width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${height}px`;
      
      const ctx = canvas.getContext('2d', { alpha: false });
      if (ctx) {
        ctx.scale(dpr, dpr);
        // Set default background to avoid transparent canvas performance hits
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, rect.width, height);
      }
      
      setDims({ width: rect.width, height });
    };

    // Initial Size
    updateDimensions();

    // Optional: Add ResizeObserver here for true responsiveness if container changes size
    const resizeObserver = new ResizeObserver(() => updateDimensions());
    resizeObserver.observe(container);

    return () => resizeObserver.disconnect();
  }, [containerRef, height]);

  return { canvasRef, width: dims.width, height: dims.height };
}