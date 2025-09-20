import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

const COLORS = ['hsl(198, 95%, 51%)', 'hsl(262, 83%, 58%)', 'hsl(142, 76%, 36%)', 'hsl(346, 87%, 43%)']

const SegmentChart = ({ data }) => {
  const chartData = data.map((segment, index) => ({
    name: segment.segmentName,
    value: segment.segmentSize,
    color: COLORS[index % COLORS.length]
  }))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => [value.toLocaleString(), 'Customers']} />
      </PieChart>
    </ResponsiveContainer>
  )
}

export default SegmentChart