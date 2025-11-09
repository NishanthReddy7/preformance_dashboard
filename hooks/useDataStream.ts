// hooks/useDataStream.ts
import { useEffect, useRef } from "react";
import { DataPoint } from "@/lib/types";

export function useDataStream(initialData: DataPoint[], onUpdate: (data: DataPoint[]) => void) {
  const dataRef = useRef(initialData);

  useEffect(() => {
    // Use a mutable ref for the active data array to avoid closure staleness in setInterval
    dataRef.current = initialData;
  }, [initialData]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      const now = Date.now();
      // Simulate receiving 5-10 new points every 100ms for higher load
      const newPointsCount = Math.floor(Math.random() * 5) + 5; 
      const newPoints: DataPoint[] = [];
      for(let i=0; i<newPointsCount; i++) {
           newPoints.push({
            timestamp: now + i, // slight offset to avoid collision
            value: 50 + 40 * Math.sin(now / 1000) + (Math.random() - 0.5) * 20, // Semi-realistic pattern
            category: `Category ${Math.floor(Math.random() * 5)}`,
          });
      }

      // Keep roughly 20k points in memory max to prevent infinite growth crash
      // while still meeting the 10k requirement easily.
      const newData = [...dataRef.current, ...newPoints];
      if (newData.length > 20000) {
          newData.splice(0, newData.length - 20000);
      }
      
      dataRef.current = newData;
      onUpdate(newData); // Trigger React update
    }, 100);

    return () => clearInterval(intervalId);
  }, [onUpdate]);
}