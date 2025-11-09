import { DataProvider } from "@/components/providers/DataProvider";
import Dashboard from "@/components/ui/Dashboard";

export default async function DashboardPage() {
  const initialData = await generateInitialDataset();
  
  return (
    <DataProvider initialData={initialData}>
      <Dashboard />
    </DataProvider>
  );
}
