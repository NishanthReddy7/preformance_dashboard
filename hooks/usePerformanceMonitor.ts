import { useEffect, useState } from "react";

interface PerformanceMetrics {
  fps: number;
}

export function usePerformanceMonitor(): PerformanceMetrics | undefined {
  const [metrics, setMetrics] = useState<PerformanceMetrics>();

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let fps = 0;

    const animate = (time: DOMHighResTimeStamp) => {
      frameCount++;
      if (time - lastTime >= 1000) {
        fps = (frameCount / (time - lastTime)) * 1000;
        setMetrics({ fps });
        frameCount = 0;
        lastTime = time;
      }
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animate);
  }, []);

  return metrics;
}
