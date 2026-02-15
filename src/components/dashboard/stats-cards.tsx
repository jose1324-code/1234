'use client'

import { FileText, Brain, Activity, Monitor, TrendingUp, TrendingDown, AlertCircle, Calendar } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const stats = [
  {
    title: 'My Reports',
    value: '24',
    trend: '+3 this month',
    trendType: 'up',
    icon: FileText,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    trendColor: 'text-green-600',
    description: 'medical records',
  },
  {
    title: 'AI Analyses',
    value: '18',
    trend: '+5 this week',
    trendType: 'up',
    icon: Brain,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    trendColor: 'text-green-600',
    description: 'completed scans',
  },
  {
    title: 'My Health Score',
    value: '78/100',
    trend: 'Good',
    trendType: 'neutral',
    icon: Activity,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    trendColor: 'text-green-600',
    description: 'last updated today',
  },
  {
    title: 'Upcoming',
    value: '3',
    trend: '1 this week',
    trendType: 'alert',
    icon: Calendar,
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    trendColor: 'text-orange-600',
    description: 'appointments',
  },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title} className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  {stat.trendType === 'up' && <TrendingUp className="w-4 h-4 text-green-600" />}
                  {stat.trendType === 'down' && <TrendingDown className="w-4 h-4 text-red-600" />}
                  {stat.trendType === 'alert' && <AlertCircle className="w-4 h-4 text-orange-600" />}
                  <span className={`text-sm font-medium ${stat.trendColor}`}>{stat.trend}</span>
                  <span className="text-sm text-gray-500">{stat.description}</span>
                </div>
              </div>
              <div className={`p-3 rounded-xl ${stat.iconBg}`}>
                <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
