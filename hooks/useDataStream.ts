import { useEffect, useState } from "react";
import { DataPoint } from "@/lib/types";

export function useDataStream(initialData: DataPoint[]): [DataPoint[], (data: DataPoint[]) => void] {
  const [data, setData] = useState<DataPoint[]>(initialData);

  useEffect(() => {
    const intervalId = setInterval(() => {
      const newDataPoint: DataPoint = {
        timestamp: Date.now(),
        value: Math.random() * 100,
        category: `Category ${Math.floor(Math.random() * 5)}`,
      };
      setData((prevData) => [...prevData.slice(1), newDataPoint]);
    }, 100);

    return () => clearInterval(intervalId);
  }, []);

  return [data, setData];
}
