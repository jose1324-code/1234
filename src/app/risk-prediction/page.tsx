'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Activity, TrendingUp, AlertTriangle, Heart, Brain, Wind, Zap, Target, CheckCircle } from 'lucide-react'

const riskCategories = [
  { name: 'Cardiovascular', score: 25, level: 'Low', trend: '-5%', icon: Heart, color: 'text-red-500', bg: 'bg-red-100' },
  { name: 'Diabetes', score: 35, level: 'Low', trend: '-10%', icon: Activity, color: 'text-orange-500', bg: 'bg-orange-100' },
  { name: 'Respiratory', score: 15, level: 'Low', trend: 'Stable', icon: Wind, color: 'text-blue-500', bg: 'bg-blue-100' },
  { name: 'Mental Health', score: 30, level: 'Low', trend: '-8%', icon: Brain, color: 'text-purple-500', bg: 'bg-purple-100' },
  { name: 'Metabolic', score: 28, level: 'Low', trend: '-3%', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-100' },
]

export default function RiskPredictionPage() {
  return (
    <DashboardLayout title="Health Risk Prediction">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Your Health Risk Assessment</h2>
          <p className="text-gray-500 mt-1">AI-powered prediction based on your health data</p>
        </div>

        {/* Overall Score */}
        <Card className="bg-gradient-to-r from-green-500 to-teal-500 text-white">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm mb-1">Your Overall Risk Score</p>
                <p className="text-5xl font-bold">27<span className="text-2xl">/100</span></p>
                <div className="flex items-center gap-2 mt-2">
                  <TrendingUp className="w-5 h-5 text-green-200" />
                  <p className="text-green-100">Excellent! Lower than 85% of your age group</p>
                </div>
              </div>
              <div className="w-32 h-32 rounded-full border-8 border-white/30 flex items-center justify-center">
                <Target className="w-12 h-12" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Risk Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {riskCategories.map((category) => (
            <Card key={category.name}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${category.bg} flex items-center justify-center`}>
                      <category.icon className={`w-5 h-5 ${category.color}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{category.name}</h3>
                      <p className={`text-xs ${
                        category.level === 'Low' ? 'text-green-600' : 
                        category.level === 'Moderate' ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {category.level} Risk
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-green-600 font-medium">{category.trend}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Risk Level</span>
                    <span className="font-medium">{category.score}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${
                        category.score < 30 ? 'bg-green-500' : 
                        category.score < 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`} 
                      style={{ width: `${category.score}%` }} 
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Personalized Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Your Personalized Recommendations
            </CardTitle>
            <CardDescription>Actions to maintain and improve your health</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="font-medium text-blue-800 mb-2">🏃 Exercise</p>
                <p className="text-sm text-blue-700">Great job staying active! Continue with 150+ minutes of moderate exercise weekly.</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="font-medium text-green-800 mb-2">🥗 Nutrition</p>
                <p className="text-sm text-green-700">Your diet is improving. Consider reducing sugar to further lower diabetes risk.</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <p className="font-medium text-purple-800 mb-2">🧘 Stress Management</p>
                <p className="text-sm text-purple-700">Your stress levels are well managed. Keep up with your mindfulness practice.</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <p className="font-medium text-orange-800 mb-2">📅 Health Screenings</p>
                <p className="text-sm text-orange-700">Schedule your annual physical and lipid panel in the next 3 months.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Factors */}
        <Card>
          <CardHeader>
            <CardTitle>What&apos;s Contributing to Your Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-green-600 mb-3">✓ Positive Factors</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Non-smoker</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Regular exercise routine</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Healthy BMI (24.5)</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Good sleep habits</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-orange-600 mb-3">⚠ Areas for Improvement</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-orange-500" /> Slightly elevated cholesterol</li>
                  <li className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-orange-500" /> Family history of diabetes</li>
                  <li className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-orange-500" /> Could increase vegetable intake</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
