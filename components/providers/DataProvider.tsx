// components/providers/DataProvider.tsx
'use client';

import React, { createContext, useContext, useState, useMemo } from "react";
import { DataPoint, FilterState } from "@/lib/types";

interface DataContextType {
  data: DataPoint[];
  filteredData: DataPoint[];
  setData: (data: DataPoint[]) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  allCategories: string[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ initialData, children }: { initialData: DataPoint[]; children: React.ReactNode }) {
  const [data, setData] = useState<DataPoint[]>(initialData);
  const [filters, setFilters] = useState<FilterState>({
    timeRange: 'all',
    categories: new Set(),
    yMin: null,
    yMax: null,
  });

  const allCategories = useMemo(() => {
    const cats = new Set<string>();
    data.forEach(d => cats.add(d.category));
    return Array.from(cats).sort();
  }, [data]);

  const filteredData = useMemo(() => {
    let result = data;
    const now = data[data.length - 1]?.timestamp || Date.now();

    if (filters.timeRange !== 'all') {
      // FIXED: Corrected variable name from rangeQmQs to rangeMs
      const rangeMs = { '1m': 60 * 1000, '5m': 5 * 60 * 1000, '1h': 60 * 60 * 1000 };
      const cutoff = now - rangeMs[filters.timeRange];
      const startIndex = result.findIndex(d => d.timestamp >= cutoff);
      if (startIndex !== -1) {
        result = result.slice(startIndex);
      }
    }

    if (filters.categories.size > 0) {
      result = result.filter(d => filters.categories.has(d.category));
    }

    return result;
  }, [data, filters]);

  const value = useMemo(() => ({
    data,
    filteredData,
    setData,
    filters,
    setFilters,
    allCategories
  }), [data, filteredData, filters, allCategories]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}