import { createContext, useContext, useState } from "react";
import { DataPoint } from "@/lib/types";

interface DataContextType {
  data: DataPoint[];
  setData: (data: DataPoint[]) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ initialData, children }: { initialData: DataPoint[]; children: React.ReactNode }) {
  const [data, setData] = useState<DataPoint[]>(initialData);

  return <DataContext.Provider value={{ data, setData }}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
