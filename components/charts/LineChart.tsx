'use client';

import { useEffect, useRef } from "react";
import { DataPoint } from "@/lib/types";

export function LineChart({ data }: { data: DataPoint[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const ctx = canvasRef.current.getContext("2d")!;
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    data.forEach((point, index) => {
      const x = (index / data.length) * canvasRef.current.width;
      const y = (1 - point.value / 100) * canvasRef.current.height;

      ctx.beginPath();
      if (index > 0) {
        ctx.moveTo(x, y);
        ctx.lineTo(
          ((index - 1) / data.length) * canvasRef.current.width,
          (1 - data[index - 1].value / 100) * canvasRef.current.height
        );
      }
      ctx.stroke();
    });
  }, [data]);

  return <canvas ref={canvasRef} width="800" height="400"></canvas>;
}
