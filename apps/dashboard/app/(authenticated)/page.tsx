import { DashboardHeader } from "@/base/components/layout/dashboard";
import DashboardPage from "@/base/components/layout/dashboard/dashboard-page";
export default function page() {
  return (
    <DashboardPage header={<DashboardHeader />} >
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your dashboard. Select an item from the sidebar to get started.
        </p>
      </div>
    </DashboardPage>
  )
}
