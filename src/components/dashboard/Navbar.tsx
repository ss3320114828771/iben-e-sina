'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavbarProps {
  onMenuClick?: () => void
}

export default function DashboardNavbar({ onMenuClick }: NavbarProps) {
  const [user, setUser] = useState<any>(null)
  const [showDropdown, setShowDropdown] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showMessages, setShowMessages] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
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

  const notifications = [
    { id: 1, title: 'New task assigned', time: '5 min ago', read: false },
    { id: 2, title: 'Project deadline tomorrow', time: '1 hour ago', read: false },
    { id: 3, title: 'Team meeting at 3 PM', time: '2 hours ago', read: true },
    { id: 4, title: 'Comment on your task', time: '5 hours ago', read: true },
  ]

  const messages = [
    { id: 1, from: 'Ali Ahmed', message: 'Can you review my PR?', time: '10 min ago', unread: true },
    { id: 2, from: 'Sara Khan', message: 'Project update meeting', time: '1 hour ago', unread: true },
    { id: 3, from: 'Dr. Muhammad Ali', message: 'Great work!', time: '1 day ago', unread: false },
  ]

  const unreadNotifications = notifications.filter(n => !n.read).length
  const unreadMessages = messages.filter(m => m.unread).length

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Searching for:', searchQuery)
    // Implement search logic
  }

  const handleLogout = () => {
    console.log('Logging out...')
    // Implement logout logic
  }

  const getPageTitle = () => {
    const path = pathname?.split('/').pop() || 'dashboard'
    return path.charAt(0).toUpperCase() + path.slice(1)
  }

  return (
    <nav className="sticky top-0 z-40 bg-gray-800/95 backdrop-blur-sm border-b border-gray-700">
      <div className="px-4 py-2">
        <div className="flex items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Page Title */}
            <h2 className="text-xl font-semibold text-white hidden sm:block">
              {getPageTitle()}
            </h2>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl mx-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search projects, tasks, or people..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
              >
                🔍
              </button>
            </form>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-700"
              >
                <span className="text-xl">🔔</span>
                {unreadNotifications > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-gray-800 rounded-lg shadow-xl border border-gray-700 overflow-hidden z-50">
                  <div className="p-3 border-b border-gray-700">
                    <h3 className="text-white font-semibold">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-3 border-b border-gray-700 hover:bg-gray-700 cursor-pointer ${
                          !notif.read ? 'bg-blue-500/10' : ''
                        }`}
                      >
                        <p className="text-white text-sm">{notif.title}</p>
                        <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-2 border-t border-gray-700">
                    <button className="w-full px-3 py-2 text-sm text-blue-400 hover:text-blue-300">
                      View all notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Messages */}
            <div className="relative">
              <button
                onClick={() => setShowMessages(!showMessages)}
                className="relative p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-700"
              >
                <span className="text-xl">💬</span>
                {unreadMessages > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-green-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadMessages}
                  </span>
                )}
              </button>

              {/* Messages Dropdown */}
              {showMessages && (
                <div className="absolute right-0 mt-2 w-80 bg-gray-800 rounded-lg shadow-xl border border-gray-700 overflow-hidden z-50">
                  <div className="p-3 border-b border-gray-700">
                    <h3 className="text-white font-semibold">Messages</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`p-3 border-b border-gray-700 hover:bg-gray-700 cursor-pointer ${
                          msg.unread ? 'bg-green-500/10' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm">
                            {msg.from.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <p className="text-white text-sm font-medium">{msg.from}</p>
                            <p className="text-xs text-gray-400 truncate">{msg.message}</p>
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{msg.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-2 border-t border-gray-700">
                    <button className="w-full px-3 py-2 text-sm text-blue-400 hover:text-blue-300">
                      View all messages
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-700"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                  {user?.initials || '👤'}
                </div>
                <span className="hidden md:block text-sm">{user?.name || 'User'}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* User Dropdown */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-gray-800 rounded-lg shadow-xl border border-gray-700 overflow-hidden z-50">
                  {/* User Info */}
                  <div className="p-4 border-b border-gray-700">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xl">
                        {user?.initials || '👤'}
                      </div>
                      <div>
                        <p className="text-white font-semibold">{user?.name}</p>
                        <p className="text-sm text-gray-400">{user?.role}</p>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="p-2">
                    <Link
                      href="/dashboard/profile"
                      className="flex items-center gap-3 px-4 py-2 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <span>👤</span>
                      <span>Your Profile</span>
                    </Link>

                    <Link
                      href="/dashboard/settings"
                      className="flex items-center gap-3 px-4 py-2 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <span>⚙️</span>
                      <span>Settings</span>
                    </Link>

                    <Link
                      href="/dashboard/help"
                      className="flex items-center gap-3 px-4 py-2 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <span>❓</span>
                      <span>Help & Support</span>
                    </Link>

                    <hr className="my-2 border-gray-700" />

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                      <span>🚪</span>
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Breadcrumb (optional) */}
      <div className="px-4 py-2 bg-gray-900/50 border-t border-gray-700 text-sm">
        <div className="flex items-center gap-2 text-gray-400">
          <Link href="/dashboard" className="hover:text-white">Dashboard</Link>
          {pathname?.split('/').filter(Boolean).map((segment, index, array) => {
            const href = '/dashboard/' + array.slice(0, index + 1).join('/')
            const isLast = index === array.length - 1
            return (
              <div key={segment} className="flex items-center gap-2">
                <span>/</span>
                {isLast ? (
                  <span className="text-white capitalize">{segment}</span>
                ) : (
                  <Link href={href} className="hover:text-white capitalize">
                    {segment}
                  </Link>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {(showDropdown || showNotifications || showMessages) && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => {
            setShowDropdown(false)
            setShowNotifications(false)
            setShowMessages(false)
          }}
        />
      )}
    </nav>
  )
}