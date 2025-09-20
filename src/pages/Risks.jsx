import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Progress } from '../components/ui/progress'
import { AlertTriangle, Shield, TrendingDown, Plus } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import RiskChart from '../components/charts/RiskChart'
import { formatPercent } from '../lib/utils'

const Risks = () => {
  const { risks, analyzeWithAI, isAnalyzing } = useApp()
  const [selectedRisk, setSelectedRisk] = useState(null)

  const getRiskLevel = (probability, impact) => {
    const score = probability * impact
    if (score >= 0.7) return { level: 'Critical', color: 'bg-red-500', textColor: 'text-red-400' }
    if (score >= 0.5) return { level: 'High', color: 'bg-orange-500', textColor: 'text-orange-400' }
    if (score >= 0.3) return { level: 'Medium', color: 'bg-yellow-500', textColor: 'text-yellow-400' }
    return { level: 'Low', color: 'bg-green-500', textColor: 'text-green-400' }
  }

  const riskStats = {
    total: risks.length,
    critical: risks.filter(r => r.probability * r.impact >= 0.7).length,
    high: risks.filter(r => r.probability * r.impact >= 0.5 && r.probability * r.impact < 0.7).length,
    medium: risks.filter(r => r.probability * r.impact >= 0.3 && r.probability * r.impact < 0.5).length,
    low: risks.filter(r => r.probability * r.impact < 0.3).length
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Risk Assessment</h1>
          <p className="text-muted-foreground">
            AI-powered risk analysis and mitigation strategies
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Risk
          </Button>
          <Button 
            onClick={() => analyzeWithAI('risk')}
            disabled={isAnalyzing}
          >
            <Shield className="h-4 w-4 mr-2" />
            {isAnalyzing ? 'Analyzing...' : 'Assess Risks'}
          </Button>
        </div>
      </div>

      {/* Risk Overview Stats */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-5">
        <Card>
          <CardContent className="p-4 text-center">
            <AlertTriangle className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-2xl font-bold">{riskStats.total}</p>
            <p className="text-sm text-muted-foreground">Total Risks</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="w-8 h-8 bg-red-500 rounded mx-auto mb-2" />
            <p className="text-2xl font-bold">{riskStats.critical}</p>
            <p className="text-sm text-muted-foreground">Critical</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="w-8 h-8 bg-orange-500 rounded mx-auto mb-2" />
            <p className="text-2xl font-bold">{riskStats.high}</p>
            <p className="text-sm text-muted-foreground">High</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="w-8 h-8 bg-yellow-500 rounded mx-auto mb-2" />
            <p className="text-2xl font-bold">{riskStats.medium}</p>
            <p className="text-sm text-muted-foreground">Medium</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="w-8 h-8 bg-green-500 rounded mx-auto mb-2" />
            <p className="text-2xl font-bold">{riskStats.low}</p>
            <p className="text-sm text-muted-foreground">Low</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Risk Matrix Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Risk Probability vs Impact Matrix</CardTitle>
          </CardHeader>
          <CardContent>
            <RiskChart data={risks} />
            <div className="mt-4 text-sm text-muted-foreground">
              <p>Risks positioned in the upper-right quadrant require immediate attention</p>
            </div>
          </CardContent>
        </Card>

        {/* Risk Priority List */}
        <Card>
          <CardHeader>
            <CardTitle>Risk Priority Ranking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {risks
                .sort((a, b) => (b.probability * b.impact) - (a.probability * a.impact))
                .map((risk, index) => {
                  const riskInfo = getRiskLevel(risk.probability, risk.impact)
                  const riskScore = risk.probability * risk.impact
                  
                  return (
                    <div 
                      key={risk.riskId}
                      className="p-3 border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors"
                      onClick={() => setSelectedRisk(risk)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-medium">#{index + 1}</span>
                        <Badge variant="outline" className={riskInfo.textColor}>
                          {riskInfo.level}
                        </Badge>
                      </div>
                      
                      <p className="text-sm mb-3 line-clamp-2">{risk.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>Risk Score</span>
                          <span>{(riskScore * 100).toFixed(1)}%</span>
                        </div>
                        <Progress value={riskScore * 100} className="h-2" />
                      </div>
                    </div>
                  )
                })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Risk Analysis */}
      {selectedRisk && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Risk Analysis: {selectedRisk.description}
              <Badge 
                variant="outline" 
                className={getRiskLevel(selectedRisk.probability, selectedRisk.impact).textColor}
              >
                {getRiskLevel(selectedRisk.probability, selectedRisk.impact).level}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Risk Assessment</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Probability</span>
                        <span className="text-sm font-medium">
                          {formatPercent(selectedRisk.probability)}
                        </span>
                      </div>
                      <Progress value={selectedRisk.probability * 100} />
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Impact</span>
                        <span className="text-sm font-medium">
                          {formatPercent(selectedRisk.impact)}
                        </span>
                      </div>
                      <Progress value={selectedRisk.impact * 100} />
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Overall Risk Score</span>
                        <span className="text-sm font-bold">
                          {formatPercent(selectedRisk.probability * selectedRisk.impact)}
                        </span>
                      </div>
                      <Progress 
                        value={(selectedRisk.probability * selectedRisk.impact) * 100} 
                        className="h-3"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Mitigation Strategies</h4>
                <div className="space-y-2">
                  {selectedRisk.mitigationSuggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{suggestion}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                  <h5 className="font-medium text-sm mb-1">💡 AI Recommendation</h5>
                  <p className="text-sm text-muted-foreground">
                    Prioritize implementing the first two mitigation strategies within the next 30 days 
                    to reduce overall risk score by an estimated 40%.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Risk Trends and Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Risk Management Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
            <div className="p-4 bg-red-500/10 rounded-lg">
              <TrendingDown className="h-6 w-6 text-red-400 mb-2" />
              <h4 className="font-medium text-sm mb-1">Immediate Action Required</h4>
              <p className="text-sm text-muted-foreground">
                {riskStats.critical + riskStats.high} risks need attention within 30 days
              </p>
            </div>
            
            <div className="p-4 bg-yellow-500/10 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-yellow-400 mb-2" />
              <h4 className="font-medium text-sm mb-1">Monitor Closely</h4>
              <p className="text-sm text-muted-foreground">
                {riskStats.medium} medium-priority risks to track regularly
              </p>
            </div>
            
            <div className="p-4 bg-green-500/10 rounded-lg">
              <Shield className="h-6 w-6 text-green-400 mb-2" />
              <h4 className="font-medium text-sm mb-1">Well Managed</h4>
              <p className="text-sm text-muted-foreground">
                {riskStats.low} low-priority risks are under control
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Risks