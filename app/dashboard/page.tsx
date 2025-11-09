// app/dashboard/page.tsx

// CHANGE THIS LINE:
// import Dashboard from "@/components/ui/Dashboard";

// TO THIS (add curly braces):
import { Dashboard } from "@/components/ui/Dashboard";
import { DataProvider } from "@/components/providers/DataProvider";
import { generateInitialDataset } from "@/lib/dataGenerator"; // Ensure this is also imported correctly based on your file

export default async function DashboardPage() {
  const initialData = generateInitialDataset(); // You might not need 'await' if it's not an async function in standard implementations, check your dataGenerator.ts

  return (
    <DataProvider initialData={initialData}>
      <Dashboard />
    </DataProvider>
  );
}