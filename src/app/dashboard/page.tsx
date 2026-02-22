'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalProjects: 0,
    ongoingProjects: 0,
    completedProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    teamMembers: 0,
    upcomingDeadlines: 0
  })

  const [recentProjects, setRecentProjects] = useState<any[]>([])
  const [recentTasks, setRecentTasks] = useState<any[]>([])
  const [activities, setActivities] = useState<any[]>([])

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock stats data
      setStats({
        totalProjects: 24,
        ongoingProjects: 12,
        completedProjects: 8,
        totalTasks: 156,
        completedTasks: 89,
        pendingTasks: 42,
        teamMembers: 18,
        upcomingDeadlines: 5
      })

      // Mock recent projects
      setRecentProjects([
        { id: 1, name: 'Blood Bank Management System', progress: 75, status: 'ongoing', deadline: '2024-06-30' },
        { id: 2, name: 'Digital X-Ray Analysis Tool', progress: 100, status: 'completed', deadline: '2024-02-28' },
        { id: 3, name: 'Operation Theater Scheduling', progress: 30, status: 'ongoing', deadline: '2024-08-31' },
        { id: 4, name: 'Patient Record Management', progress: 60, status: 'ongoing', deadline: '2024-07-31' },
      ])

      // Mock recent tasks
      setRecentTasks([
        { id: 1, title: 'Design Database Schema', project: 'Blood Bank', priority: 'high', status: 'completed' },
        { id: 2, title: 'Develop API Endpoints', project: 'Blood Bank', priority: 'high', status: 'ongoing' },
        { id: 3, title: 'Create Frontend Components', project: 'Blood Bank', priority: 'medium', status: 'pending' },
        { id: 4, title: 'Train AI Model', project: 'X-Ray Tool', priority: 'high', status: 'completed' },
      ])

      // Mock activities
      setActivities([
        { id: 1, user: 'Ali Ahmed', action: 'completed task', target: 'Database Design', time: '5 minutes ago' },
        { id: 2, user: 'Sara Khan', action: 'commented on', target: 'API Development', time: '1 hour ago' },
        { id: 3, user: 'Dr. Muhammad Ali', action: 'assigned task to', target: 'Bilal Ahmed', time: '3 hours ago' },
        { id: 4, user: 'System', action: 'updated project', target: 'Blood Bank', time: '5 hours ago' },
        { id: 5, user: 'Ayesha Malik', action: 'uploaded file', target: 'Project Report', time: '1 day ago' },
      ])
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'completed': return 'text-green-500 bg-green-500/10'
      case 'ongoing': return 'text-blue-500 bg-blue-500/10'
      case 'pending': return 'text-yellow-500 bg-yellow-500/10'
      case 'high': return 'text-red-500 bg-red-500/10'
      case 'medium': return 'text-yellow-500 bg-yellow-500/10'
      case 'low': return 'text-green-500 bg-green-500/10'
      default: return 'text-gray-500 bg-gray-500/10'
    }
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 75) return 'bg-green-500'
    if (progress >= 50) return 'bg-blue-500'
    if (progress >= 25) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading Dashboard...</p>
          <p className="text-gray-400 text-sm mt-2">Please wait while we fetch your data</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Hafiz Sajid! 👋</h1>
        <p className="text-white/80">Here's what's happening with your projects today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
          <div className="text-3xl mb-2">📊</div>
          <p className="text-3xl font-bold text-white">{stats.totalProjects}</p>
          <p className="text-sm text-gray-400">Total Projects</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
          <div className="text-3xl mb-2">⚙️</div>
          <p className="text-3xl font-bold text-blue-500">{stats.ongoingProjects}</p>
          <p className="text-sm text-gray-400">Ongoing</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
          <div className="text-3xl mb-2">✅</div>
          <p className="text-3xl font-bold text-green-500">{stats.completedProjects}</p>
          <p className="text-sm text-gray-400">Completed</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
          <div className="text-3xl mb-2">⏳</div>
          <p className="text-3xl font-bold text-yellow-500">{stats.upcomingDeadlines}</p>
          <p className="text-sm text-gray-400">Deadlines</p>
        </div>
      </div>

      {/* Second Row Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
          <div className="text-3xl mb-2">📋</div>
          <p className="text-3xl font-bold text-white">{stats.totalTasks}</p>
          <p className="text-sm text-gray-400">Total Tasks</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
          <div className="text-3xl mb-2">✓</div>
          <p className="text-3xl font-bold text-green-500">{stats.completedTasks}</p>
          <p className="text-sm text-gray-400">Completed</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
          <div className="text-3xl mb-2">⏰</div>
          <p className="text-3xl font-bold text-yellow-500">{stats.pendingTasks}</p>
          <p className="text-sm text-gray-400">Pending</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
          <div className="text-3xl mb-2">👥</div>
          <p className="text-3xl font-bold text-purple-500">{stats.teamMembers}</p>
          <p className="text-sm text-gray-400">Team Members</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Projects */}
        <div className="lg:col-span-2 bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Recent Projects</h2>
            <Link href="/dashboard/projects" className="text-sm text-blue-400 hover:text-blue-300">
              View All →
            </Link>
          </div>

          <div className="space-y-4">
            {recentProjects.map((project) => (
              <Link
                key={project.id}
                href={`/dashboard/projects/${project.id}`}
                className="block p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-white">{project.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Progress</span>
                    <span className="text-white">{project.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${getProgressColor(project.progress)} rounded-full`}
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                <p className="text-xs text-gray-500 mt-2">Deadline: {project.deadline}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Recent Activities</h2>
          
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-sm text-white flex-shrink-0">
                  {activity.user.charAt(0)}
                </div>
                <div>
                  <p className="text-sm text-white">
                    <span className="font-semibold">{activity.user}</span>{' '}
                    <span className="text-gray-400">{activity.action}</span>{' '}
                    <span className="text-blue-400">{activity.target}</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-6 px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors text-sm">
            View All Activity
          </button>
        </div>
      </div>

      {/* Recent Tasks and Quick Actions */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Tasks */}
        <div className="lg:col-span-2 bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Recent Tasks</h2>
            <Link href="/dashboard/tasks" className="text-sm text-blue-400 hover:text-blue-300">
              View All →
            </Link>
          </div>

          <div className="space-y-3">
            {recentTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                <div>
                  <h3 className="font-medium text-white">{task.title}</h3>
                  <p className="text-xs text-gray-500">{task.project}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.priority)}`}>
                    {task.priority}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>
          
          <div className="space-y-3">
            <Link
              href="/dashboard/projects/new"
              className="flex items-center gap-3 p-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors"
            >
              <span className="text-2xl">➕</span>
              <div>
                <p className="text-white font-medium">New Project</p>
                <p className="text-xs text-gray-500">Create a new project</p>
              </div>
            </Link>

            <Link
              href="/dashboard/tasks/new"
              className="flex items-center gap-3 p-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors"
            >
              <span className="text-2xl">✅</span>
              <div>
                <p className="text-white font-medium">New Task</p>
                <p className="text-xs text-gray-500">Assign a new task</p>
              </div>
            </Link>

            <Link
              href="/dashboard/team/invite"
              className="flex items-center gap-3 p-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors"
            >
              <span className="text-2xl">👥</span>
              <div>
                <p className="text-white font-medium">Invite Member</p>
                <p className="text-xs text-gray-500">Add team member</p>
              </div>
            </Link>

            <Link
              href="/dashboard/reports"
              className="flex items-center gap-3 p-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors"
            >
              <span className="text-2xl">📊</span>
              <div>
                <p className="text-white font-medium">Generate Report</p>
                <p className="text-xs text-gray-500">View analytics</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Overall Progress</h2>
        
        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-400 mb-2">Projects Completion</p>
            <div className="relative w-32 h-32 mx-auto">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="54"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="8"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="54"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 54}`}
                  strokeDashoffset={`${2 * Math.PI * 54 * (1 - stats.completedProjects / stats.totalProjects)}`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {Math.round((stats.completedProjects / stats.totalProjects) * 100)}%
                </span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-400 mb-2">Tasks Completion</p>
            <div className="relative w-32 h-32 mx-auto">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="54"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="8"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="54"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 54}`}
                  strokeDashoffset={`${2 * Math.PI * 54 * (1 - stats.completedTasks / stats.totalTasks)}`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {Math.round((stats.completedTasks / stats.totalTasks) * 100)}%
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-sm text-gray-400 mb-4">Project Status Distribution</p>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-blue-500">Ongoing</span>
                  <span className="text-white">{stats.ongoingProjects} projects</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${(stats.ongoingProjects / stats.totalProjects) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-green-500">Completed</span>
                  <span className="text-white">{stats.completedProjects} projects</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500 rounded-full"
                    style={{ width: `${(stats.completedProjects / stats.totalProjects) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-yellow-500">Pending</span>
                  <span className="text-white">{stats.totalProjects - stats.ongoingProjects - stats.completedProjects} projects</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-yellow-500 rounded-full"
                    style={{ width: `${((stats.totalProjects - stats.ongoingProjects - stats.completedProjects) / stats.totalProjects) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}