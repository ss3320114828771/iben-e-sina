'use client'

import { ReactNode } from 'react'
import Link from 'next/link'

interface StatsCardProps {
  title: string
  value: string | number
  icon?: ReactNode
  change?: number
  changeLabel?: string
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'pink' | 'indigo'
  link?: string
  loading?: boolean
  trend?: 'up' | 'down' | 'neutral'
  description?: string
  onClick?: () => void
  className?: string
}

interface StatsGridProps {
  children: ReactNode
  columns?: 1 | 2 | 3 | 4
  gap?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function StatsCard({
  title,
  value,
  icon,
  change,
  changeLabel = 'from last period',
  color = 'blue',
  link,
  loading = false,
  trend,
  description,
  onClick,
  className = ''
}: StatsCardProps) {
  
  const getColorClasses = () => {
    switch(color) {
      case 'blue':
        return {
          bg: 'bg-blue-500/10',
          text: 'text-blue-500',
          border: 'border-blue-500/20',
          hover: 'hover:border-blue-500/40'
        }
      case 'green':
        return {
          bg: 'bg-green-500/10',
          text: 'text-green-500',
          border: 'border-green-500/20',
          hover: 'hover:border-green-500/40'
        }
      case 'red':
        return {
          bg: 'bg-red-500/10',
          text: 'text-red-500',
          border: 'border-red-500/20',
          hover: 'hover:border-red-500/40'
        }
      case 'yellow':
        return {
          bg: 'bg-yellow-500/10',
          text: 'text-yellow-500',
          border: 'border-yellow-500/20',
          hover: 'hover:border-yellow-500/40'
        }
      case 'purple':
        return {
          bg: 'bg-purple-500/10',
          text: 'text-purple-500',
          border: 'border-purple-500/20',
          hover: 'hover:border-purple-500/40'
        }
      case 'pink':
        return {
          bg: 'bg-pink-500/10',
          text: 'text-pink-500',
          border: 'border-pink-500/20',
          hover: 'hover:border-pink-500/40'
        }
      case 'indigo':
        return {
          bg: 'bg-indigo-500/10',
          text: 'text-indigo-500',
          border: 'border-indigo-500/20',
          hover: 'hover:border-indigo-500/40'
        }
      default:
        return {
          bg: 'bg-blue-500/10',
          text: 'text-blue-500',
          border: 'border-blue-500/20',
          hover: 'hover:border-blue-500/40'
        }
    }
  }

  const getTrendIcon = () => {
    if (trend === 'up') return '↑'
    if (trend === 'down') return '↓'
    return '→'
  }

  const getTrendColor = () => {
    if (trend === 'up') return 'text-green-500'
    if (trend === 'down') return 'text-red-500'
    return 'text-gray-500'
  }

  const colors = getColorClasses()

  const CardContent = () => (
    <div 
      className={`
        relative p-6 bg-gray-800/50 backdrop-blur-sm rounded-2xl 
        border border-gray-700 transition-all duration-300
        ${onClick || link ? 'cursor-pointer hover:scale-105 hover:shadow-xl' : ''}
        ${colors.border} ${colors.hover}
        ${className}
      `}
      onClick={onClick}
    >
      {loading ? (
        // Loading State
        <div className="space-y-3">
          <div className="h-4 w-20 bg-gray-700 rounded animate-pulse"></div>
          <div className="h-8 w-32 bg-gray-700 rounded animate-pulse"></div>
          <div className="h-4 w-24 bg-gray-700 rounded animate-pulse"></div>
        </div>
      ) : (
        <>
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <p className="text-sm font-medium text-gray-400">{title}</p>
            {icon && (
              <div className={`p-2 rounded-lg ${colors.bg} ${colors.text}`}>
                {icon}
              </div>
            )}
          </div>

          {/* Value */}
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">{value}</span>
            {description && (
              <span className="text-sm text-gray-500">{description}</span>
            )}
          </div>

          {/* Change Indicator */}
          {change !== undefined && (
            <div className="flex items-center gap-2 mt-2">
              <span className={`text-sm font-medium ${getTrendColor()}`}>
                {getTrendIcon()} {Math.abs(change)}%
              </span>
              <span className="text-xs text-gray-500">{changeLabel}</span>
            </div>
          )}

          {/* Mini Sparkline (optional) */}
          {trend && (
            <div className="absolute bottom-4 right-4 opacity-20">
              <svg width="60" height="30" viewBox="0 0 60 30">
                <path
                  d="M0 20 L10 15 L20 25 L30 10 L40 20 L50 5 L60 15"
                  stroke={colors.text}
                  fill="none"
                  strokeWidth="2"
                />
              </svg>
            </div>
          )}
        </>
      )}
    </div>
  )

  if (link) {
    return (
      <Link href={link} className="block">
        <CardContent />
      </Link>
    )
  }

  return <CardContent />
}

// Stats Card with Icon (simplified)
export function IconStatsCard({
  icon,
  title,
  value,
  color = 'blue',
  className = ''
}: {
  icon: ReactNode
  title: string
  value: string | number
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple'
  className?: string
}) {
  const colors = {
    blue: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    green: 'bg-green-500/10 text-green-500 border-green-500/20',
    red: 'bg-red-500/10 text-red-500 border-red-500/20',
    yellow: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    purple: 'bg-purple-500/10 text-purple-500 border-purple-500/20'
  }

  return (
    <div className={`
      p-4 bg-gray-800/50 backdrop-blur-sm rounded-xl 
      border border-gray-700 ${colors[color]} ${className}
    `}>
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${colors[color]}`}>
          {icon}
        </div>
        <div>
          <p className="text-sm text-gray-400">{title}</p>
          <p className="text-xl font-bold text-white">{value}</p>
        </div>
      </div>
    </div>
  )
}

// Stats Grid Component
export function StatsGrid({
  children,
  columns = 4,
  gap = 'md',
  className = ''
}: StatsGridProps) {
  
  const getGridCols = () => {
    switch(columns) {
      case 1: return 'grid-cols-1'
      case 2: return 'grid-cols-1 md:grid-cols-2'
      case 3: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      case 4: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      default: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
    }
  }

  const getGap = () => {
    switch(gap) {
      case 'sm': return 'gap-3'
      case 'md': return 'gap-4'
      case 'lg': return 'gap-6'
      default: return 'gap-4'
    }
  }

  return (
    <div className={`grid ${getGridCols()} ${getGap()} ${className}`}>
      {children}
    </div>
  )
}

// Mini Stats Card (for compact dashboards)
export function MiniStatsCard({
  title,
  value,
  icon,
  color = 'blue',
  className = ''
}: {
  title: string
  value: string | number
  icon?: ReactNode
  color?: 'blue' | 'green' | 'red' | 'yellow'
  className?: string
}) {
  const colors = {
    blue: 'bg-blue-500/10 text-blue-500',
    green: 'bg-green-500/10 text-green-500',
    red: 'bg-red-500/10 text-red-500',
    yellow: 'bg-yellow-500/10 text-yellow-500'
  }

  return (
    <div className={`p-3 bg-gray-800/30 rounded-lg ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500">{title}</p>
          <p className="text-lg font-bold text-white">{value}</p>
        </div>
        {icon && (
          <div className={`p-2 rounded-lg ${colors[color]}`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}

// Progress Stats Card
export function ProgressStatsCard({
  title,
  value,
  total,
  icon,
  color = 'blue',
  className = ''
}: {
  title: string
  value: number
  total: number
  icon?: ReactNode
  color?: 'blue' | 'green' | 'red' | 'yellow'
  className?: string
}) {
  const percentage = Math.round((value / total) * 100)
  
  const colors = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500'
  }

  return (
    <div className={`p-4 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon && <span className="text-xl">{icon}</span>}
          <p className="text-sm text-gray-400">{title}</p>
        </div>
        <span className="text-sm font-medium text-white">{value}/{total}</span>
      </div>
      
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colors[color]} rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      <p className="text-right text-xs text-gray-500 mt-2">{percentage}% complete</p>
    </div>
  )
}

// Comparison Stats Card
export function ComparisonStatsCard({
  title,
  current,
  previous,
  icon,
  color = 'blue',
  className = ''
}: {
  title: string
  current: number
  previous: number
  icon?: ReactNode
  color?: 'blue' | 'green' | 'red' | 'yellow'
  className?: string
}) {
  const change = previous ? ((current - previous) / previous) * 100 : 0
  const isPositive = change > 0

  return (
    <div className={`p-4 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 ${className}`}>
      <div className="flex items-center gap-2 mb-3">
        {icon && <span className="text-xl">{icon}</span>}
        <p className="text-sm text-gray-400">{title}</p>
      </div>
      
      <div className="flex items-baseline justify-between">
        <span className="text-2xl font-bold text-white">{current}</span>
        <span className={`text-sm ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {isPositive ? '↑' : '↓'} {Math.abs(change).toFixed(1)}%
        </span>
      </div>
      
      <p className="text-xs text-gray-500 mt-1">Previous: {previous}</p>
    </div>
  )
}