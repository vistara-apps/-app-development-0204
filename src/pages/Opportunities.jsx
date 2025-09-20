import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Progress } from '../components/ui/progress'
import { Lightbulb, TrendingUp, DollarSign, Plus, Star } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import OpportunityChart from '../components/charts/OpportunityChart'
import { formatCurrency, formatPercent } from '../lib/utils'

const Opportunities = () => {
  const { opportunities, analyzeWithAI, isAnalyzing } = useApp()
  const [selectedOpportunity, setSelectedOpportunity] = useState(null)

  const getOpportunityScore = (opportunity) => {
    // Weighted score: 40% feasibility, 30% market size (normalized), 30% alignment
    const normalizedMarketSize = Math.min(opportunity.marketSize / 10000000000, 1) // Normalize to $10B max
    return (
      (opportunity.feasibilityScore * 0.4) +
      (normalizedMarketSize * 0.3) +
      (opportunity.alignmentScore * 0.3)
    )
  }

  const getOpportunityLevel = (score) => {
    if (score >= 0.8) return { level: 'Excellent', color: 'bg-green-500', textColor: 'text-green-400' }
    if (score >= 0.7) return { level: 'Very Good', color: 'bg-blue-500', textColor: 'text-blue-400' }
    if (score >= 0.6) return { level: 'Good', color: 'bg-yellow-500', textColor: 'text-yellow-400' }
    return { level: 'Fair', color: 'bg-gray-500', textColor: 'text-gray-400' }
  }

  const sortedOpportunities = [...opportunities].sort((a, b) => 
    getOpportunityScore(b) - getOpportunityScore(a)
  )

  const totalMarketSize = opportunities.reduce((sum, opp) => sum + opp.marketSize, 0)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Strategic Opportunities</h1>
          <p className="text-muted-foreground">
            AI-identified growth opportunities ranked by potential impact
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Opportunity
          </Button>
          <Button 
            onClick={() => analyzeWithAI('opportunity')}
            disabled={isAnalyzing}
          >
            <Lightbulb className="h-4 w-4 mr-2" />
            {isAnalyzing ? 'Analyzing...' : 'Find Opportunities'}
          </Button>
        </div>
      </div>

      {/* Opportunity Overview */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Lightbulb className="h-8 w-8 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">{opportunities.length}</p>
            <p className="text-sm text-muted-foreground">Total Opportunities</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <DollarSign className="h-8 w-8 mx-auto mb-2 text-green-500" />
            <p className="text-xl font-bold">{formatCurrency(totalMarketSize)}</p>
            <p className="text-sm text-muted-foreground">Combined Market Size</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <Star className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
            <p className="text-2xl font-bold">
              {opportunities.filter(opp => getOpportunityScore(opp) >= 0.8).length}
            </p>
            <p className="text-sm text-muted-foreground">High-Priority</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="h-8 w-8 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl font-bold">
              {formatPercent(
                opportunities.reduce((sum, opp) => sum + opp.feasibilityScore, 0) / opportunities.length
              )}
            </p>
            <p className="text-sm text-muted-foreground">Avg Feasibility</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Market Size Visualization */}
        <Card>
          <CardHeader>
            <CardTitle>Market Size Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <OpportunityChart data={opportunities} />
          </CardContent>
        </Card>

        {/* Top Opportunities Ranking */}
        <Card>
          <CardHeader>
            <CardTitle>Opportunity Priority Ranking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sortedOpportunities.map((opportunity, index) => {
                const score = getOpportunityScore(opportunity)
                const level = getOpportunityLevel(score)
                
                return (
                  <div 
                    key={opportunity.opportunityId}
                    className="p-3 border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors"
                    onClick={() => setSelectedOpportunity(opportunity)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">#{index + 1}</span>
                        {index < 3 && <Star className="h-4 w-4 text-yellow-500" />}
                      </div>
                      <Badge variant="outline" className={level.textColor}>
                        {level.level}
                      </Badge>
                    </div>
                    
                    <p className="text-sm font-medium mb-2 line-clamp-2">
                      {opportunity.description}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Market: {formatCurrency(opportunity.marketSize)}</span>
                        <span>Score: {(score * 100).toFixed(0)}%</span>
                      </div>
                      <Progress value={score * 100} className="h-2" />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Opportunity Analysis */}
      {selectedOpportunity && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Opportunity Analysis
              <Badge 
                variant="outline" 
                className={getOpportunityLevel(getOpportunityScore(selectedOpportunity)).textColor}
              >
                {getOpportunityLevel(getOpportunityScore(selectedOpportunity)).level}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Opportunity Description</h4>
                  <p className="text-muted-foreground">{selectedOpportunity.description}</p>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Scoring Breakdown</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Feasibility Score</span>
                        <span className="text-sm font-medium">
                          {formatPercent(selectedOpportunity.feasibilityScore)}
                        </span>
                      </div>
                      <Progress value={selectedOpportunity.feasibilityScore * 100} />
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Strategic Alignment</span>
                        <span className="text-sm font-medium">
                          {formatPercent(selectedOpportunity.alignmentScore)}
                        </span>
                      </div>
                      <Progress value={selectedOpportunity.alignmentScore * 100} />
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Market Size</span>
                        <span className="text-sm font-medium">
                          {formatCurrency(selectedOpportunity.marketSize)}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Estimated total addressable market
                      </div>
                    </div>
                    
                    <div className="pt-2 border-t">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Overall Priority Score</span>
                        <span className="text-sm font-bold">
                          {formatPercent(getOpportunityScore(selectedOpportunity))}
                        </span>
                      </div>
                      <Progress 
                        value={getOpportunityScore(selectedOpportunity) * 100} 
                        className="h-3"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-primary/10 rounded-lg">
                  <h4 className="font-medium text-sm mb-2">💡 AI Recommendations</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>• Conduct market validation with target segment</p>
                    <p>• Develop MVP within 90 days</p>
                    <p>• Allocate 20% of development resources</p>
                    <p>• Establish key partnerships early</p>
                  </div>
                </div>
                
                <div className="p-4 bg-green-500/10 rounded-lg">
                  <h4 className="font-medium text-sm mb-2">✅ Success Factors</h4>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>• Strong product-market fit indicators</p>
                    <p>• Clear differentiation from competitors</p>
                    <p>• Scalable business model</p>
                  </div>
                </div>
                
                <div className="p-4 bg-yellow-500/10 rounded-lg">
                  <h4 className="font-medium text-sm mb-2">⚠️ Key Risks</h4>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>• Technical complexity challenges</p>
                    <p>• Longer sales cycles than anticipated</p>
                    <p>• Resource allocation conflicts</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Strategic Opportunity Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Strategic Opportunity Portfolio</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
            {sortedOpportunities.slice(0, 3).map((opportunity, index) => {
              const score = getOpportunityScore(opportunity)
              const level = getOpportunityLevel(score)
              const priority = ['Primary', 'Secondary', 'Tertiary'][index]
              
              return (
                <div key={opportunity.opportunityId} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <h3 className="font-medium">{priority} Opportunity</h3>
                  </div>
                  
                  <Card className="border-2 border-primary/20">
                    <CardContent className="p-4">
                      <p className="text-sm font-medium mb-2 line-clamp-2">
                        {opportunity.description}
                      </p>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Priority Score</span>
                          <span className="font-medium">{(score * 100).toFixed(0)}%</span>
                        </div>
                        <Progress value={score * 100} />
                        
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Market Size</span>
                          <span className="font-medium">{formatCurrency(opportunity.marketSize)}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Opportunities