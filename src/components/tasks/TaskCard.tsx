'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Task {
  id: number
  title: string
  description: string
  projectId: number
  projectName: string
  assignedTo: string[]
  assignedBy: string
  priority: 'low' | 'medium' | 'high'
  status: 'pending' | 'ongoing' | 'completed'
  dueDate: string
  comments: number
  attachments: number
  hoursSpent: number
}

interface TaskCardProps {
  task: Task
  onStatusChange?: (taskId: number, newStatus: string) => void
  onEdit?: (taskId: number) => void
  onDelete?: (taskId: number) => void
  onClick?: (taskId: number) => void
  compact?: boolean
}

export default function TaskCard({ 
  task, 
  onStatusChange, 
  onEdit, 
  onDelete, 
  onClick,
  compact = false 
}: TaskCardProps) {
  const [showActions, setShowActions] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'text-red-500 bg-red-500/10 border-red-500/20'
      case 'medium': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20'
      case 'low': return 'text-green-500 bg-green-500/10 border-green-500/20'
      default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20'
    }
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'completed': return 'text-green-500 bg-green-500/10 border-green-500/20'
      case 'ongoing': return 'text-blue-500 bg-blue-500/10 border-blue-500/20'
      case 'pending': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20'
      default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch(priority) {
      case 'high': return '🔴'
      case 'medium': return '🟡'
      case 'low': return '🟢'
      default: return '⚪'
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

  const getDaysRemaining = (dueDate: string) => {
    const today = new Date()
    const due = new Date(dueDate)
    const diffTime = due.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const daysRemaining = getDaysRemaining(task.dueDate)
  const isOverdue = daysRemaining < 0
  const isUrgent = daysRemaining <= 2 && daysRemaining >= 0

  const handleClick = () => {
    if (onClick) {
      onClick(task.id)
    } else {
      setShowDetails(!showDetails)
    }
  }

  const handleStatusChange = (newStatus: string) => {
    if (onStatusChange) {
      onStatusChange(task.id, newStatus)
    }
  }

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onEdit) {
      onEdit(task.id)
    }
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onDelete) {
      onDelete(task.id)
    }
  }

  // Compact View
  if (compact) {
    return (
      <div 
        className="bg-gray-800/50 rounded-lg p-3 hover:bg-gray-700/50 transition-all cursor-pointer group"
        onClick={handleClick}
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
      >
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-medium text-white text-sm truncate flex-1">{task.title}</h4>
          <span className={`ml-2 text-xs px-2 py-1 rounded-full ${getPriorityColor(task.priority)}`}>
            {getPriorityIcon(task.priority)} {task.priority}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded-full ${getStatusColor(task.status)}`}>
              {getStatusIcon(task.status)} {task.status}
            </span>
            <span className="text-gray-500">{task.comments} 💬</span>
          </div>
          <span className={isOverdue ? 'text-red-500' : isUrgent ? 'text-yellow-500' : 'text-gray-500'}>
            {isOverdue ? 'Overdue' : `${daysRemaining}d left`}
          </span>
        </div>

        {showActions && (
          <div className="flex justify-end gap-2 mt-2 pt-2 border-t border-gray-700">
            <button 
              onClick={handleEdit}
              className="text-xs text-blue-400 hover:text-blue-300"
            >
              Edit
            </button>
            <button 
              onClick={handleDelete}
              className="text-xs text-red-400 hover:text-red-300"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    )
  }

  // Full View
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 hover:border-gray-600 transition-all">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <Link 
              href={`/dashboard/tasks/${task.id}`}
              className="text-lg font-semibold text-white hover:text-blue-400 transition-colors"
            >
              {task.title}
            </Link>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">{task.description}</p>
          </div>
          <button
            onClick={() => setShowActions(!showActions)}
            className="p-1 text-gray-500 hover:text-white"
          >
            ⋮
          </button>
        </div>

        {/* Action Menu */}
        {showActions && (
          <div className="absolute mt-2 right-4 bg-gray-700 rounded-lg shadow-xl border border-gray-600 py-1 z-10">
            <button 
              onClick={handleEdit}
              className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-600 hover:text-white"
            >
              ✏️ Edit Task
            </button>
            <button 
              onClick={handleDelete}
              className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
            >
              🗑️ Delete Task
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Project & Assignee */}
        <div className="flex items-center justify-between text-sm">
          <Link 
            href={`/dashboard/projects/${task.projectId}`}
            className="text-blue-400 hover:text-blue-300"
          >
            📁 {task.projectName}
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-gray-500">Assigned by:</span>
            <span className="text-white">{task.assignedBy}</span>
          </div>
        </div>

        {/* Assigned To */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">👥</span>
          <div className="flex flex-wrap gap-1">
            {task.assignedTo.map((person, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-gray-700 rounded-lg text-xs text-white"
              >
                {person}
              </span>
            ))}
          </div>
        </div>

        {/* Priority & Status */}
        <div className="flex flex-wrap gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
            {getPriorityIcon(task.priority)} Priority: {task.priority}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
            {getStatusIcon(task.status)} {task.status}
          </span>
        </div>

        {/* Progress & Stats */}
        <div className="grid grid-cols-3 gap-2 text-center text-sm">
          <div className="bg-gray-700/30 rounded-lg p-2">
            <p className="text-gray-500 text-xs">Hours</p>
            <p className="text-white font-medium">{task.hoursSpent}h</p>
          </div>
          <div className="bg-gray-700/30 rounded-lg p-2">
            <p className="text-gray-500 text-xs">Comments</p>
            <p className="text-white font-medium">{task.comments}</p>
          </div>
          <div className="bg-gray-700/30 rounded-lg p-2">
            <p className="text-gray-500 text-xs">Files</p>
            <p className="text-white font-medium">{task.attachments}</p>
          </div>
        </div>

        {/* Due Date */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-700">
          <div className="flex items-center gap-2">
            <span className="text-gray-500">📅</span>
            <span className="text-sm text-white">Due: {task.dueDate}</span>
          </div>
          <span className={`text-sm font-medium ${
            isOverdue ? 'text-red-500' : isUrgent ? 'text-yellow-500' : 'text-gray-400'
          }`}>
            {isOverdue ? 'Overdue!' : `${daysRemaining} days remaining`}
          </span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-3 bg-gray-900/50 border-t border-gray-700 flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => handleStatusChange('pending')}
            className={`px-3 py-1 rounded-lg text-xs transition-colors ${
              task.status === 'pending' 
                ? 'bg-yellow-500 text-white' 
                : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
            }`}
          >
            ⏳ Pending
          </button>
          <button
            onClick={() => handleStatusChange('ongoing')}
            className={`px-3 py-1 rounded-lg text-xs transition-colors ${
              task.status === 'ongoing' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
            }`}
          >
            ⚙️ Ongoing
          </button>
          <button
            onClick={() => handleStatusChange('completed')}
            className={`px-3 py-1 rounded-lg text-xs transition-colors ${
              task.status === 'completed' 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
            }`}
          >
            ✅ Complete
          </button>
        </div>
        <Link
          href={`/dashboard/tasks/${task.id}`}
          className="text-blue-400 hover:text-blue-300 text-sm"
        >
          View Details →
        </Link>
      </div>
    </div>
  )
}