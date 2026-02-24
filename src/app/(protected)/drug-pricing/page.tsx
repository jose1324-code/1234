'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DollarSign, Search, MapPin, TrendingDown, Store } from 'lucide-react'

export default function DrugPricingPage() {
  return (
    <DashboardLayout title="Drug Price Detection">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Drug Price Detection</h2>
          <p className="text-gray-500 mt-1">Compare medication prices at pharmacies near you</p>
        </div>

        {/* Search Section */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input placeholder="Enter medication name" className="pl-10 h-12" />
              </div>
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input placeholder="Enter your ZIP code" className="pl-10 h-12" />
              </div>
              <Button className="h-12 px-6 bg-blue-600 hover:bg-blue-700">
                Compare Prices
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Price Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                Price Comparison: Metformin 500mg
              </CardTitle>
              <CardDescription>Prices for your 30-day supply</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { pharmacy: 'CVS Pharmacy', price: '$4.00', savings: 'Best Price' },
                  { pharmacy: 'Walmart Pharmacy', price: '$4.00', savings: '' },
                  { pharmacy: 'Walgreens', price: '$8.99', savings: '' },
                  { pharmacy: 'Rite Aid', price: '$12.50', savings: '' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Store className="w-5 h-5 text-gray-600" />
                      <span className="font-medium text-gray-900">{item.pharmacy}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-gray-900">{item.price}</span>
                      {item.savings && (
                        <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                          {item.savings}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Your Savings Opportunities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <TrendingDown className="w-8 h-8 text-green-600" />
                    <div>
                      <p className="font-semibold text-green-800">Generic Available</p>
                      <p className="text-sm text-green-600">Save up to 80% with generic alternatives</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="font-semibold text-blue-800 mb-2">Discount Programs</p>
                  <ul className="text-sm text-blue-600 space-y-1">
                    <li>• GoodRx coupons available</li>
                    <li>• Manufacturer patient assistance programs</li>
                    <li>• Pharmacy discount cards accepted</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
