'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function SettingsPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('profile')
  const [showPasswordModal, setShowPasswordModal] = useState(false)

  // Profile State
  const [profile, setProfile] = useState({
    name: 'Hafiz Syed Sajid Hussain',
    email: 'sajid@ibnesina.edu.pk',
    phone: '+92 308 4591993',
    role: 'Administrator',
    department: 'Computer Science',
    bio: 'Experienced educator with 15+ years in paramedical education.'
  })

  // Notification Settings
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    taskAssignments: true,
    taskComments: true
  })

  // Security Settings
  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    loginAlerts: true,
    sessionTimeout: '30'
  })

  // Appearance Settings
  const [appearance, setAppearance] = useState({
    theme: 'dark',
    fontSize: 'medium',
    animations: true
  })

  // Password State
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  })

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 1000)
  }, [])

  const handleProfileChange = (e: any) => {
    const { name, value } = e.target
    setProfile(prev => ({ ...prev, [name]: value }))
  }

  const handleNotificationChange = (e: any) => {
    const { name, checked } = e.target
    setNotifications(prev => ({ ...prev, [name]: checked }))
  }

  const handleSecurityChange = (e: any) => {
    const { name, value, type, checked } = e.target
    setSecurity(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleAppearanceChange = (e: any) => {
    const { name, value, type, checked } = e.target
    setAppearance(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handlePasswordChange = (e: any) => {
    const { name, value } = e.target
    setPasswordData(prev => ({ ...prev, [name]: value }))
  }

  const handleSaveSettings = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 1000))
    alert('Settings saved successfully!')
    setSaving(false)
  }

  const handlePasswordSubmit = () => {
    if (passwordData.new !== passwordData.confirm) {
      alert('Passwords do not match!')
      return
    }
    if (passwordData.new.length < 6) {
      alert('Password must be at least 6 characters!')
      return
    }
    alert('Password changed successfully!')
    setShowPasswordModal(false)
    setPasswordData({ current: '', new: '', confirm: '' })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading Settings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-8 px-4">
        <div className="container mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-white">Settings</h1>
          <p className="text-white/80 mt-2">Manage your account preferences</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <div className="md:w-64 space-y-2">
            {['profile', 'notifications', 'security', 'appearance'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left px-4 py-3 rounded-lg capitalize ${
                  activeTab === tab 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                {tab === 'profile' && '👤 '}
                {tab === 'notifications' && '🔔 '}
                {tab === 'security' && '🔒 '}
                {tab === 'appearance' && '🎨 '}
                {tab}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 bg-gray-800/30 rounded-2xl p-6">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-6">Profile Settings</h2>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleProfileChange}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Department</label>
                  <select
                    name="department"
                    value={profile.department}
                    onChange={handleProfileChange}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                  >
                    <option>Computer Science</option>
                    <option>Medical Lab</option>
                    <option>Radiology</option>
                    <option>Pharmacy</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Bio</label>
                  <textarea
                    name="bio"
                    value={profile.bio}
                    onChange={handleProfileChange}
                    rows={3}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                  />
                </div>

                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Change Password
                </button>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-6">Notification Settings</h2>
                
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between py-3 border-b border-gray-700">
                    <span className="text-white capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name={key}
                        checked={value}
                        onChange={handleNotificationChange}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                    </label>
                  </div>
                ))}
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-6">Security Settings</h2>
                
                <div className="flex items-center justify-between py-3 border-b border-gray-700">
                  <span className="text-white">Two-Factor Authentication</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="twoFactorAuth"
                      checked={security.twoFactorAuth}
                      onChange={handleSecurityChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-gray-700">
                  <span className="text-white">Login Alerts</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="loginAlerts"
                      checked={security.loginAlerts}
                      onChange={handleSecurityChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>

                <div className="py-3 border-b border-gray-700">
                  <label className="block text-sm text-gray-400 mb-2">Session Timeout</label>
                  <select
                    name="sessionTimeout"
                    value={security.sessionTimeout}
                    onChange={handleSecurityChange}
                    className="px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                  >
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                  </select>
                </div>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-6">Appearance</h2>
                
                <div className="py-3 border-b border-gray-700">
                  <label className="block text-sm text-gray-400 mb-2">Theme</label>
                  <div className="flex gap-3">
                    {['light', 'dark', 'system'].map((theme) => (
                      <label key={theme} className="flex-1">
                        <input
                          type="radio"
                          name="theme"
                          value={theme}
                          checked={appearance.theme === theme}
                          onChange={handleAppearanceChange}
                          className="sr-only peer"
                        />
                        <div className={`text-center p-3 border-2 rounded-lg cursor-pointer ${
                          appearance.theme === theme 
                            ? 'border-blue-500 bg-blue-500/10' 
                            : 'border-gray-700'
                        }`}>
                          <span className="text-white capitalize">{theme}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="py-3 border-b border-gray-700">
                  <label className="block text-sm text-gray-400 mb-2">Font Size</label>
                  <select
                    name="fontSize"
                    value={appearance.fontSize}
                    onChange={handleAppearanceChange}
                    className="px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-gray-700">
                  <span className="text-white">Animations</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="animations"
                      checked={appearance.animations}
                      onChange={handleAppearanceChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>
              </div>
            )}

            {/* Save Button */}
            {activeTab !== 'billing' && (
              <div className="mt-8 pt-6 border-t border-gray-700">
                <button
                  onClick={handleSaveSettings}
                  disabled={saving}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-gray-800 rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-white mb-4">Change Password</h3>
            
            <div className="space-y-4">
              <input
                type="password"
                name="current"
                placeholder="Current Password"
                value={passwordData.current}
                onChange={handlePasswordChange}
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
              />
              
              <input
                type="password"
                name="new"
                placeholder="New Password"
                value={passwordData.new}
                onChange={handlePasswordChange}
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
              />
              
              <input
                type="password"
                name="confirm"
                placeholder="Confirm Password"
                value={passwordData.confirm}
                onChange={handlePasswordChange}
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowPasswordModal(false)}
                className="px-4 py-2 text-gray-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handlePasswordSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Update Password
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}