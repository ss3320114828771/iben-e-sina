'use client'

import { ButtonHTMLAttributes, ReactNode } from 'react'
import Link from 'next/link'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'warning'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  fullWidth?: boolean
  loading?: boolean
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  href?: string
  onClick?: () => void
  className?: string
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  icon,
  iconPosition = 'left',
  href,
  onClick,
  className = '',
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  
  const getVariantClasses = () => {
    switch(variant) {
      case 'primary':
        return 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25'
      
      case 'secondary':
        return 'bg-gray-700 hover:bg-gray-600 text-white'
      
      case 'outline':
        return 'border-2 border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white bg-transparent'
      
      case 'ghost':
        return 'text-gray-400 hover:text-white hover:bg-gray-800 bg-transparent'
      
      case 'danger':
        return 'bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white shadow-lg shadow-red-500/25'
      
      case 'success':
        return 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg shadow-green-500/25'
      
      case 'warning':
        return 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-lg shadow-yellow-500/25'
      
      default:
        return 'bg-blue-600 hover:bg-blue-700 text-white'
    }
  }

  const getSizeClasses = () => {
    switch(size) {
      case 'xs':
        return 'px-2 py-1 text-xs gap-1 rounded'
      case 'sm':
        return 'px-3 py-1.5 text-sm gap-1.5 rounded-md'
      case 'md':
        return 'px-4 py-2 text-base gap-2 rounded-lg'
      case 'lg':
        return 'px-6 py-3 text-lg gap-2.5 rounded-lg'
      case 'xl':
        return 'px-8 py-4 text-xl gap-3 rounded-xl'
      default:
        return 'px-4 py-2 text-base gap-2 rounded-lg'
    }
  }

  const baseClasses = `
    inline-flex items-center justify-center font-medium
    transition-all duration-300 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900
    disabled:opacity-50 disabled:cursor-not-allowed
    ${fullWidth ? 'w-full' : ''}
    ${loading ? 'cursor-wait' : ''}
    ${getVariantClasses()}
    ${getSizeClasses()}
    ${className}
  `

  const content = (
    <>
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      
      {icon && iconPosition === 'left' && !loading && (
        <span className="inline-flex">{icon}</span>
      )}
      
      <span>{children}</span>
      
      {icon && iconPosition === 'right' && !loading && (
        <span className="inline-flex">{icon}</span>
      )}
    </>
  )

  if (href) {
    return (
      <Link 
        href={href} 
        className={baseClasses}
        onClick={onClick}
      >
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      className={baseClasses}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {content}
    </button>
  )
}

// Icon button variant for circular buttons
export function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  onClick,
  className = '',
  ...props
}: {
  icon: ReactNode
  label: string
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  onClick?: () => void
  className?: string
}) {
  const sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg'
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`
        inline-flex items-center justify-center rounded-full
        transition-all duration-300
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900
        ${variant === 'primary' ? 'bg-blue-600 hover:bg-blue-700 text-white' : ''}
        ${variant === 'secondary' ? 'bg-gray-700 hover:bg-gray-600 text-white' : ''}
        ${variant === 'outline' ? 'border border-gray-600 hover:border-gray-500 text-gray-400 hover:text-white' : ''}
        ${variant === 'ghost' ? 'text-gray-400 hover:text-white hover:bg-gray-800' : ''}
        ${variant === 'danger' ? 'bg-red-600 hover:bg-red-700 text-white' : ''}
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      {icon}
    </button>
  )
}

// Button group component
export function ButtonGroup({
  children,
  orientation = 'horizontal',
  className = ''
}: {
  children: ReactNode
  orientation?: 'horizontal' | 'vertical'
  className?: string
}) {
  return (
    <div
      className={`
        inline-flex
        ${orientation === 'horizontal' ? 'flex-row' : 'flex-col'}
        ${orientation === 'horizontal' ? 'divide-x' : 'divide-y'}
        divide-gray-700 border border-gray-700 rounded-lg overflow-hidden
        ${className}
      `}
    >
      {children}
    </div>
  )
}