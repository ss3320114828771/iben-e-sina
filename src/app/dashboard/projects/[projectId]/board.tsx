'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Task {
  id: number
  projectId: number
  title: string
  description: string
  assignedTo: string[]
  assignedBy: string
  priority: 'low' | 'medium' | 'high'
  status: 'pending' | 'ongoing' | 'completed'
  startDate: string
  dueDate: string
  completedDate: string | null
  comments: Comment[]
  attachments: string[]
  hoursSpent: number
}

interface Comment {
  user: string
  comment: string
  date: string
}

interface Project {
  id: number
  title: string
  description: string
  department: string
  supervisor: string
  startDate: string
  endDate: string
  status: 'pending' | 'ongoing' | 'completed'
  progress: number
}

interface BoardProps {
  projectId: string
}

export default function Board({ projectId }: BoardProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [showTaskModal, setShowTaskModal] = useState(false)
  const [showAddTask, setShowAddTask] = useState(false)
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignedTo: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    dueDate: ''
  })

  useEffect(() => {
    fetchProjectAndTasks()
  }, [projectId])

  const fetchProjectAndTasks = async () => {
    setLoading(true)
    try {
      // Simulate API calls
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock project data
      const mockProject: Project = {
        id: parseInt(projectId),
        title: 'Blood Bank Management System',
        description: 'A comprehensive system for managing blood donations and inventory',
        department: 'Medical Lab Technology',
        supervisor: 'Dr. Muhammad Ali',
        startDate: '2024-01-15',
        endDate: '2024-06-30',
        status: 'ongoing',
        progress: 65
      }
      
      // Mock tasks data
      const mockTasks: Task[] = [
        {
          id: 1,
          projectId: parseInt(projectId),
          title: 'Design Database Schema',
          description: 'Create ERD and database schema for blood bank system',
          assignedTo: ['Ali Ahmed', 'Sara Khan'],
          assignedBy: 'Dr. Muhammad Ali',
          priority: 'high',
          status: 'completed',
          startDate: '2024-01-15',
          dueDate: '2024-01-30',
          completedDate: '2024-01-28',
          comments: [],
          attachments: [],
          hoursSpent: 24
        },
        {
          id: 2,
          projectId: parseInt(projectId),
          title: 'Develop API Endpoints',
          description: 'Create RESTful APIs for blood bank management',
          assignedTo: ['Ali Ahmed'],
          assignedBy: 'Dr. Muhammad Ali',
          priority: 'high',
          status: 'ongoing',
          startDate: '2024-02-01',
          dueDate: '2024-02-28',
          completedDate: null,
          comments: [
            {
              user: 'Ali Ahmed',
              comment: 'Working on authentication',
              date: '2024-02-05'
            }
          ],
          attachments: [],
          hoursSpent: 40
        },
        {
          id: 3,
          projectId: parseInt(projectId),
          title: 'Create Frontend Components',
          description: 'Build React components for user interface',
          assignedTo: ['Sara Khan'],
          assignedBy: 'Dr. Muhammad Ali',
          priority: 'medium',
          status: 'pending',
          startDate: '2024-03-01',
          dueDate: '2024-03-15',
          completedDate: null,
          comments: [],
          attachments: [],
          hoursSpent: 0
        }
      ]
      
      setProject(mockProject)
      setTasks(mockTasks)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddTask = () => {
    const task: Task = {
      id: tasks.length + 1,
      projectId: parseInt(projectId),
      title: newTask.title,
      description: newTask.description,
      assignedTo: newTask.assignedTo.split(',').map(s => s.trim()),
      assignedBy: 'Current User',
      priority: newTask.priority,
      status: 'pending',
      startDate: new Date().toISOString().split('T')[0],
      dueDate: newTask.dueDate,
      completedDate: null,
      comments: [],
      attachments: [],
      hoursSpent: 0
    }
    
    setTasks([...tasks, task])
    setShowAddTask(false)
    setNewTask({
      title: '',
      description: '',
      assignedTo: '',
      priority: 'medium',
      dueDate: ''
    })
  }

  const handleStatusChange = (taskId: number, newStatus: 'pending' | 'ongoing' | 'completed') => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { 
            ...task, 
            status: newStatus,
            completedDate: newStatus === 'completed' ? new Date().toISOString().split('T')[0] : task.completedDate
          }
        : task
    ))
  }

  const getTasksByStatus = (status: string) => {
    return tasks.filter(task => task.status === status)
  }

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'text-red-500 bg-red-500/10'
      case 'medium': return 'text-yellow-500 bg-yellow-500/10'
      case 'low': return 'text-green-500 bg-green-500/10'
      default: return 'text-gray-500 bg-gray-500/10'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading board...</p>
        </div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-2xl font-bold text-white mb-2">Project Not Found</h3>
        <p className="text-gray-400 mb-6">The project you're looking for doesn't exist</p>
        <Link href="/dashboard" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Back to Dashboard
        </Link>
      </div>
    )
  }

  const columns = [
    { title: 'To Do', status: 'pending', color: 'gray', icon: '📝' },
    { title: 'In Progress', status: 'ongoing', color: 'blue', icon: '⚙️' },
    { title: 'Done', status: 'completed', color: 'green', icon: '✅' }
  ]

  return (
    <div className="p-6">
      {/* Project Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{project.title}</h1>
            <p className="text-gray-400">{project.description}</p>
          </div>
          <button
            onClick={() => setShowAddTask(true)}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            + Add Task
          </button>
        </div>
        
        {/* Project Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-800/50 rounded-lg p-4">
            <p className="text-sm text-gray-400">Department</p>
            <p className="text-lg font-semibold text-white">{project.department}</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <p className="text-sm text-gray-400">Supervisor</p>
            <p className="text-lg font-semibold text-white">{project.supervisor}</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <p className="text-sm text-gray-400">Progress</p>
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
          <div className="bg-gray-800/50 rounded-lg p-4">
            <p className="text-sm text-gray-400">Total Tasks</p>
            <p className="text-lg font-semibold text-white">{tasks.length}</p>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map(column => (
          <div key={column.status} className="bg-gray-800/30 rounded-xl p-4">
            {/* Column Header */}
            <div className={`flex items-center justify-between mb-4 pb-2 border-b border-${column.color}-500/30`}>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{column.icon}</span>
                <h2 className="text-lg font-semibold text-white">{column.title}</h2>
              </div>
              <span className={`px-2 py-1 bg-${column.color}-500/20 text-${column.color}-400 rounded-lg text-sm font-medium`}>
                {getTasksByStatus(column.status).length}
              </span>
            </div>

            {/* Tasks */}
            <div className="space-y-3 min-h-[200px]">
              {getTasksByStatus(column.status).map(task => (
                <div
                  key={task.id}
                  onClick={() => {
                    setSelectedTask(task)
                    setShowTaskModal(true)
                  }}
                  className="bg-gray-700/50 rounded-lg p-4 cursor-pointer hover:bg-gray-700 transition-colors group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {task.title}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                    {task.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <span>👥 {task.assignedTo.length}</span>
                      <span>💬 {task.comments.length}</span>
                    </div>
                    <span>Due: {task.dueDate}</span>
                  </div>

                  {/* Status Change Buttons (visible on hover) */}
                  <div className="hidden group-hover:flex items-center gap-2 mt-3 pt-2 border-t border-gray-600">
                    {column.status !== 'pending' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleStatusChange(task.id, 'pending')
                        }}
                        className="flex-1 px-2 py-1 bg-gray-600 text-xs text-white rounded hover:bg-gray-500"
                      >
                        ← Move to Todo
                      </button>
                    )}
                    {column.status !== 'ongoing' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleStatusChange(task.id, 'ongoing')
                        }}
                        className="flex-1 px-2 py-1 bg-blue-600 text-xs text-white rounded hover:bg-blue-500"
                      >
                        {column.status === 'pending' ? 'Start' : '↺'} Progress
                      </button>
                    )}
                    {column.status !== 'completed' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleStatusChange(task.id, 'completed')
                        }}
                        className="flex-1 px-2 py-1 bg-green-600 text-xs text-white rounded hover:bg-green-500"
                      >
                        Complete ✓
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* Empty State */}
              {getTasksByStatus(column.status).length === 0 && (
                <div className="text-center py-8 bg-gray-700/20 rounded-lg border-2 border-dashed border-gray-700">
                  <p className="text-gray-500">No tasks</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Task Modal */}
      {showAddTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-2xl max-w-md w-full p-6">
            <h3 className="text-2xl font-bold text-white mb-4">Add New Task</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  placeholder="Enter task title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Description *
                </label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  placeholder="Enter task description"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Assigned To (comma separated)
                </label>
                <input
                  type="text"
                  value={newTask.assignedTo}
                  onChange={(e) => setNewTask({...newTask, assignedTo: e.target.value})}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  placeholder="Ali Ahmed, Sara Khan"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Priority
                  </label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value as 'low' | 'medium' | 'high'})}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowAddTask(false)}
                className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTask}
                disabled={!newTask.title || !newTask.description}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Task Details Modal */}
      {showTaskModal && selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-2xl max-w-2xl w-full p-6">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-2xl font-bold text-white">{selectedTask.title}</h3>
              <button
                onClick={() => setShowTaskModal(false)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-300">{selectedTask.description}</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-700/50 rounded-lg p-3">
                  <p className="text-sm text-gray-400">Status</p>
                  <p className="text-white font-semibold capitalize">{selectedTask.status}</p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-3">
                  <p className="text-sm text-gray-400">Priority</p>
                  <p className={`font-semibold capitalize ${getPriorityColor(selectedTask.priority)} inline-block px-2 py-1 rounded`}>
                    {selectedTask.priority}
                  </p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-3">
                  <p className="text-sm text-gray-400">Assigned To</p>
                  <p className="text-white">{selectedTask.assignedTo.join(', ')}</p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-3">
                  <p className="text-sm text-gray-400">Assigned By</p>
                  <p className="text-white">{selectedTask.assignedBy}</p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-3">
                  <p className="text-sm text-gray-400">Start Date</p>
                  <p className="text-white">{selectedTask.startDate}</p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-3">
                  <p className="text-sm text-gray-400">Due Date</p>
                  <p className="text-white">{selectedTask.dueDate}</p>
                </div>
                {selectedTask.completedDate && (
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <p className="text-sm text-gray-400">Completed Date</p>
                    <p className="text-white">{selectedTask.completedDate}</p>
                  </div>
                )}
                <div className="bg-gray-700/50 rounded-lg p-3">
                  <p className="text-sm text-gray-400">Hours Spent</p>
                  <p className="text-white">{selectedTask.hoursSpent} hours</p>
                </div>
              </div>

              {/* Comments */}
              {selectedTask.comments.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Comments</h4>
                  <div className="space-y-3">
                    {selectedTask.comments.map((comment, index) => (
                      <div key={index} className="bg-gray-700/30 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-semibold text-blue-400">{comment.user}</p>
                          <p className="text-xs text-gray-500">{comment.date}</p>
                        </div>
                        <p className="text-gray-300 text-sm">{comment.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}