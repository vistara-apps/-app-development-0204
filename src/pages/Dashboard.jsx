import React from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { 
  TrendingUp, 
  Users, 
  Target, 
  AlertTriangle,
  Lightbulb,
  BarChart3,
  ArrowUp,
  ArrowDown
} from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import SegmentChart from '../components/charts/SegmentChart'
import DataUpload from '../components/DataUpload'
import { formatCurrency, formatPercent } from '../lib/utils'

const Dashboard = () => {
  const { segments, competitors, risks, opportunities, analyzeWithAI } = useApp()

  const totalCustomers = segments.reduce((sum, segment) => sum + segment.segmentSize, 0)
  const highRisks = risks.filter(risk => risk.probability * risk.impact > 0.5).length
  const topOpportunities = opportunities.filter(opp => opp.feasibilityScore > 0.7).length

  const stats = [
    {
      name: 'Total Market Segments',
      value: segments.length.toString(),
      change: '+12%',
      changeType: 'positive',
      icon: Users,
    },
    {
      name: 'Tracked Competitors',
      value: competitors.length.toString(),
      change: '+2',
      changeType: 'positive',
      icon: Target,
    },
    {
      name: 'High-Priority Risks',
      value: highRisks.toString(),
      change: '-1',
      changeType: 'negative',
      icon: AlertTriangle,
    },
    {
      name: 'Top Opportunities',
      value: topOpportunities.toString(),
      change: '+3',
      changeType: 'positive',
      icon: Lightbulb,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Strategic Dashboard</h1>
          <p className="text-muted-foreground">
            AI-powered insights for your business growth strategy
          </p>
        </div>
        <Button onClick={() => analyzeWithAI('dashboard')}>
          <BarChart3 className="h-4 w-4 mr-2" />
          Generate AI Insights
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.name}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.name}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <Icon className="h-8 w-8 text-muted-foreground" />
                </div>
                <div className="flex items-center mt-4">
                  {stat.changeType === 'positive' ? (
                    <ArrowUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <ArrowDown className="h-4 w-4 text-red-500" />
                  )}
                  <span className={`text-sm ml-1 ${
                    stat.changeType === 'positive' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {stat.change}
                  </span>
                  <span className="text-sm text-muted-foreground ml-1">vs last month</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Market Segmentation Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Market Segmentation Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <SegmentChart data={segments} />
            <div className="mt-4 space-y-2">
              {segments.map((segment, index) => (
                <div key={segment.segmentId} className="flex justify-between items-center">
                  <span className="text-sm">{segment.segmentName}</span>
                  <span className="text-sm font-medium">
                    {segment.segmentSize.toLocaleString()} customers
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Data Upload */}
        <DataUpload />
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        {/* Top Risks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              Top Risks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {risks.slice(0, 3).map((risk) => (
                <div key={risk.riskId} className="space-y-2">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-medium line-clamp-2">
                      {risk.description}
                    </p>
                  </div>
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>Probability: {formatPercent(risk.probability)}</span>
                    <span>Impact: {formatPercent(risk.impact)}</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div 
                      className="bg-orange-500 h-2 rounded-full" 
                      style={{ width: `${risk.probability * risk.impact * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Opportunities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-green-500" />
              Top Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {opportunities.slice(0, 3).map((opportunity) => (
                <div key={opportunity.opportunityId} className="space-y-2">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-medium line-clamp-2">
                      {opportunity.description}
                    </p>
                  </div>
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>Market: {formatCurrency(opportunity.marketSize)}</span>
                    <span>Feasibility: {formatPercent(opportunity.feasibilityScore)}</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ width: `${opportunity.feasibilityScore * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Competitor Landscape */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-500" />
              Competitor Landscape
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {competitors.map((competitor) => (
                <div key={competitor.competitorId} className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium">{competitor.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {competitor.marketPosition}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {competitor.description}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard