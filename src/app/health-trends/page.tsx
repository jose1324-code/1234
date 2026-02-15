'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { TrendingUp, TrendingDown, Activity, Heart, Droplet, Footprints, Moon, Flame } from 'lucide-react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const healthMetrics = [
  { date: 'Mon', heartRate: 72, steps: 8500, sleep: 7.5, calories: 2100 },
  { date: 'Tue', heartRate: 68, steps: 10200, sleep: 8.0, calories: 2300 },
  { date: 'Wed', heartRate: 75, steps: 6500, sleep: 6.5, calories: 1900 },
  { date: 'Thu', heartRate: 70, steps: 9800, sleep: 7.8, calories: 2200 },
  { date: 'Fri', heartRate: 73, steps: 11000, sleep: 7.2, calories: 2400 },
  { date: 'Sat', heartRate: 65, steps: 12000, sleep: 8.5, calories: 2500 },
  { date: 'Sun', heartRate: 70, steps: 7500, sleep: 7.0, calories: 2000 },
]

const vitals = [
  { name: 'Heart Rate', value: '68 bpm', trend: '-4 bpm', trendUp: true, icon: Heart, color: 'text-red-500', bg: 'bg-red-100' },
  { name: 'Blood Pressure', value: '118/76', trend: '-2 mmHg', trendUp: true, icon: Activity, color: 'text-blue-500', bg: 'bg-blue-100' },
  { name: 'Blood Sugar', value: '92 mg/dL', trend: '-3 mg/dL', trendUp: true, icon: Droplet, color: 'text-purple-500', bg: 'bg-purple-100' },
  { name: 'Weight', value: '74 kg', trend: '-1 kg', trendUp: true, icon: TrendingDown, color: 'text-green-500', bg: 'bg-green-100' },
]

export default function HealthTrendsPage() {
  return (
    <DashboardLayout title="Health Trends Analysis">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Health Trends</h2>
          <p className="text-gray-500 mt-1">Track your health metrics and see your progress over time</p>
        </div>

        {/* Vitals Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {vitals.map((vital) => (
            <Card key={vital.name}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg ${vital.bg} flex items-center justify-center`}>
                    <vital.icon className={`w-6 h-6 ${vital.color}`} />
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-green-600">
                      {vital.trend}
                    </span>
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900">{vital.value}</p>
                <p className="text-sm text-gray-500 mt-1">{vital.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Heart Rate Trend</CardTitle>
              <CardDescription>Your resting heart rate this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={healthMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                    <YAxis stroke="#6b7280" fontSize={12} domain={[60, 80]} />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="heartRate" 
                      stroke="#ef4444" 
                      strokeWidth={2}
                      dot={{ fill: '#ef4444', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Daily Steps</CardTitle>
              <CardDescription>Your step count this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={healthMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                    <YAxis stroke="#6b7280" fontSize={12} />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="steps" 
                      stroke="#3b82f6" 
                      fill="#93c5fd"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Your Weekly Summary</CardTitle>
            <CardDescription>How you did this week compared to your goals</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <Footprints className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">9,357</p>
                <p className="text-sm text-gray-600 mt-1">Avg Daily Steps</p>
                <p className="text-xs text-green-600 mt-1">✓ Goal: 8,000</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <Moon className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">7.5 hrs</p>
                <p className="text-sm text-gray-600 mt-1">Avg Sleep</p>
                <p className="text-xs text-green-600 mt-1">✓ Goal: 7 hrs</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <Flame className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-orange-600">2,200</p>
                <p className="text-sm text-gray-600 mt-1">Avg Calories</p>
                <p className="text-xs text-green-600 mt-1">✓ Goal: 2,500</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <Heart className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">68</p>
                <p className="text-sm text-gray-600 mt-1">Resting HR</p>
                <p className="text-xs text-green-600 mt-1">✓ Optimal</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Weight Goal</span>
                  <span className="text-sm font-medium text-green-600">On Track</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: '70%' }} />
                </div>
                <p className="text-xs text-gray-500 mt-2">Lost 4 kg of 6 kg goal</p>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Exercise Streak</span>
                  <span className="text-sm font-medium text-blue-600">18 days</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: '60%' }} />
                </div>
                <p className="text-xs text-gray-500 mt-2">Goal: 30 days</p>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Meditation</span>
                  <span className="text-sm font-medium text-purple-600">12 sessions</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500" style={{ width: '40%' }} />
                </div>
                <p className="text-xs text-gray-500 mt-2">Goal: 30 sessions/month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
