// components/ui/Dashboard.tsx
'use client';

import { useData } from "@/components/providers/DataProvider";
import { LineChart } from "@/components/charts/LineChart";
import { ScatterPlot } from "@/components/charts/ScatterPlot";
import { BarChart } from "@/components/charts/BarChart";
import { Heatmap } from "@/components/charts/Heatmap";
import { PerformanceMonitor } from "@/components/ui/PerformanceMonitor";
import { DataTable } from "@/components/ui/DataTable";
import { FilterPanel } from "@/components/controls/FilterPanel";
import { useDataStream } from "@/hooks/useDataStream";

export function Dashboard() {
  // Ensure filteredData is destructured here!
  const { data: initialData, setData, filteredData } = useData();
  
  // Start the data stream
  useDataStream(initialData, setData); 

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Performance Dashboard</h1>
        <PerformanceMonitor />
      </header>

      <FilterPanel />

      {/* Row 1: Line and Scatter */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl shadow-sm border dark:border-zinc-800">
            <h2 className="text-lg font-semibold mb-4">Real-time Trends (Line)</h2>
            <LineChart data={filteredData} height={300} />
            <p className="text-xs text-zinc-500 mt-2">Scroll to zoom, drag to pan</p>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl shadow-sm border dark:border-zinc-800">
             <h2 className="text-lg font-semibold mb-4">Value Distribution (Scatter)</h2>
             <ScatterPlot data={filteredData} height={300} />
        </div>
      </div>

      {/* Row 2: Bar and Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl shadow-sm border dark:border-zinc-800">
            <h2 className="text-lg font-semibold mb-4">Aggregated View (Bar)</h2>
            <BarChart data={filteredData} height={300} />
        </div>
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl shadow-sm border dark:border-zinc-800">
             <h2 className="text-lg font-semibold mb-4">Density Heatmap</h2>
             <Heatmap data={filteredData} height={300} />
        </div>
      </div>

      {/* Row 3: Data Table */}
      <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl shadow-sm border dark:border-zinc-800">
        <h2 className="text-lg font-semibold mb-4">Live Data Feed ({filteredData.length.toLocaleString()} points)</h2>
        <DataTable data={filteredData} />
      </div>
    </div>
  );
}