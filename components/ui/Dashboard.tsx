import { useData } from "@/components/providers/DataProvider";
import { LineChart, BarChart, ScatterPlot, Heatmap } from "@/components/charts";
import { PerformanceMonitor } from "@/components/ui";

export function Dashboard() {
  const { data } = useData();

  return (
    <div>
      <PerformanceMonitor />
      <LineChart data={data} />
      {/* Add other charts here */}
    </div>
  );
}
