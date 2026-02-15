'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { Charts } from '@/components/dashboard/charts'
import { RecentActivity } from '@/components/dashboard/recent-activity'
import { QuickActions } from '@/components/dashboard/quick-actions'

export default function DashboardPage() {
  return (
    <DashboardLayout title="My Dashboard">
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Welcome back, John! 👋</h2>
          <p className="text-gray-500 mt-1">Here&apos;s your health overview for today.</p>
        </div>

        {/* Stats Cards */}
        <StatsCards />

        {/* Charts Section */}
        <Charts />

        {/* Recent Activity & Quick Actions */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <RecentActivity />
          </div>
          <div className="xl:col-span-1">
            <QuickActions />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
