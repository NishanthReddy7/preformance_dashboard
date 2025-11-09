export interface DataPoint {
  timestamp: number;
  value: number;
  category: string;
}

export function generateInitialDataset(): DataPoint[] {
  const data: DataPoint[] = [];
  for (let i = 0; i < 10000; i++) {
    data.push({
      timestamp: Date.now() - i * 100,
      value: Math.random() * 100,
      category: `Category ${Math.floor(Math.random() * 5)}`,
    });
  }
  return data;
}
