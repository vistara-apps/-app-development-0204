import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Target, ExternalLink, TrendingUp, Plus, Search } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

const Competitors = () => {
  const { competitors, analyzeWithAI, isAnalyzing } = useApp()
  const [selectedCompetitor, setSelectedCompetitor] = useState(null)

  const positionColors = {
    'Market Leader': 'bg-red-500/20 text-red-400 border-red-500/30',
    'Growing Challenger': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    'Established Player': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    'Niche Specialist': 'bg-green-500/20 text-green-400 border-green-500/30'
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Competitor Analysis</h1>
          <p className="text-muted-foreground">
            Monitor and analyze your competitive landscape
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Competitor
          </Button>
          <Button 
            onClick={() => analyzeWithAI('competition')}
            disabled={isAnalyzing}
          >
            <Search className="h-4 w-4 mr-2" />
            {isAnalyzing ? 'Analyzing...' : 'Analyze Market'}
          </Button>
        </div>
      </div>

      {/* Competitive Landscape Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Competitive Landscape Map</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {competitors.map((competitor) => (
              <div 
                key={competitor.competitorId}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${
                  selectedCompetitor?.competitorId === competitor.competitorId 
                    ? 'border-primary shadow-md' 
                    : 'border-border'
                }`}
                onClick={() => setSelectedCompetitor(competitor)}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-lg">{competitor.name}</h3>
                  <Badge 
                    variant="outline" 
                    className={positionColors[competitor.marketPosition] || 'bg-secondary'}
                  >
                    {competitor.marketPosition}
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {competitor.description}
                </p>
                
                <div className="flex justify-between items-center">
                  <a 
                    href={`https://${competitor.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {competitor.website}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Competitor Information */}
      {selectedCompetitor && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              {selectedCompetitor.name} - Detailed Analysis
              <Badge 
                variant="outline" 
                className={positionColors[selectedCompetitor.marketPosition]}
              >
                {selectedCompetitor.marketPosition}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
              <div>
                <h4 className="font-medium mb-3">Company Overview</h4>
                <p className="text-muted-foreground mb-4">
                  {selectedCompetitor.description}
                </p>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Website</span>
                    <a 
                      href={`https://${selectedCompetitor.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-sm flex items-center gap-1"
                    >
                      {selectedCompetitor.website}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Market Position</span>
                    <span className="text-sm font-medium">{selectedCompetitor.marketPosition}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Recent Strategic Moves</h4>
                <div className="space-y-2">
                  {selectedCompetitor.strategicMoves.map((move, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{move}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Competitive Analysis Summary */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Market Position Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(
                competitors.reduce((acc, comp) => {
                  acc[comp.marketPosition] = (acc[comp.marketPosition] || 0) + 1
                  return acc
                }, {})
              ).map(([position, count]) => (
                <div key={position} className="flex justify-between items-center">
                  <span className="text-sm">{position}</span>
                  <Badge variant="secondary">{count} competitor{count > 1 ? 's' : ''}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Strategic Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <h4 className="font-medium text-sm mb-1">💡 Key Opportunity</h4>
                <p className="text-sm text-muted-foreground">
                  Market gap identified in AI-powered SMB solutions
                </p>
              </div>
              
              <div className="p-3 bg-yellow-500/10 rounded-lg">
                <h4 className="font-medium text-sm mb-1">⚠️ Competitive Threat</h4>
                <p className="text-sm text-muted-foreground">
                  Market leaders investing heavily in AI capabilities
                </p>
              </div>
              
              <div className="p-3 bg-green-500/10 rounded-lg">
                <h4 className="font-medium text-sm mb-1">✅ Competitive Advantage</h4>
                <p className="text-sm text-muted-foreground">
                  Specialized focus on startup segment differentiation
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Competitors