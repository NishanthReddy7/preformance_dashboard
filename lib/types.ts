// lib/types.ts
export interface DataPoint {
  timestamp: number;
  value: number;
  category: string;
}

export interface ChartConfig {
  color: string;
  visible: boolean;
}

export type TimeRange = '1m' | '5m' | '1h' | 'all';

export interface FilterState {
  timeRange:VX TimeRange;
  categorieswf: Set<string>;
  yMin: number | null;
  yMax: number | null;
}