'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface ProjectSettings {
  id: number
  title: string
  description: string
  department: string
  supervisor: string
  status: 'pending' | 'ongoing' | 'completed'
  startDate: string
  endDate: string
  budget: string
  visibility: 'public' | 'private' | 'team'
  notifications: boolean
  autoArchive: boolean
  allowComments: boolean
  allowTaskCreation: 'all' | 'admin' | 'supervisor'
}

interface SettingsProps {
  projectId: string
  onClose?: () => void
}

export default function Settings({ projectId, onClose }: SettingsProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [showArchiveConfirm, setShowArchiveConfirm] = useState(false)
  const [activeTab, setActiveTab] = useState<'general' | 'team' | 'notifications' | 'advanced'>('general')
  
  const [settings, setSettings] = useState<ProjectSettings>({
    id: parseInt(projectId),
    title: '',
    description: '',
    department: '',
    supervisor: '',
    status: 'pending',
    startDate: '',
    endDate: '',
    budget: '',
    visibility: 'team',
    notifications: true,
    autoArchive: false,
    allowComments: true,
    allowTaskCreation: 'supervisor'
  })

  const [originalSettings, setOriginalSettings] = useState<ProjectSettings | null>(null)

  useEffect(() => {
    fetchSettings()
  }, [projectId])

  const fetchSettings = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock data based on projectId
      const mockSettings: ProjectSettings = {
        id: parseInt(projectId),
        title: projectId === '1' ? 'Blood Bank Management System' : 'Healthcare Analytics Platform',
        description: projectId === '1' 
          ? 'A comprehensive system for managing blood donations, inventory, and requests.'
          : 'Analytics platform for healthcare data visualization and reporting.',
        department: projectId === '1' ? 'Medical Lab Technology' : 'Health Informatics',
        supervisor: projectId === '1' ? 'Dr. Muhammad Ali' : 'Dr. Fatima Hassan',
        status: projectId === '1' ? 'ongoing' : 'pending',
        startDate: projectId === '1' ? '2024-01-15' : '2024-03-01',
        endDate: projectId === '1' ? '2024-06-30' : '2024-08-30',
        budget: projectId === '1' ? '150,000' : '200,000',
        visibility: 'team',
        notifications: true,
        autoArchive: false,
        allowComments: true,
        allowTaskCreation: 'supervisor'
      }
      
      setSettings(mockSettings)
      setOriginalSettings(mockSettings)
    } catch (error) {
      console.error('Error fetching settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    setSettings(prev => ({
      ...prev,
      [name]: checked
    }))
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Update original settings
      setOriginalSettings(settings)
      
      // Show success message (could use toast notification)
      alert('Settings saved successfully!')
      
      // Close modal if onClose provided
      if (onClose) {
        onClose()
      }
      
      // Refresh router to update data
      router.refresh()
    } catch (error) {
      console.error('Error saving settings:', error)
      alert('Failed to save settings. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    if (originalSettings) {
      setSettings(originalSettings)
    }
    if (onClose) {
      onClose()
    }
  }

  const handleArchive = async () => {
    setSaving(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      alert('Project archived successfully!')
      setShowArchiveConfirm(false)
      router.push('/dashboard/projects')
    } catch (error) {
      console.error('Error archiving project:', error)
      alert('Failed to archive project.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    setSaving(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      alert('Project deleted successfully!')
      setShowDeleteConfirm(false)
      router.push('/dashboard/projects')
    } catch (error) {
      console.error('Error deleting project:', error)
      alert('Failed to delete project.')
    } finally {
      setSaving(false)
    }
  }

  const hasChanges = JSON.stringify(settings) !== JSON.stringify(originalSettings)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-white">Loading settings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 border-b border-gray-700 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href={`/dashboard/projects/${projectId}`}
                className="text-gray-400 hover:text-white transition-colors text-2xl"
              >
                ←
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-white">Project Settings</h1>
                <p className="text-sm text-gray-400">{settings.title}</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={handleCancel}
                className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!hasChanges || saving}
                className={`px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:opacity-90 transition-all ${
                  (!hasChanges || saving) ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {saving ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </span>
                ) : (
                  'Save Changes'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64 space-y-2">
            <button
              onClick={() => setActiveTab('general')}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'general' 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              ⚙️ General Settings
            </button>
            <button
              onClick={() => setActiveTab('team')}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'team' 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              👥 Team & Permissions
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'notifications' 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              🔔 Notifications
            </button>
            <button
              onClick={() => setActiveTab('advanced')}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'advanced' 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              ⚡ Advanced
            </button>
          </div>

          {/* Settings Forms */}
          <div className="flex-1">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8">
              {/* General Settings */}
              {activeTab === 'general' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white mb-6">General Settings</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Project Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={settings.title}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={settings.description}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Department
                      </label>
                      <select
                        name="department"
                        value={settings.department}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option>Medical Lab Technology</option>
                        <option>Radiology & Imaging</option>
                        <option>Operation Theater Tech</option>
                        <option>Pharmacy Technician</option>
                        <option>Community Health</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Supervisor
                      </label>
                      <input
                        type="text"
                        name="supervisor"
                        value={settings.supervisor}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Start Date
                      </label>
                      <input
                        type="date"
                        name="startDate"
                        value={settings.startDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        End Date
                      </label>
                      <input
                        type="date"
                        name="endDate"
                        value={settings.endDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Budget (Rs.)
                      </label>
                      <input
                        type="text"
                        name="budget"
                        value={settings.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Status
                      </label>
                      <select
                        name="status"
                        value={settings.status}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="pending">Pending</option>
                        <option value="ongoing">Ongoing</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Visibility
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="visibility"
                          value="public"
                          checked={settings.visibility === 'public'}
                          onChange={handleChange}
                          className="w-4 h-4 text-blue-500 bg-gray-900 border-gray-700"
                        />
                        <span className="text-white">Public - Anyone can view</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="visibility"
                          value="team"
                          checked={settings.visibility === 'team'}
                          onChange={handleChange}
                          className="w-4 h-4 text-blue-500 bg-gray-900 border-gray-700"
                        />
                        <span className="text-white">Team - Only team members</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="visibility"
                          value="private"
                          checked={settings.visibility === 'private'}
                          onChange={handleChange}
                          className="w-4 h-4 text-blue-500 bg-gray-900 border-gray-700"
                        />
                        <span className="text-white">Private - Only supervisors</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Team & Permissions */}
              {activeTab === 'team' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white mb-6">Team & Permissions</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Task Creation Permissions
                    </label>
                    <select
                      name="allowTaskCreation"
                      value={settings.allowTaskCreation}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="all">All team members</option>
                      <option value="supervisor">Supervisors only</option>
                      <option value="admin">Admins only</option>
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="allowComments"
                        checked={settings.allowComments}
                        onChange={handleCheckboxChange}
                        className="w-5 h-5 text-blue-500 bg-gray-900 border-gray-700 rounded"
                      />
                      <span className="text-white">Allow comments on tasks</span>
                    </label>
                    <p className="text-sm text-gray-500 mt-1 ml-8">
                      Team members can comment and discuss tasks
                    </p>
                  </div>

                  {/* Team Members List */}
                  <div className="mt-8">
                    <h3 className="text-lg font-semibold text-white mb-4">Team Members</h3>
                    <div className="space-y-3">
                      {[
                        { name: 'Ali Ahmed', role: 'Lead Developer', email: 'ali@example.com' },
                        { name: 'Sara Khan', role: 'Frontend Developer', email: 'sara@example.com' },
                        { name: 'Bilal Ahmed', role: 'Backend Developer', email: 'bilal@example.com' },
                        { name: 'Dr. Muhammad Ali', role: 'Supervisor', email: 'dr.ali@example.com' }
                      ].map((member, index) => (
                        <div key={index} className="flex items-center justify-between bg-gray-700/30 rounded-lg p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                              {member.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-white">{member.name}</p>
                              <p className="text-sm text-gray-400">{member.role}</p>
                            </div>
                          </div>
                          <select className="px-3 py-1 bg-gray-800 border border-gray-600 rounded text-sm text-white">
                            <option>Member</option>
                            <option>Supervisor</option>
                            <option>Admin</option>
                            <option>Remove</option>
                          </select>
                        </div>
                      ))}
                    </div>
                    
                    <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      + Invite Team Member
                    </button>
                  </div>
                </div>
              )}

              {/* Notifications */}
              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white mb-6">Notification Settings</h2>
                  
                  <div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="notifications"
                        checked={settings.notifications}
                        onChange={handleCheckboxChange}
                        className="w-5 h-5 text-blue-500 bg-gray-900 border-gray-700 rounded"
                      />
                      <span className="text-white">Enable email notifications</span>
                    </label>
                    <p className="text-sm text-gray-500 mt-1 ml-8">
                      Receive email updates about project activities
                    </p>
                  </div>

                  <div className="space-y-4 mt-6">
                    <h3 className="text-lg font-semibold text-white">Notify me when:</h3>
                    
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-500 bg-gray-900 border-gray-700 rounded" />
                      <span className="text-white">New task is created</span>
                    </label>
                    
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-500 bg-gray-900 border-gray-700 rounded" />
                      <span className="text-white">Task status changes</span>
                    </label>
                    
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-500 bg-gray-900 border-gray-700 rounded" />
                      <span className="text-white">Someone comments on task</span>
                    </label>
                    
                    <label className="flex items-center gap-3">
                      <input type="checkbox" className="w-4 h-4 text-blue-500 bg-gray-900 border-gray-700 rounded" />
                      <span className="text-white">Project deadline approaching</span>
                    </label>
                    
                    <label className="flex items-center gap-3">
                      <input type="checkbox" className="w-4 h-4 text-blue-500 bg-gray-900 border-gray-700 rounded" />
                      <span className="text-white">Team member joins/leaves</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Advanced Settings */}
              {activeTab === 'advanced' && (
                <div className="space-y-8">
                  <h2 className="text-2xl font-bold text-white mb-6">Advanced Settings</h2>
                  
                  <div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="autoArchive"
                        checked={settings.autoArchive}
                        onChange={handleCheckboxChange}
                        className="w-5 h-5 text-blue-500 bg-gray-900 border-gray-700 rounded"
                      />
                      <span className="text-white">Auto-archive completed tasks</span>
                    </label>
                    <p className="text-sm text-gray-500 mt-1 ml-8">
                      Automatically archive tasks 30 days after completion
                    </p>
                  </div>

                  {/* Danger Zone */}
                  <div className="border-t border-red-500/30 pt-8">
                    <h3 className="text-xl font-bold text-red-500 mb-4">Danger Zone</h3>
                    
                    <div className="space-y-4">
                      {/* Archive Project */}
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-white font-semibold mb-1">Archive Project</h4>
                            <p className="text-sm text-gray-400">
                              Move this project to archive. Team members won't be able to make changes.
                            </p>
                          </div>
                          <button
                            onClick={() => setShowArchiveConfirm(true)}
                            className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                          >
                            Archive
                          </button>
                        </div>
                      </div>

                      {/* Delete Project */}
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-white font-semibold mb-1">Delete Project</h4>
                            <p className="text-sm text-gray-400">
                              Permanently delete this project and all associated data. This action cannot be undone.
                            </p>
                          </div>
                          <button
                            onClick={() => setShowDeleteConfirm(true)}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Archive Confirmation Modal */}
      {showArchiveConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-2xl max-w-md w-full p-6">
            <div className="text-center">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-2xl font-bold text-white mb-2">Archive Project?</h3>
              <p className="text-gray-400 mb-6">
                Are you sure you want to archive "{settings.title}"? Team members won't be able to make changes.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setShowArchiveConfirm(false)}
                  className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleArchive}
                  disabled={saving}
                  className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors disabled:opacity-50"
                >
                  {saving ? 'Archiving...' : 'Confirm Archive'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-2xl max-w-md w-full p-6">
            <div className="text-center">
              <div className="text-6xl mb-4">⚠️</div>
              <h3 className="text-2xl font-bold text-white mb-2">Delete Project?</h3>
              <p className="text-gray-400 mb-6">
                This will permanently delete "{settings.title}" and all associated tasks, files, and comments. This action cannot be undone.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  disabled={saving}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  {saving ? 'Deleting...' : 'Permanently Delete'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}