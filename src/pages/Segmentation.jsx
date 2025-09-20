import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Users, TrendingUp, DollarSign, Zap } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import SegmentChart from '../components/charts/SegmentChart'

const Segmentation = () => {
  const { segments, analyzeWithAI, isAnalyzing } = useApp()
  const [selectedSegment, setSelectedSegment] = useState(null)

  const totalCustomers = segments.reduce((sum, segment) => sum + segment.segmentSize, 0)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Market Segmentation</h1>
          <p className="text-muted-foreground">
            AI-powered customer segments based on your data
          </p>
        </div>
        <Button 
          onClick={() => analyzeWithAI('segmentation')}
          disabled={isAnalyzing}
        >
          <Zap className="h-4 w-4 mr-2" />
          {isAnalyzing ? 'Analyzing...' : 'Refine Segments'}
        </Button>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Segment Visualization */}
        <Card>
          <CardHeader>
            <CardTitle>Segment Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <SegmentChart data={segments} />
          </CardContent>
        </Card>

        {/* Segment Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Segment Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-secondary rounded-lg">
                  <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold">{segments.length}</p>
                  <p className="text-sm text-muted-foreground">Total Segments</p>
                </div>
                <div className="text-center p-4 bg-secondary rounded-lg">
                  <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <p className="text-2xl font-bold">{totalCustomers.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Total Customers</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {segments.map((segment) => (
                  <div 
                    key={segment.segmentId}
                    className="p-3 border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors"
                    onClick={() => setSelectedSegment(segment)}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium">{segment.segmentName}</h3>
                      <span className="text-sm text-muted-foreground">
                        {((segment.segmentSize / totalCustomers) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {segment.segmentSize.toLocaleString()} customers
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Segment Cards */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {segments.map((segment) => (
          <Card key={segment.segmentId} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {segment.segmentName}
                <Badge variant="secondary">
                  {segment.segmentSize.toLocaleString()}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {segment.segmentDescription}
              </p>
              
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium mb-2">Key Characteristics</h4>
                  <div className="flex flex-wrap gap-1">
                    {segment.segmentCharacteristics.map((characteristic, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {characteristic}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="pt-3 border-t">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Market Share</span>
                    <span className="font-medium">
                      {((segment.segmentSize / totalCustomers) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle>AI Segmentation Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">
              Based on your customer data analysis, we've identified {segments.length} distinct market segments. 
              The largest segment, "{segments[0]?.segmentName}", represents {((segments[0]?.segmentSize / totalCustomers) * 100).toFixed(1)}% 
              of your total addressable market.
            </p>
            
            <div className="mt-4 p-4 bg-primary/10 rounded-lg">
              <h4 className="font-medium text-sm mb-2">💡 Strategic Recommendations</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Focus product development on high-LTV enterprise customers</li>
                <li>• Develop specific messaging for price-sensitive SMB segment</li>
                <li>• Create onboarding flows tailored to startup segment needs</li>
                <li>• Consider vertical-specific solutions for largest segments</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Segmentation