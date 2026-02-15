'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Stethoscope, Send, Bot, User, AlertTriangle, ChevronRight } from 'lucide-react'

export default function SymptomCheckerPage() {
  return (
    <DashboardLayout title="Symptom Checker">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Symptom Checker</h2>
          <p className="text-gray-500 mt-1">Describe your symptoms to get AI-powered insights</p>
        </div>

        {/* Main Chat Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="h-[500px] flex flex-col">
              <CardHeader className="border-b bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <Stethoscope className="w-5 h-5" />
                  AI Symptom Analysis
                </CardTitle>
                <CardDescription className="text-green-100">
                  Tell me how you&apos;re feeling today
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* AI Message */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                    <p className="text-sm text-gray-700">
                      Hello John! I&apos;m here to help you understand your symptoms. Please describe what you&apos;re experiencing, including when it started and how severe it feels on a scale of 1-10.
                    </p>
                  </div>
                </div>
                {/* User Message */}
                <div className="flex gap-3 justify-end">
                  <div className="bg-green-600 rounded-lg p-3 max-w-[80%]">
                    <p className="text-sm text-white">
                      I&apos;ve been having headaches for the past 3 days, mostly on the right side. Pain level is about a 6. It gets worse when I look at screens.
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-gray-600" />
                  </div>
                </div>
                {/* AI Response */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                    <p className="text-sm text-gray-700">
                      Based on your description, this could be related to eye strain, tension headache, or migraine. A few follow-up questions: Do you wear glasses? Are you getting enough sleep? Any sensitivity to light?
                    </p>
                  </div>
                </div>
              </CardContent>
              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <Input placeholder="Describe your symptoms..." className="flex-1" />
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Possible Conditions</CardTitle>
                <CardDescription>Based on your symptoms</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Tension Headache', probability: '45%', color: 'bg-yellow-500' },
                    { name: 'Eye Strain', probability: '35%', color: 'bg-blue-500' },
                    { name: 'Migraine', probability: '15%', color: 'bg-orange-500' },
                    { name: 'Dehydration', probability: '5%', color: 'bg-green-500' },
                  ].map((condition, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{condition.name}</span>
                        <span className="text-gray-500">{condition.probability}</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className={`h-full ${condition.color}`} style={{ width: condition.probability }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Suggested Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    'Take a 15-minute screen break',
                    'Stay hydrated',
                    'Consider an eye exam',
                    'Track your symptoms',
                  ].map((action, i) => (
                    <button key={i} className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-left">
                      <span className="text-sm text-gray-700">{action}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200 bg-orange-50">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-orange-800">Important Note</p>
                    <p className="text-xs text-orange-700 mt-1">
                      This tool provides general information only. Please consult a healthcare provider for proper diagnosis and treatment.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
