import React from 'react'
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const RiskChart = ({ data }) => {
  const chartData = data.map((risk, index) => ({
    x: risk.probability * 100,
    y: risk.impact * 100,
    name: risk.description,
    riskScore: (risk.probability * risk.impact * 100).toFixed(1)
  }))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <ScatterChart
        margin={{
          top: 20,
          right: 20,
          bottom: 20,
          left: 20,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis 
          type="number" 
          dataKey="x" 
          name="Probability"
          unit="%"
          domain={[0, 100]}
          axisLine={false}
          tickLine={false}
          tick={{ fill: 'hsl(var(--muted-foreground))' }}
        />
        <YAxis 
          type="number" 
          dataKey="y" 
          name="Impact"
          unit="%"
          domain={[0, 100]}
          axisLine={false}
          tickLine={false}
          tick={{ fill: 'hsl(var(--muted-foreground))' }}
        />
        <Tooltip 
          cursor={{ strokeDasharray: '3 3' }}
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const data = payload[0].payload
              return (
                <div className="bg-card border border-border rounded-lg p-3 shadow-md">
                  <p className="font-medium text-sm">{data.name}</p>
                  <p className="text-muted-foreground text-xs">
                    Probability: {data.x}% | Impact: {data.y}%
                  </p>
                  <p className="text-primary text-xs font-medium">
                    Risk Score: {data.riskScore}
                  </p>
                </div>
              )
            }
            return null
          }}
        />
        <Scatter name="Risks" data={chartData} fill="hsl(198, 95%, 51%)" />
      </ScatterChart>
    </ResponsiveContainer>
  )
}

export default RiskChart