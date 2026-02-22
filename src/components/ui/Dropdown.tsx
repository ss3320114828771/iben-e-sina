'use client'

import { useState, useEffect, useRef, ReactNode } from 'react'
import Link from 'next/link'

interface DropdownProps {
  trigger: ReactNode
  children: ReactNode
  position?: 'left' | 'right' | 'center'
  width?: 'auto' | 'sm' | 'md' | 'lg' | 'xl'
  offset?: number
  closeOnClick?: boolean
  closeOnOutsideClick?: boolean
  className?: string
  menuClassName?: string
}

interface DropdownItemProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  icon?: ReactNode
  disabled?: boolean
  danger?: boolean
  divider?: boolean
  className?: string
}

interface DropdownHeaderProps {
  children: ReactNode
  className?: string
}

interface DropdownDividerProps {
  className?: string
}

export default function Dropdown({
  trigger,
  children,
  position = 'left',
  width = 'auto',
  offset = 8,
  closeOnClick = true,
  closeOnOutsideClick = true,
  className = '',
  menuClassName = ''
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (closeOnOutsideClick && dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [closeOnOutsideClick])

  const getPositionClasses = () => {
    switch(position) {
      case 'left':
        return 'left-0'
      case 'right':
        return 'right-0'
      case 'center':
        return 'left-1/2 -translate-x-1/2'
      default:
        return 'left-0'
    }
  }

  const getWidthClasses = () => {
    switch(width) {
      case 'sm':
        return 'w-32'
      case 'md':
        return 'w-48'
      case 'lg':
        return 'w-64'
      case 'xl':
        return 'w-80'
      default:
        return 'w-auto min-w-[160px]'
    }
  }

  const toggleDropdown = () => setIsOpen(!isOpen)

  const handleItemClick = (onItemClick?: () => void) => {
    if (closeOnClick) {
      setIsOpen(false)
    }
    if (onItemClick) {
      onItemClick()
    }
  }

  return (
    <div className={`relative inline-block ${className}`} ref={dropdownRef}>
      {/* Trigger */}
      <div onClick={toggleDropdown} className="cursor-pointer">
        {trigger}
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className={`
            absolute z-50 mt-2 py-1
            ${getPositionClasses()}
            ${getWidthClasses()}
            bg-gray-800 rounded-lg shadow-xl border border-gray-700
            transform transition-all duration-200 ease-in-out
            ${menuClassName}
          `}
          style={{ marginTop: offset }}
        >
          {children}
        </div>
      )}
    </div>
  )
}

// Dropdown Item Component
export function DropdownItem({
  children,
  onClick,
  href,
  icon,
  disabled = false,
  danger = false,
  divider = false,
  className = ''
}: DropdownItemProps) {
  const baseClasses = `
    flex items-center gap-2 px-4 py-2 text-sm
    transition-colors duration-150
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-gray-700'}
    ${danger ? 'text-red-400 hover:text-red-300' : 'text-gray-300 hover:text-white'}
    ${divider ? 'border-b border-gray-700' : ''}
    ${className}
  `

  const content = (
    <>
      {icon && <span className="text-lg">{icon}</span>}
      <span className="flex-1">{children}</span>
    </>
  )

  if (href && !disabled) {
    return (
      <Link href={href} className={baseClasses}>
        {content}
      </Link>
    )
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full text-left ${baseClasses}`}
    >
      {content}
    </button>
  )
}

// Dropdown Header Component
export function DropdownHeader({
  children,
  className = ''
}: DropdownHeaderProps) {
  return (
    <div className={`
      px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider
      border-b border-gray-700
      ${className}
    `}>
      {children}
    </div>
  )
}

// Dropdown Divider Component
export function DropdownDivider({
  className = ''
}: DropdownDividerProps) {
  return (
    <hr className={`my-1 border-gray-700 ${className}`} />
  )
}

// Dropdown Icon Item (for icon-only items)
export function DropdownIconItem({
  icon,
  label,
  onClick,
  href,
  disabled = false,
  className = ''
}: {
  icon: ReactNode
  label: string
  onClick?: () => void
  href?: string
  disabled?: boolean
  className?: string
}) {
  const baseClasses = `
    flex items-center justify-center p-2
    transition-colors duration-150
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-gray-700'}
    text-gray-400 hover:text-white
    rounded-lg
    ${className}
  `

  if (href && !disabled) {
    return (
      <Link href={href} className={baseClasses} title={label}>
        {icon}
      </Link>
    )
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      title={label}
    >
      {icon}
    </button>
  )
}

// Dropdown Search Component
export function DropdownSearch({
  value,
  onChange,
  placeholder = 'Search...',
  className = ''
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}) {
  return (
    <div className={`p-2 border-b border-gray-700 ${className}`}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-1.5 bg-gray-900 border border-gray-700 rounded text-white text-sm placeholder-gray-500 focus:outline-none focus:border-blue-500"
        autoFocus
      />
    </div>
  )
}

// Dropdown Menu Component (for nested dropdowns)
export function DropdownMenu({
  label,
  icon,
  children,
  position = 'right'
}: {
  label: string
  icon?: ReactNode
  children: ReactNode
  position?: 'left' | 'right'
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className="flex items-center justify-between px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 cursor-pointer">
        <div className="flex items-center gap-2">
          {icon && <span>{icon}</span>}
          <span>{label}</span>
        </div>
        <span className="text-gray-500">{position === 'right' ? '→' : '←'}</span>
      </div>

      {isOpen && (
        <div
          className={`
            absolute top-0 ${position === 'right' ? 'left-full ml-1' : 'right-full mr-1'}
            min-w-[160px] bg-gray-800 rounded-lg shadow-xl border border-gray-700 py-1
          `}
        >
          {children}
        </div>
      )}
    </div>
  )
}