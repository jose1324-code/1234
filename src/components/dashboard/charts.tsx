'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

const healthTrendData = [
  { month: 'Aug', weight: 78, bloodPressure: 125, heartRate: 75, steps: 6500 },
  { month: 'Sep', weight: 77, bloodPressure: 122, heartRate: 72, steps: 7200 },
  { month: 'Oct', weight: 76, bloodPressure: 120, heartRate: 70, steps: 8000 },
  { month: 'Nov', weight: 75.5, bloodPressure: 118, heartRate: 72, steps: 7500 },
  { month: 'Dec', weight: 75, bloodPressure: 116, heartRate: 68, steps: 8500 },
  { month: 'Jan', weight: 74, bloodPressure: 115, heartRate: 68, steps: 9200 },
]

const medicationAdherence = [
  { name: 'Mon', taken: 3, scheduled: 3 },
  { name: 'Tue', taken: 3, scheduled: 3 },
  { name: 'Wed', taken: 2, scheduled: 3 },
  { name: 'Thu', taken: 3, scheduled: 3 },
  { name: 'Fri', taken: 3, scheduled: 3 },
  { name: 'Sat', taken: 3, scheduled: 3 },
  { name: 'Sun', taken: 2, scheduled: 3 },
]

export function Charts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Health Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">My Health Progress</CardTitle>
          <p className="text-sm text-gray-500">Your 6-month health journey</p>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={healthTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="weight"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6', strokeWidth: 2 }}
                  name="Weight (kg)"
                />
                <Line
                  type="monotone"
                  dataKey="heartRate"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: '#10b981', strokeWidth: 2 }}
                  name="Heart Rate (bpm)"
                />
                <Line
                  type="monotone"
                  dataKey="steps"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={{ fill: '#f59e0b', strokeWidth: 2 }}
                  name="Avg Steps (×100)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Medication Adherence Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">Medication Adherence</CardTitle>
          <p className="text-sm text-gray-500">This week&apos;s medication tracking</p>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={medicationAdherence}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Legend />
                <Bar dataKey="scheduled" fill="#e5e7eb" name="Scheduled" radius={[4, 4, 0, 0]} />
                <Bar dataKey="taken" fill="#10b981" name="Taken" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
