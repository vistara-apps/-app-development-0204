import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import DashboardLayout from './components/layout/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Segmentation from './pages/Segmentation'
import Competitors from './pages/Competitors'
import Risks from './pages/Risks'
import Opportunities from './pages/Opportunities'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="segmentation" element={<Segmentation />} />
            <Route path="competitors" element={<Competitors />} />
            <Route path="risks" element={<Risks />} />
            <Route path="opportunities" element={<Opportunities />} />
          </Route>
        </Routes>
      </div>
    </AppProvider>
  )
}

export default App