'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

const activities = [
  {
    id: 1,
    date: '2024-01-15',
    time: '10:30 AM',
    activity: 'Blood test results received',
    module: 'Report Analyzer',
    status: 'completed',
  },
  {
    id: 2,
    date: '2024-01-15',
    time: '09:45 AM',
    activity: 'Checked Metformin interactions',
    module: 'Drug Info',
    status: 'completed',
  },
  {
    id: 3,
    date: '2024-01-15',
    time: '09:15 AM',
    activity: 'Headache symptom analysis',
    module: 'Symptom Checker',
    status: 'in_progress',
  },
  {
    id: 4,
    date: '2024-01-14',
    time: '04:20 PM',
    activity: 'Mental wellness check-in',
    module: 'Chatbot',
    status: 'completed',
  },
  {
    id: 5,
    date: '2024-01-14',
    time: '03:00 PM',
    activity: 'Health risk assessment completed',
    module: 'Risk Prediction',
    status: 'completed',
  },
  {
    id: 6,
    date: '2024-01-14',
    time: '02:30 PM',
    activity: 'Shared records with Dr. Smith',
    module: 'Doctor Access',
    status: 'completed',
  },
]

const statusStyles = {
  completed: 'bg-green-100 text-green-700 hover:bg-green-100',
  in_progress: 'bg-blue-100 text-blue-700 hover:bg-blue-100',
  pending: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100',
}

const statusLabels = {
  completed: 'Completed',
  in_progress: 'In Progress',
  pending: 'Pending',
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900">My Recent Activity</CardTitle>
        <p className="text-sm text-gray-500">Your latest health activities and analyses</p>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Activity</TableHead>
              <TableHead>Module Used</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activities.map((activity) => (
              <TableRow key={activity.id}>
                <TableCell className="font-medium">{activity.date}</TableCell>
                <TableCell className="text-gray-500">{activity.time}</TableCell>
                <TableCell>{activity.activity}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-normal">
                    {activity.module}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={statusStyles[activity.status as keyof typeof statusStyles]}>
                    {statusLabels[activity.status as keyof typeof statusLabels]}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
