import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { 
  BarChart3, 
  Users, 
  Target, 
  AlertTriangle, 
  Lightbulb,
  Home,
  Settings
} from 'lucide-react'
import { cn } from '../../lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Segmentation', href: '/segmentation', icon: Users },
  { name: 'Competitors', href: '/competitors', icon: Target },
  { name: 'Risks', href: '/risks', icon: AlertTriangle },
  { name: 'Opportunities', href: '/opportunities', icon: Lightbulb },
]

const Sidebar = () => {
  const location = useLocation()

  return (
    <div className="flex h-full w-64 flex-col bg-card border-r border-border">
      <div className="flex h-16 items-center px-6 border-b border-border">
        <BarChart3 className="h-8 w-8 text-primary" />
        <span className="ml-2 text-xl font-bold">StratifyAI</span>
      </div>
      
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.href
          
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )
              }
            >
              <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
              {item.name}
            </NavLink>
          )
        })}
      </nav>
      
      <div className="p-4 border-t border-border">
        <div className="flex items-center px-3 py-2">
          <div className="flex-shrink-0">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-sm font-medium text-primary-foreground">U</span>
            </div>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium">TechStart Inc.</p>
            <p className="text-xs text-muted-foreground">Pro Plan</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar