import { usePerformanceMonitor } from "@/hooks/usePerformanceMonitor";

export function PerformanceMonitor() {
  const metrics = usePerformanceMonitor();

  return (
    <div>
      {metrics && (
        <div>
          FPS: {Math.round(metrics.fps)}
        </div>
      )}
    </div>
  );
}
