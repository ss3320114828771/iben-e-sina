'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Project {
  id: number
  title: string
  description: string
  department: string
  supervisor: string
  students: number
  status: 'pending' | 'ongoing' | 'completed'
  progress: number
  startDate: string
  endDate: string
  priority: 'low' | 'medium' | 'high'
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [filterDepartment, setFilterDepartment] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'progress' | 'name'>('newest')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock projects data
      const mockProjects: Project[] = [
        {
          id: 1,
          title: 'Blood Bank Management System',
          description: 'A comprehensive system for managing blood donations, inventory, and requests.',
          department: 'Medical Lab Technology',
          supervisor: 'Dr. Muhammad Ali',
          students: 3,
          status: 'ongoing',
          progress: 65,
          startDate: '2024-01-15',
          endDate: '2024-06-30',
          priority: 'high'
        },
        {
          id: 2,
          title: 'Digital X-Ray Analysis Tool',
          description: 'AI-powered tool for analyzing X-ray images and detecting abnormalities.',
          department: 'Radiology & Imaging',
          supervisor: 'Dr. Fatima Hassan',
          students: 2,
          status: 'completed',
          progress: 100,
          startDate: '2023-09-01',
          endDate: '2024-02-28',
          priority: 'high'
        },
        {
          id: 3,
          title: 'Operation Theater Scheduling System',
          description: 'Efficient scheduling system for operation theaters and surgical procedures.',
          department: 'Operation Theater Tech',
          supervisor: 'Dr. Kamran Shahzad',
          students: 2,
          status: 'pending',
          progress: 0,
          startDate: '2024-03-01',
          endDate: '2024-08-31',
          priority: 'medium'
        },
        {
          id: 4,
          title: 'Patient Record Management',
          description: 'Digital system for managing patient records and medical history.',
          department: 'Community Health',
          supervisor: 'Dr. Sana Malik',
          students: 2,
          status: 'ongoing',
          progress: 40,
          startDate: '2024-02-01',
          endDate: '2024-07-31',
          priority: 'medium'
        },
        {
          id: 5,
          title: 'Pharmacy Inventory System',
          description: 'Automated inventory management for pharmacy stocks and expiries.',
          department: 'Pharmacy Technician',
          supervisor: 'Dr. Ahmad Raza',
          students: 2,
          status: 'completed',
          progress: 100,
          startDate: '2023-10-01',
          endDate: '2024-03-31',
          priority: 'low'
        },
        {
          id: 6,
          title: 'Telemedicine Platform',
          description: 'Remote healthcare consultation platform for rural areas.',
          department: 'Community Health',
          supervisor: 'Dr. Zainab Abbas',
          students: 4,
          status: 'pending',
          progress: 15,
          startDate: '2024-04-01',
          endDate: '2024-09-30',
          priority: 'high'
        },
        {
          id: 7,
          title: 'Dental Clinic Management',
          description: 'Complete management system for dental clinic operations.',
          department: 'Dental Hygiene',
          supervisor: 'Dr. Omar Farooq',
          students: 2,
          status: 'ongoing',
          progress: 30,
          startDate: '2024-02-15',
          endDate: '2024-08-15',
          priority: 'medium'
        },
        {
          id: 8,
          title: 'Physiotherapy Exercise Tracker',
          description: 'Mobile app for tracking physiotherapy exercises and progress.',
          department: 'Physiotherapy',
          supervisor: 'Dr. Hina Akhtar',
          students: 3,
          status: 'pending',
          progress: 10,
          startDate: '2024-03-15',
          endDate: '2024-09-15',
          priority: 'low'
        }
      ]
      
      setProjects(mockProjects)
    } catch (error) {
      console.error('Error fetching projects:', error)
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

  const departments = ['all', ...new Set(projects.map(p => p.department))]

  // Filter and sort projects
  const filteredProjects = projects
    .filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.supervisor.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = filterStatus === 'all' || project.status === filterStatus
      const matchesDepartment = filterDepartment === 'all' || project.department === filterDepartment
      return matchesSearch && matchesStatus && matchesDepartment
    })
    .sort((a, b) => {
      switch(sortBy) {
        case 'newest':
          return new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
        case 'oldest':
          return new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
        case 'progress':
          return b.progress - a.progress
        case 'name':
          return a.title.localeCompare(b.title)
        default:
          return 0
      }
    })

  const stats = {
    total: projects.length,
    ongoing: projects.filter(p => p.status === 'ongoing').length,
    completed: projects.filter(p => p.status === 'completed').length,
    pending: projects.filter(p => p.status === 'pending').length,
    highPriority: projects.filter(p => p.priority === 'high').length
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-2xl font-semibold text-white mb-2">Loading Projects...</p>
          <p className="text-gray-400">Please wait while we fetch your projects</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 py-8 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Projects</h1>
              <p className="text-xl text-white/90">Manage and track all student projects</p>
            </div>
            <Link
              href="/dashboard/projects/new"
              className="px-6 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
            >
              <span>+</span> New Project
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="container mx-auto px-4 -mt-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
            <p className="text-sm text-gray-400 mb-1">Total Projects</p>
            <p className="text-3xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
            <p className="text-sm text-gray-400 mb-1">Ongoing</p>
            <p className="text-3xl font-bold text-blue-500">{stats.ongoing}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
            <p className="text-sm text-gray-400 mb-1">Completed</p>
            <p className="text-3xl font-bold text-green-500">{stats.completed}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
            <p className="text-sm text-gray-400 mb-1">Pending</p>
            <p className="text-3xl font-bold text-yellow-500">{stats.pending}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
            <p className="text-sm text-gray-400 mb-1">High Priority</p>
            <p className="text-3xl font-bold text-red-500">{stats.highPriority}</p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search projects by title, description or supervisor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            
            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
              >
                <option value="all">All Status</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
              </select>

              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>
                    {dept === 'all' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="progress">Progress</option>
                <option value="name">Name</option>
              </select>

              {/* View Toggle */}
              <div className="flex bg-gray-900 rounded-lg border border-gray-700">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-4 py-3 rounded-l-lg transition-colors ${
                    viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  ⊞ Grid
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-3 rounded-r-lg transition-colors ${
                    viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  ≡ List
                </button>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-gray-400">
            Showing {filteredProjects.length} of {projects.length} projects
          </div>
        </div>
      </div>

      {/* Projects Grid/List View */}
      <div className="container mx-auto px-4 py-8">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-gray-800/30 rounded-2xl">
            <div className="text-8xl mb-6">🔍</div>
            <h3 className="text-3xl font-bold text-white mb-3">No Projects Found</h3>
            <p className="text-xl text-gray-400 mb-8">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => {
                setSearchTerm('')
                setFilterStatus('all')
                setFilterDepartment('all')
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <Link
                key={project.id}
                href={`/dashboard/projects/${project.id}`}
                className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 hover:scale-105 transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    <span className="mr-1">{getStatusIcon(project.status)}</span>
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(project.priority)}`}>
                    {project.priority} priority
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Details */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm">
                    <span className="text-gray-500 w-24">Department:</span>
                    <span className="text-white">{project.department}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="text-gray-500 w-24">Supervisor:</span>
                    <span className="text-white">{project.supervisor}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="text-gray-500 w-24">Students:</span>
                    <span className="text-white">{project.students}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Progress</span>
                    <span className="text-white font-semibold">{project.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Dates */}
                <div className="flex justify-between text-xs text-gray-500 mt-4">
                  <span>Start: {project.startDate}</span>
                  <span>End: {project.endDate}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-900">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Project</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Department</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Supervisor</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Priority</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Progress</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {filteredProjects.map(project => (
                  <tr key={project.id} className="hover:bg-gray-700/30 transition-colors">
                    <td className="px-6 py-4">
                      <Link href={`/dashboard/projects/${project.id}`} className="group">
                        <p className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </p>
                        <p className="text-sm text-gray-500 line-clamp-1">{project.description}</p>
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-gray-300">{project.department}</td>
                    <td className="px-6 py-4 text-gray-300">{project.supervisor}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                        {getStatusIcon(project.status)} {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(project.priority)}`}>
                        {project.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-2 bg-gray-700 rounded-full">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-white">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/dashboard/projects/${project.id}`}
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        View →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-4">
          <Link
            href="/dashboard/projects/new"
            className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-6 text-center hover:opacity-90 transition-opacity"
          >
            <div className="text-4xl mb-3">➕</div>
            <h3 className="text-xl font-semibold text-white mb-2">Create New Project</h3>
            <p className="text-white/80 text-sm">Start a new student project</p>
          </Link>
          
          <Link
            href="/dashboard/reports"
            className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-6 text-center hover:opacity-90 transition-opacity"
          >
            <div className="text-4xl mb-3">📊</div>
            <h3 className="text-xl font-semibold text-white mb-2">Generate Reports</h3>
            <p className="text-white/80 text-sm">View project analytics and statistics</p>
          </Link>
          
          <Link
            href="/dashboard/archive"
            className="bg-gradient-to-br from-pink-600 to-red-600 rounded-xl p-6 text-center hover:opacity-90 transition-opacity"
          >
            <div className="text-4xl mb-3">📦</div>
            <h3 className="text-xl font-semibold text-white mb-2">Archived Projects</h3>
            <p className="text-white/80 text-sm">View completed and archived projects</p>
          </Link>
        </div>
      </div>
    </div>
  )
}