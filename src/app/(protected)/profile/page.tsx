'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { User, Mail, Phone, MapPin, Calendar, Edit, Camera, Shield, Activity } from 'lucide-react'

export default function ProfilePage() {
  return (
    <DashboardLayout title="My Profile">
      <div className="space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="relative">
                <Avatar className="w-28 h-28 border-4 border-blue-100">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=patient123" />
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-2xl">JD</AvatarFallback>
                </Avatar>
                <Button size="icon" className="absolute bottom-0 right-0 rounded-full w-8 h-8 bg-blue-600 hover:bg-blue-700">
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
              <div className="text-center md:text-left flex-1">
                <h2 className="text-2xl font-bold text-gray-900">John Doe</h2>
                <p className="text-gray-500 mt-1">Patient ID: PT-2024-001</p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-3">
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active Member</Badge>
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Since Jan 2024</Badge>
                </div>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Profile Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Your personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <User className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Full Name</p>
                  <p className="font-medium text-gray-900">John Michael Doe</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Date of Birth</p>
                  <p className="font-medium text-gray-900">March 15, 1985 (39 years)</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="font-medium text-gray-900">john.doe@email.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="font-medium text-gray-900">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <MapPin className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Address</p>
                  <p className="font-medium text-gray-900">123 Health Street, San Francisco, CA 94102</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Health Information</CardTitle>
              <CardDescription>Your health profile and conditions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Activity className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Blood Type</p>
                  <p className="font-medium text-gray-900">O+</p>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-2">Known Conditions</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Type 2 Diabetes</Badge>
                  <Badge variant="outline">Hypertension</Badge>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-2">Allergies</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="border-red-200 text-red-700">Penicillin</Badge>
                  <Badge variant="outline" className="border-red-200 text-red-700">Peanuts</Badge>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-2">Emergency Contact</p>
                <p className="font-medium text-gray-900">Jane Doe (Spouse)</p>
                <p className="text-sm text-gray-600">+1 (555) 987-6543</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>My Health Journey</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-3xl font-bold text-blue-600">12</p>
                <p className="text-sm text-gray-600 mt-1">Reports Uploaded</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-3xl font-bold text-green-600">45</p>
                <p className="text-sm text-gray-600 mt-1">AI Analyses</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <p className="text-3xl font-bold text-purple-600">18</p>
                <p className="text-sm text-gray-600 mt-1">Days Active</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <p className="text-3xl font-bold text-orange-600">85</p>
                <p className="text-sm text-gray-600 mt-1">Health Score</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Care Team */}
        <Card>
          <CardHeader>
            <CardTitle>My Care Team</CardTitle>
            <CardDescription>Your healthcare providers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: 'Dr. Sarah Smith', role: 'Primary Care', phone: '(555) 111-2222' },
                { name: 'Dr. Michael Park', role: 'Cardiologist', phone: '(555) 333-4444' },
                { name: 'Dr. Emily Wong', role: 'Endocrinologist', phone: '(555) 555-6666' },
              ].map((doctor, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{doctor.name}</p>
                    <p className="text-sm text-gray-500">{doctor.role}</p>
                    <p className="text-xs text-gray-400">{doctor.phone}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
