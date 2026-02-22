'use client'

import { useState } from 'react'
import TaskCard from './TaskCard'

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

interface TaskColumnProps {
  title: string
  status: 'pending' | 'ongoing' | 'completed'
  tasks: Task[]
  icon?: string
  color?: string
  onTaskMove?: (taskId: number, newStatus: string) => void
  onTaskClick?: (taskId: number) => void
  onTaskEdit?: (taskId: number) => void
  onTaskDelete?: (taskId: number) => void
  onAddTask?: () => void
  limit?: number
}

export default function TaskColumn({
  title,
  status,
  tasks,
  icon = '📋',
  color = 'blue',
  onTaskMove,
  onTaskClick,
  onTaskEdit,
  onTaskDelete,
  onAddTask,
  limit
}: TaskColumnProps) {
  const [draggedOver, setDraggedOver] = useState(false)
  const [showAddCard, setShowAddCard] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')

  const filteredTasks = tasks.filter(task => task.status === status)
  const displayTasks = limit ? filteredTasks.slice(0, limit) : filteredTasks
  const remainingCount = limit ? filteredTasks.length - limit : 0

  const getColumnColor = () => {
    switch(color) {
      case 'blue': return 'border-blue-500 bg-blue-500/5'
      case 'green': return 'border-green-500 bg-green-500/5'
      case 'yellow': return 'border-yellow-500 bg-yellow-500/5'
      case 'red': return 'border-red-500 bg-red-500/5'
      case 'purple': return 'border-purple-500 bg-purple-500/5'
      default: return 'border-gray-500 bg-gray-500/5'
    }
  }

  const getHeaderColor = () => {
    switch(color) {
      case 'blue': return 'bg-blue-500/10 text-blue-400'
      case 'green': return 'bg-green-500/10 text-green-400'
      case 'yellow': return 'bg-yellow-500/10 text-yellow-400'
      case 'red': return 'bg-red-500/10 text-red-400'
      case 'purple': return 'bg-purple-500/10 text-purple-400'
      default: return 'bg-gray-500/10 text-gray-400'
    }
  }

  const getBadgeColor = () => {
    switch(color) {
      case 'blue': return 'bg-blue-500 text-white'
      case 'green': return 'bg-green-500 text-white'
      case 'yellow': return 'bg-yellow-500 text-white'
      case 'red': return 'bg-red-500 text-white'
      case 'purple': return 'bg-purple-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDraggedOver(true)
  }

  const handleDragLeave = () => {
    setDraggedOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDraggedOver(false)
    
    const taskId = e.dataTransfer.getData('taskId')
    if (taskId && onTaskMove) {
      onTaskMove(parseInt(taskId), status)
    }
  }

  const handleAddTask = () => {
    if (onAddTask) {
      onAddTask()
    } else {
      setShowAddCard(true)
    }
  }

  const handleNewTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newTaskTitle.trim()) {
      // Handle quick add task
      console.log('Add task:', newTaskTitle)
      setNewTaskTitle('')
      setShowAddCard(false)
    }
  }

  return (
    <div
      className={`
        flex flex-col h-full min-w-[300px] max-w-[350px] 
        bg-gray-800/30 rounded-xl border-2 
        ${getColumnColor()}
        ${draggedOver ? 'border-dashed scale-105' : ''}
        transition-all duration-200
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Column Header */}
      <div className={`p-4 rounded-t-xl ${getHeaderColor()} border-b border-gray-700`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{icon}</span>
            <h3 className="font-semibold">{title}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor()}`}>
              {filteredTasks.length}
            </span>
            <button
              onClick={handleAddTask}
              className="p-1 hover:bg-white/10 rounded transition-colors"
              title="Add new task"
            >
              +
            </button>
          </div>
        </div>

        {/* Column Stats */}
        <div className="flex gap-2 mt-2 text-xs">
          <span className="px-2 py-1 bg-gray-700/50 rounded">
            🔥 {filteredTasks.filter(t => t.priority === 'high').length} high
          </span>
          <span className="px-2 py-1 bg-gray-700/50 rounded">
            ⏰ {filteredTasks.filter(t => {
              const due = new Date(t.dueDate)
              const today = new Date()
              const diff = due.getTime() - today.getTime()
              const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
              return days <= 2 && days >= 0
            }).length} urgent
          </span>
        </div>
      </div>

      {/* Tasks Container */}
      <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[600px]">
        {displayTasks.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2 opacity-30">📭</div>
            <p className="text-sm text-gray-500">No tasks</p>
            <button
              onClick={handleAddTask}
              className="mt-2 text-xs text-blue-400 hover:text-blue-300"
            >
              + Add a task
            </button>
          </div>
        ) : (
          <>
            {displayTasks.map((task) => (
              <div
                key={task.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('taskId', task.id.toString())
                }}
                className="cursor-move"
              >
                <TaskCard
                  task={task}
                  compact
                  onStatusChange={onTaskMove}
                  onClick={onTaskClick}
                  onEdit={onTaskEdit}
                  onDelete={onTaskDelete}
                />
              </div>
            ))}

            {/* Show more indicator */}
            {remainingCount > 0 && (
              <div className="text-center py-2">
                <button
                  onClick={onAddTask}
                  className="text-xs text-gray-500 hover:text-gray-400"
                >
                  + {remainingCount} more tasks
                </button>
              </div>
            )}
          </>
        )}

        {/* Quick Add Task Form */}
        {showAddCard && !onAddTask && (
          <form onSubmit={handleNewTaskSubmit} className="bg-gray-700/30 rounded-lg p-3">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="Enter task title..."
              className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm mb-2"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => setShowAddCard(false)}
                className="px-3 py-1 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Column Footer */}
      <div className="p-3 border-t border-gray-700 text-xs text-gray-500">
        <div className="flex justify-between">
          <span>⏱️ {filteredTasks.reduce((acc, task) => acc + task.hoursSpent, 0)}h total</span>
          <span>💬 {filteredTasks.reduce((acc, task) => acc + task.comments, 0)} comments</span>
        </div>
      </div>
    </div>
  )
}