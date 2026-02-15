'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Upload, FileText, Brain, AlertTriangle, CheckCircle } from 'lucide-react'

export default function ReportAnalyzerPage() {
  return (
    <DashboardLayout title="My Medical Reports">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">My Medical Report Analyzer</h2>
            <p className="text-gray-500 mt-1">Upload and analyze your medical reports using AI</p>
          </div>
        </div>

        {/* Upload Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-dashed border-2">
            <CardContent className="p-8">
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <Upload className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload My Report</h3>
                <p className="text-sm text-gray-500 mb-4">
                  Drag and drop your medical report here, or click to browse
                </p>
                <p className="text-xs text-gray-400 mb-4">Supports: PDF, DICOM, JPG, PNG (Max 50MB)</p>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Upload className="w-4 h-4 mr-2" />
                  Select Files
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>My Recent Reports</CardTitle>
              <CardDescription>Your uploaded medical reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Blood_Test_Results.pdf', date: 'Jan 15, 2024', status: 'Analyzed' },
                  { name: 'Chest_XRay.dcm', date: 'Jan 14, 2024', status: 'Analyzed' },
                  { name: 'Annual_Physical.pdf', date: 'Jan 13, 2024', status: 'Processing' },
                ].map((report, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{report.name}</p>
                        <p className="text-xs text-gray-500">{report.date}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      report.status === 'Analyzed' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {report.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <Brain className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">AI Analysis</h3>
              <p className="text-sm text-gray-500">
                Your medical reports are analyzed by AI for insights and anomalies.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <AlertTriangle className="w-10 h-10 text-orange-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Risk Detection</h3>
              <p className="text-sm text-gray-500">
                Early detection of potential health risks in your reports.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <CheckCircle className="w-10 h-10 text-green-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Recommendations</h3>
              <p className="text-sm text-gray-500">
                Get personalized recommendations based on your analysis.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
