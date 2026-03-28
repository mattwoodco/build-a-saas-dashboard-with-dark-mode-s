import { Header } from "@/components/layout/header"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { AnalyticsChart } from "@/components/dashboard/analytics-chart"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { UserTable } from "@/components/dashboard/user-table"
import { ActivityFeed } from "@/components/dashboard/activity-feed"

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Dashboard" />
      <div className="flex-1 p-6 space-y-6">
        <StatsCards />
        <div className="grid gap-6 lg:grid-cols-3">
          <AnalyticsChart />
          <ActivityFeed />
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <UserTable />
          </div>
          <RevenueChart />
        </div>
      </div>
    </div>
  )
}
