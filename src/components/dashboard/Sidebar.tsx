'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

interface NavItem {
  name: string
  href: string
  icon: string
  badge?: number
}

export default function DashboardSidebar({ isOpen, onClose }: SidebarProps) {
  const [user, setUser] = useState<any>(null)
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    // Mock user data
    setUser({
      name: 'Hafiz Syed Sajid Hussain',
      email: 'sajid@ibnesina.edu.pk',
      role: 'Administrator',
      avatar: '👨‍🏫',
      initials: 'HS'
    })
  }, [])

  const mainNavItems: NavItem[] = [
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
    { name: 'Projects', href: '/dashboard/projects', icon: '📁', badge: 8 },
    { name: 'Tasks', href: '/dashboard/tasks', icon: '✅', badge: 12 },
    { name: 'Team', href: '/dashboard/team', icon: '👥' },
    { name: 'Calendar', href: '/dashboard/calendar', icon: '📅' },
    { name: 'Messages', href: '/dashboard/messages', icon: '💬', badge: 3 },
    { name: 'Files', href: '/dashboard/files', icon: '📎' },
  ]

  const secondaryNavItems: NavItem[] = [
    { name: 'Analytics', href: '/dashboard/analytics', icon: '📈' },
    { name: 'Reports', href: '/dashboard/reports', icon: '📊' },
    { name: 'Settings', href: '/dashboard/settings', icon: '⚙️' },
    { name: 'Help', href: '/dashboard/help', icon: '❓' },
  ]

  const projects: NavItem[] = [
    { name: 'Blood Bank System', href: '/dashboard/projects/1', icon: '🩸' },
    { name: 'X-Ray Analysis', href: '/dashboard/projects/2', icon: '📡' },
    { name: 'OT Scheduler', href: '/dashboard/projects/3', icon: '🏥' },
  ]

  const isActive = (href: string) => {
    return pathname === href || pathname?.startsWith(href + '/')
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-full bg-gray-800 border-r border-gray-700
        transition-all duration-300 ease-in-out
        ${collapsed ? 'w-20' : 'w-72'}
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-700">
          <Link href="/dashboard" className="flex items-center gap-2">
            {!collapsed ? (
              <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Dashboard
              </h2>
            ) : (
              <h2 className="text-2xl font-bold text-blue-400">D</h2>
            )}
          </Link>

          {/* Collapse Button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:block p-1 text-gray-400 hover:text-white"
          >
            {collapsed ? '→' : '←'}
          </button>

          {/* Close Button (mobile) */}
          <button
            onClick={onClose}
            className="lg:hidden p-1 text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* User Info */}
        {user && (
          <div className="p-4 border-b border-gray-700">
            <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-lg flex-shrink-0">
                {user.initials}
              </div>
              {!collapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold truncate">{user.name}</p>
                  <p className="text-xs text-gray-400 truncate">{user.role}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="p-4 overflow-y-auto h-[calc(100vh-8rem)]">
          {/* Main Navigation */}
          <div className="space-y-1 mb-6">
            <p className={`text-xs font-semibold text-gray-500 uppercase mb-2 ${collapsed ? 'text-center' : ''}`}>
              {collapsed ? '•••' : 'Main'}
            </p>
            {mainNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg transition-all
                  ${collapsed ? 'justify-center' : ''}
                  ${isActive(item.href)
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                  }
                `}
              >
                <span className="text-xl">{item.icon}</span>
                {!collapsed && (
                  <>
                    <span className="flex-1">{item.name}</span>
                    {item.badge && (
                      <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {collapsed && item.badge && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Projects */}
          <div className="space-y-1 mb-6">
            <p className={`text-xs font-semibold text-gray-500 uppercase mb-2 ${collapsed ? 'text-center' : ''}`}>
              {collapsed ? '📁' : 'Projects'}
            </p>
            {projects.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg transition-all
                  ${collapsed ? 'justify-center' : ''}
                  ${isActive(item.href)
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                  }
                `}
              >
                <span className="text-xl">{item.icon}</span>
                {!collapsed && <span>{item.name}</span>}
              </Link>
            ))}
          </div>

          {/* Secondary Navigation */}
          <div className="space-y-1">
            <p className={`text-xs font-semibold text-gray-500 uppercase mb-2 ${collapsed ? 'text-center' : ''}`}>
              {collapsed ? '⚙️' : 'Settings'}
            </p>
            {secondaryNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg transition-all
                  ${collapsed ? 'justify-center' : ''}
                  ${isActive(item.href)
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                  }
                `}
              >
                <span className="text-xl">{item.icon}</span>
                {!collapsed && <span>{item.name}</span>}
              </Link>
            ))}
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700 bg-gray-800">
          <Link
            href="/"
            onClick={onClose}
            className={`
              flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-white transition-all
              ${collapsed ? 'justify-center' : ''}
            `}
          >
            <span className="text-xl">←</span>
            {!collapsed && <span>Back to Website</span>}
          </Link>
        </div>
      </aside>
    </>
  )
}