'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Pill, Search, AlertCircle, CheckCircle, Info } from 'lucide-react'

export default function DrugInfoPage() {
  return (
    <DashboardLayout title="Drug Information">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Drug Information</h2>
          <p className="text-gray-500 mt-1">Search for medication information, interactions, and dosages</p>
        </div>

        {/* Search Section */}
        <Card>
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input 
                  placeholder="Search for a medication (e.g., Metformin, Aspirin, Ibuprofen)" 
                  className="pl-10 h-12"
                />
              </div>
              <Button className="h-12 px-6 bg-blue-600 hover:bg-blue-700">
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Drug Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Pill className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle>Metformin</CardTitle>
                  <CardDescription>Your current medication</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-700">Usage</p>
                  <p className="text-sm text-gray-600">Treatment of Type 2 Diabetes Mellitus</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Your Dosage</p>
                  <p className="text-sm text-gray-600">500mg twice daily, taken with meals</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Side Effects</p>
                  <p className="text-sm text-gray-600">Nausea, diarrhea, stomach upset, vitamin B12 deficiency</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                Drug Interactions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { drug: 'Alcohol', severity: 'high', effect: 'Increased risk of lactic acidosis' },
                  { drug: 'Cimetidine', severity: 'moderate', effect: 'May increase metformin levels' },
                  { drug: 'Contrast dyes', severity: 'high', effect: 'Risk of kidney problems' },
                ].map((interaction, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <span className={`w-2 h-2 rounded-full mt-2 ${
                      interaction.severity === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                    }`} />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{interaction.drug}</p>
                      <p className="text-xs text-gray-500">{interaction.effect}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <CheckCircle className="w-8 h-8 text-green-600 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">FDA Approved</h3>
              <p className="text-sm text-gray-500">All information verified by FDA drug database</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <Info className="w-8 h-8 text-blue-600 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Detailed Info</h3>
              <p className="text-sm text-gray-500">Comprehensive drug details including pharmacology</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <AlertCircle className="w-8 h-8 text-orange-600 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Interaction Alerts</h3>
              <p className="text-sm text-gray-500">Real-time drug interaction warnings</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
