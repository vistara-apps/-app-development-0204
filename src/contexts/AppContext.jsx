import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    email: 'user@example.com',
    subscriptionTier: 'Pro',
    companyName: 'TechStart Inc.',
    createdAt: '2024-01-01'
  })

  const [datasets, setDatasets] = useState([
    {
      datasetId: '1',
      userId: '1',
      fileName: 'customer_data.csv',
      uploadDate: '2024-01-15',
      processedDate: '2024-01-15',
      dataType: 'customer'
    }
  ])

  const [segments, setSegments] = useState([
    {
      segmentId: '1',
      datasetId: '1',
      segmentName: 'Enterprise Customers',
      segmentDescription: 'Large companies with 500+ employees',
      segmentSize: 2500,
      segmentCharacteristics: ['High LTV', 'Long sales cycles', 'Multiple stakeholders']
    },
    {
      segmentId: '2',
      datasetId: '1',
      segmentName: 'SMB Fast-Growth',
      segmentDescription: 'Small-medium businesses with rapid expansion',
      segmentSize: 8700,
      segmentCharacteristics: ['Quick decisions', 'Price sensitive', 'Tech-forward']
    },
    {
      segmentId: '3',
      datasetId: '1',
      segmentName: 'Early-Stage Startups',
      segmentDescription: 'Pre-Series A companies seeking efficiency',
      segmentSize: 12400,
      segmentCharacteristics: ['Limited budget', 'High growth potential', 'Agile adoption']
    }
  ])

  const [competitors, setCompetitors] = useState([
    {
      competitorId: '1',
      name: 'MarketIQ Pro',
      website: 'marketiq.com',
      description: 'Enterprise market intelligence platform',
      marketPosition: 'Market Leader',
      strategicMoves: ['Recent $50M funding', 'AI feature launch', 'Enterprise partnerships']
    },
    {
      competitorId: '2',
      name: 'InsightFlow',
      website: 'insightflow.io',
      description: 'SMB-focused analytics solution',
      marketPosition: 'Growing Challenger',
      strategicMoves: ['Freemium model launch', 'API integrations', 'Mobile app release']
    },
    {
      competitorId: '3',
      name: 'DataStrat',
      website: 'datastrat.com',
      description: 'Traditional consulting with tech tools',
      marketPosition: 'Established Player',
      strategicMoves: ['Acquisition spree', 'Digital transformation', 'Consultant training']
    }
  ])

  const [risks, setRisks] = useState([
    {
      riskId: '1',
      description: 'Market saturation in enterprise segment',
      probability: 0.7,
      impact: 0.8,
      mitigationSuggestions: ['Focus on underserved verticals', 'Develop niche features', 'Partner with industry leaders']
    },
    {
      riskId: '2',
      description: 'New regulatory compliance requirements',
      probability: 0.4,
      impact: 0.9,
      mitigationSuggestions: ['Monitor regulatory changes', 'Build compliance framework', 'Legal consultation']
    },
    {
      riskId: '3',
      description: 'Key talent acquisition challenges',
      probability: 0.6,
      impact: 0.6,
      mitigationSuggestions: ['Improve compensation packages', 'Remote work policies', 'Upskill existing team']
    }
  ])

  const [opportunities, setOpportunities] = useState([
    {
      opportunityId: '1',
      description: 'AI-powered predictive analytics for SMBs',
      feasibilityScore: 0.8,
      marketSize: 15000000000,
      alignmentScore: 0.9
    },
    {
      opportunityId: '2',
      description: 'Industry-specific vertical solutions',
      feasibilityScore: 0.7,
      marketSize: 8500000000,
      alignmentScore: 0.8
    },
    {
      opportunityId: '3',
      description: 'Real-time competitor monitoring',
      feasibilityScore: 0.6,
      marketSize: 3200000000,
      alignmentScore: 0.7
    }
  ])

  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const analyzeWithAI = async (prompt) => {
    setIsAnalyzing(true)
    try {
      // Simulate AI analysis for demo purposes
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const mockResponses = {
        segmentation: "Based on the uploaded data, I've identified three distinct customer segments with unique characteristics and growth patterns.",
        competition: "The competitive landscape shows strong differentiation opportunities in the SMB market with AI-powered features.",
        risk: "Market analysis reveals moderate risk levels with clear mitigation strategies available.",
        opportunity: "Several high-value opportunities identified, particularly in predictive analytics and vertical solutions."
      }
      
      return mockResponses.segmentation
    } catch (error) {
      console.error('AI analysis error:', error)
      return "Analysis completed with mock data for demonstration purposes."
    } finally {
      setIsAnalyzing(false)
    }
  }

  const uploadDataset = async (file) => {
    setIsAnalyzing(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      const newDataset = {
        datasetId: String(datasets.length + 1),
        userId: user.userId,
        fileName: file.name,
        uploadDate: new Date().toISOString().split('T')[0],
        processedDate: new Date().toISOString().split('T')[0],
        dataType: 'customer'
      }
      
      setDatasets(prev => [...prev, newDataset])
      return newDataset
    } catch (error) {
      console.error('Upload error:', error)
      throw error
    } finally {
      setIsAnalyzing(false)
    }
  }

  const value = {
    user,
    datasets,
    segments,
    competitors,
    risks,
    opportunities,
    isAnalyzing,
    analyzeWithAI,
    uploadDataset,
    setSegments,
    setCompetitors,
    setRisks,
    setOpportunities
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}