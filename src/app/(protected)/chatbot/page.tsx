'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MessageCircle, Send, Bot, User, Phone, Heart } from 'lucide-react'

export default function ChatbotPage() {
  return (
    <DashboardLayout title="Mental Health Chatbot">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Mental Health Companion</h2>
          <p className="text-gray-500 mt-1">Talk to your AI mental health assistant anytime, anywhere</p>
        </div>

        {/* Main Chat Area */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="border-b bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <p>CareNova Mental Health Assistant</p>
                    <p className="text-sm font-normal text-purple-200">Here for you 24/7</p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {/* Bot Message */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="bg-white rounded-lg p-3 max-w-[80%] shadow-sm">
                    <p className="text-sm text-gray-700">
                      Hi there! I&apos;m your mental health companion. I&apos;m here to listen and support you. How are you feeling today?
                    </p>
                  </div>
                </div>
                {/* User Message */}
                <div className="flex gap-3 justify-end">
                  <div className="bg-purple-600 rounded-lg p-3 max-w-[80%]">
                    <p className="text-sm text-white">
                      I&apos;ve been feeling a bit stressed with work lately. It&apos;s hard to relax.
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-gray-600" />
                  </div>
                </div>
                {/* Bot Response */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="bg-white rounded-lg p-3 max-w-[80%] shadow-sm">
                    <p className="text-sm text-gray-700">
                      I understand that work stress can be really challenging. It&apos;s completely normal to feel overwhelmed sometimes. Would you like to try a quick breathing exercise, or would you prefer to talk about what&apos;s been on your mind?
                    </p>
                  </div>
                </div>
              </CardContent>
              <div className="p-4 border-t bg-white rounded-b-lg">
                <div className="flex gap-2">
                  <Input placeholder="Type your message..." className="flex-1" />
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Side Panel */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Heart className="w-4 h-4 mr-2" />
                  Breathing Exercise
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Daily Check-in
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Phone className="w-4 h-4 mr-2" />
                  Crisis Helpline
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Resources</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="hover:text-purple-600 cursor-pointer">• Anxiety Management</li>
                  <li className="hover:text-purple-600 cursor-pointer">• Depression Support</li>
                  <li className="hover:text-purple-600 cursor-pointer">• Sleep Improvement</li>
                  <li className="hover:text-purple-600 cursor-pointer">• Stress Relief</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
