'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Board from './board'

interface Project {
  id: number
  title: string
  description: string
  department: string
  students: string[]
  supervisor: string
  status: 'pending' | 'ongoing' | 'completed'
  startDate: string
  endDate: string
  budget: string
  progress: number
}

interface Task {
  id: number
  title: string
  status: string
  priority: string
  assignedTo: string[]
}

interface TeamMember {
  name: string
  role: string
  email: string
  avatar: string
}

export default function ProjectDetailPage() {
  const params = useParams()
  const projectId = params.projectId as string
  
  const [project, setProject] = useState<Project | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [team, setTeam] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'board' | 'team' | 'files'>('overview')
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    fetchProjectData()
  }, [projectId])

  const fetchProjectData = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock project data
      const mockProject: Project = {
        id: parseInt(projectId),
        title: 'Blood Bank Management System',
        description: 'A comprehensive system for managing blood donations, inventory, and requests. This project aims to digitize the entire blood bank operations including donor registration, blood testing, inventory tracking, and patient requests.',
        department: 'Medical Lab Technology',
        students: ['Ali Ahmed', 'Sara Khan', 'Bilal Ahmed'],
        supervisor: 'Dr. Muhammad Ali',
        status: 'ongoing',
        startDate: '2024-01-15',
        endDate: '2024-06-30',
        budget: '150,000',
        progress: 65
      }
      
      // Mock tasks data
      const mockTasks: Task[] = [
        { id: 1, title: 'Design Database Schema', status: 'completed', priority: 'high', assignedTo: ['Ali Ahmed', 'Sara Khan'] },
        { id: 2, title: 'Develop API Endpoints', status: 'ongoing', priority: 'high', assignedTo: ['Ali Ahmed'] },
        { id: 3, title: 'Create Frontend Components', status: 'pending', priority: 'medium', assignedTo: ['Sara Khan'] },
        { id: 4, title: 'Testing and Deployment', status: 'pending', priority: 'low', assignedTo: ['Bilal Ahmed'] }
      ]
      
      // Mock team data
      const mockTeam: TeamMember[] = [
        { name: 'Ali Ahmed', role: 'Lead Developer', email: 'ali@example.com', avatar: '👨‍💻' },
        { name: 'Sara Khan', role: 'Frontend Developer', email: 'sara@example.com', avatar: '👩‍💻' },
        { name: 'Bilal Ahmed', role: 'Backend Developer', email: 'bilal@example.com', avatar: '👨‍🔧' },
        { name: 'Dr. Muhammad Ali', role: 'Supervisor', email: 'dr.ali@example.com', avatar: '👨‍⚕️' }
      ]
      
      setProject(mockProject)
      setTasks(mockTasks)
      setTeam(mockTeam)
    } catch (error) {
      console.error('Error fetching project:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'completed': return 'text-green-500 bg-green-500/10'
      case 'ongoing': return 'text-blue-500 bg-blue-500/10'
      case 'pending': return 'text-yellow-500 bg-yellow-500/10'
      default: return 'text-gray-500 bg-gray-500/10'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'text-red-500 bg-red-500/10'
      case 'medium': return 'text-yellow-500 bg-yellow-500/10'
      case 'low': return 'text-green-500 bg-green-500/10'
      default: return 'text-gray-500 bg-gray-500/10'
    }
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'completed': return '✅'
      case 'ongoing': return '⚙️'
      case 'pending': return '⏳'
      default: return '📝'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-2xl font-semibold text-white mb-2">Loading Project...</p>
          <p className="text-gray-400">Please wait while we fetch the project details</p>
        </div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-8xl mb-6">🔍</div>
          <h1 className="text-4xl font-bold text-white mb-4">Project Not Found</h1>
          <p className="text-xl text-gray-400 mb-8">
            The project you're looking for doesn't exist or you don't have permission to view it.
          </p>
          <Link 
            href="/dashboard" 
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    ongoing: tasks.filter(t => t.status === 'ongoing').length,
    pending: tasks.filter(t => t.status === 'pending').length
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <Link 
                href="/dashboard" 
                className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors"
              >
                ← Back to Dashboard
              </Link>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{project.title}</h1>
              <p className="text-xl text-white/90">{project.department}</p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-colors"
              >
                ⚙️ Settings
              </button>
              <Link
                href={`/dashboard/projects/${projectId}/edit`}
                className="px-6 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                Edit Project
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Project Info Cards */}
      <div className="container mx-auto px-4 -mt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
            <p className="text-sm text-gray-400 mb-1">Status</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{getStatusIcon(project.status)}</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
            <p className="text-sm text-gray-400 mb-1">Progress</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-gray-700 rounded-full">
                <div 
                  className="h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
              <span className="text-white font-semibold">{project.progress}%</span>
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
            <p className="text-sm text-gray-400 mb-1">Supervisor</p>
            <p className="text-white font-semibold">{project.supervisor}</p>
          </div>
          
          <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
            <p className="text-sm text-gray-400 mb-1">Budget</p>
            <p className="text-white font-semibold">Rs. {project.budget}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-700 pb-4">
          {[
            { id: 'overview', label: 'Overview', icon: '📊' },
            { id: 'board', label: 'Task Board', icon: '📋' },
            { id: 'team', label: 'Team', icon: '👥' },
            { id: 'files', label: 'Files', icon: '📁' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Description */}
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4">About the Project</h2>
                <p className="text-gray-300 text-lg leading-relaxed">{project.description}</p>
              </div>

              {/* Timeline */}
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Timeline</h2>
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Start Date</p>
                    <p className="text-xl font-semibold text-white">{project.startDate}</p>
                  </div>
                  <div className="hidden md:block text-4xl text-gray-600">→</div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">End Date</p>
                    <p className="text-xl font-semibold text-white">{project.endDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Duration</p>
                    <p className="text-xl font-semibold text-white">
                      {Math.ceil((new Date(project.endDate).getTime() - new Date(project.startDate).getTime()) / (1000 * 60 * 60 * 24 * 30))} months
                    </p>
                  </div>
                </div>
              </div>

              {/* Tasks Summary */}
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Tasks Overview</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-gray-700/30 rounded-xl">
                    <p className="text-3xl font-bold text-white mb-2">{taskStats.total}</p>
                    <p className="text-sm text-gray-400">Total Tasks</p>
                  </div>
                  <div className="text-center p-4 bg-green-500/10 rounded-xl">
                    <p className="text-3xl font-bold text-green-500 mb-2">{taskStats.completed}</p>
                    <p className="text-sm text-gray-400">Completed</p>
                  </div>
                  <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                    <p className="text-3xl font-bold text-blue-500 mb-2">{taskStats.ongoing}</p>
                    <p className="text-sm text-gray-400">In Progress</p>
                  </div>
                  <div className="text-center p-4 bg-yellow-500/10 rounded-xl">
                    <p className="text-3xl font-bold text-yellow-500 mb-2">{taskStats.pending}</p>
                    <p className="text-sm text-gray-400">Pending</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid md:grid-cols-3 gap-4">
                <Link
                  href={`/dashboard/projects/${projectId}/tasks/new`}
                  className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-6 text-center hover:opacity-90 transition-opacity"
                >
                  <div className="text-4xl mb-3">➕</div>
                  <h3 className="text-xl font-semibold text-white mb-2">Add New Task</h3>
                  <p className="text-white/80 text-sm">Create and assign new tasks</p>
                </Link>
                
                <Link
                  href={`/dashboard/projects/${projectId}/team/add`}
                  className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-6 text-center hover:opacity-90 transition-opacity"
                >
                  <div className="text-4xl mb-3">👥</div>
                  <h3 className="text-xl font-semibold text-white mb-2">Add Team Member</h3>
                  <p className="text-white/80 text-sm">Invite members to project</p>
                </Link>
                
                <Link
                  href={`/dashboard/projects/${projectId}/reports`}
                  className="bg-gradient-to-br from-pink-600 to-red-600 rounded-xl p-6 text-center hover:opacity-90 transition-opacity"
                >
                  <div className="text-4xl mb-3">📊</div>
                  <h3 className="text-xl font-semibold text-white mb-2">Generate Report</h3>
                  <p className="text-white/80 text-sm">View project analytics</p>
                </Link>
              </div>
            </div>
          )}

          {/* Board Tab */}
          {activeTab === 'board' && (
            <Board projectId={projectId} />
          )}

          {/* Team Tab */}
          {activeTab === 'team' && (
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Team Members</h2>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  + Add Member
                </button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {team.map((member, index) => (
                  <div key={index} className="flex items-center gap-4 bg-gray-700/30 rounded-xl p-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-3xl">
                      {member.avatar}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-1">{member.name}</h3>
                      <p className="text-sm text-gray-400 mb-2">{member.role}</p>
                      <p className="text-sm text-gray-500">{member.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Files Tab */}
          {activeTab === 'files' && (
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Project Files</h2>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  + Upload File
                </button>
              </div>
              
              <div className="text-center py-16">
                <div className="text-8xl mb-6">📁</div>
                <h3 className="text-2xl font-semibold text-white mb-2">No Files Yet</h3>
                <p className="text-gray-400 mb-6">Upload project documents and resources</p>
                <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:opacity-90 transition-opacity">
                  Upload First File
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-white">Project Settings</h3>
              <button
                onClick={() => setShowSettings(false)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <button className="w-full text-left px-4 py-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors">
                <p className="text-white font-semibold mb-1">Edit Project Details</p>
                <p className="text-sm text-gray-400">Update project information</p>
              </button>
              
              <button className="w-full text-left px-4 py-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors">
                <p className="text-white font-semibold mb-1">Change Status</p>
                <p className="text-sm text-gray-400">Update project progress status</p>
              </button>
              
              <button className="w-full text-left px-4 py-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors">
                <p className="text-white font-semibold mb-1">Archive Project</p>
                <p className="text-sm text-gray-400">Move to archived projects</p>
              </button>
              
              <button className="w-full text-left px-4 py-3 bg-red-500/10 rounded-lg hover:bg-red-500/20 transition-colors">
                <p className="text-red-500 font-semibold mb-1">Delete Project</p>
                <p className="text-sm text-gray-400">Permanently delete this project</p>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}