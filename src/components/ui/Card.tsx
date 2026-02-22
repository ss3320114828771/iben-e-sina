'use client'

import { ReactNode } from 'react'
import Link from 'next/link'

interface CardProps {
  children: ReactNode
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
  variant?: 'default' | 'glass' | 'outline' | 'elevated' | 'gradient'
  hover?: boolean
  onClick?: () => void
  href?: string
}

interface CardHeaderProps {
  children: ReactNode
  className?: string
  title?: string
  subtitle?: string
  action?: ReactNode
}

interface CardBodyProps {
  children: ReactNode
  className?: string
}

interface CardFooterProps {
  children: ReactNode
  className?: string
  border?: boolean
}

interface CardImageProps {
  src: string
  alt: string
  className?: string
  height?: number
  width?: number
  position?: 'top' | 'bottom' | 'cover'
}

export default function Card({
  children,
  className = '',
  padding = 'md',
  variant = 'default',
  hover = false,
  onClick,
  href
}: CardProps) {
  
  const getVariantClasses = () => {
    switch(variant) {
      case 'glass':
        return 'bg-gray-800/30 backdrop-blur-sm border border-gray-700/50'
      
      case 'outline':
        return 'bg-transparent border-2 border-gray-700'
      
      case 'elevated':
        return 'bg-gray-800 shadow-xl shadow-black/50 border border-gray-700'
      
      case 'gradient':
        return 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700'
      
      default:
        return 'bg-gray-800 border border-gray-700'
    }
  }

  const getPaddingClasses = () => {
    switch(padding) {
      case 'none':
        return ''
      case 'sm':
        return 'p-3'
      case 'md':
        return 'p-5'
      case 'lg':
        return 'p-7'
      default:
        return 'p-5'
    }
  }

  const baseClasses = `
    rounded-xl overflow-hidden
    transition-all duration-300
    ${getVariantClasses()}
    ${getPaddingClasses()}
    ${hover ? 'hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-500/30 cursor-pointer' : ''}
    ${onClick || href ? 'cursor-pointer' : ''}
    ${className}
  `

  const content = (
    <div className={baseClasses} onClick={onClick}>
      {children}
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="block">
        {content}
      </Link>
    )
  }

  return content
}

// Card Header Component
export function CardHeader({ 
  children, 
  className = '',
  title,
  subtitle,
  action
}: CardHeaderProps) {
  return (
    <div className={`border-b border-gray-700 pb-4 mb-4 ${className}`}>
      {title && (
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          {action && <div>{action}</div>}
        </div>
      )}
      {subtitle && (
        <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
      )}
      {children}
    </div>
  )
}

// Card Body Component
export function CardBody({ children, className = '' }: CardBodyProps) {
  return (
    <div className={`text-gray-300 ${className}`}>
      {children}
    </div>
  )
}

// Card Footer Component
export function CardFooter({ 
  children, 
  className = '',
  border = true 
}: CardFooterProps) {
  return (
    <div className={`
      ${border ? 'border-t border-gray-700 pt-4 mt-4' : ''}
      ${className}
    `}>
      {children}
    </div>
  )
}

// Card Image Component
export function CardImage({ 
  src, 
  alt, 
  className = '',
  height,
  width,
  position = 'top'
}: CardImageProps) {
  return (
    <div className={`
      relative overflow-hidden
      ${position === 'top' ? '-mt-5 -mx-5 mb-4' : ''}
      ${position === 'bottom' ? '-mb-5 -mx-5 mt-4' : ''}
      ${position === 'cover' ? 'absolute inset-0 -z-10' : ''}
    `}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        height={height}
        width={width}
        className={`
          w-full object-cover
          ${position === 'cover' ? 'h-full' : 'h-48'}
          ${className}
        `}
      />
      {position === 'cover' && (
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
      )}
    </div>
  )
}

// Card Grid Component
export function CardGrid({
  children,
  columns = 3,
  gap = 'md',
  className = ''
}: {
  children: ReactNode
  columns?: 1 | 2 | 3 | 4
  gap?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  }

  const gapSizes = {
    sm: 'gap-3',
    md: 'gap-5',
    lg: 'gap-7'
  }

  return (
    <div className={`grid ${gridCols[columns]} ${gapSizes[gap]} ${className}`}>
      {children}
    </div>
  )
}

// Card Stats Component
export function CardStats({
  items,
  columns = 3
}: {
  items: { label: string; value: string | number; icon?: ReactNode }[]
  columns?: 2 | 3 | 4
}) {
  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4'
  }

  return (
    <div className={`grid ${gridCols[columns]} gap-3`}>
      {items.map((item, index) => (
        <div key={index} className="bg-gray-700/30 rounded-lg p-3 text-center">
          {item.icon && <div className="text-xl mb-1">{item.icon}</div>}
          <div className="text-lg font-bold text-white">{item.value}</div>
          <div className="text-xs text-gray-400">{item.label}</div>
        </div>
      ))}
    </div>
  )
}

// Card Divider Component
export function CardDivider({
  className = ''
}: {
  className?: string
}) {
  return (
    <hr className={`border-gray-700 my-4 ${className}`} />
  )
}