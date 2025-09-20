import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { formatCurrency } from '../../lib/utils'

const OpportunityChart = ({ data }) => {
  const chartData = data.map((opportunity, index) => ({
    name: `Opp ${index + 1}`,
    marketSize: opportunity.marketSize / 1000000000, // Convert to billions
    feasibility: opportunity.feasibilityScore * 100,
    alignment: opportunity.alignmentScore * 100,
    description: opportunity.description
  }))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={chartData}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis 
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fill: 'hsl(var(--muted-foreground))' }}
        />
        <YAxis 
          axisLine={false}
          tickLine={false}
          tick={{ fill: 'hsl(var(--muted-foreground))' }}
        />
        <Tooltip 
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              const data = payload[0].payload
              return (
                <div className="bg-card border border-border rounded-lg p-3 shadow-md max-w-xs">
                  <p className="font-medium text-sm mb-2">{data.description}</p>
                  <p className="text-muted-foreground text-xs">
                    Market Size: {formatCurrency(data.marketSize * 1000000000)}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Feasibility: {data.feasibility}%
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Alignment: {data.alignment}%
                  </p>
                </div>
              )
            }
            return null
          }}
        />
        <Bar dataKey="marketSize" fill="hsl(198, 95%, 51%)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default OpportunityChart