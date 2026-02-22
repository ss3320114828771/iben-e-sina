// ==================== TASK TYPES ====================

// Task status options
export type TaskStatus = 'pending' | 'ongoing' | 'completed' | 'blocked'

// Task priority options
export type TaskPriority = 'low' | 'medium' | 'high'

// Comment interface
export interface TaskComment {
  id: number
  userId: number
  userName: string
  userAvatar?: string
  content: string
  createdAt: string
  updatedAt?: string
}

// Attachment interface
export interface TaskAttachment {
  id: number
  name: string
  url: string
  type: 'image' | 'document' | 'video' | 'other'
  size: number
  uploadedBy: string
  uploadedById: number
  createdAt: string
}

// Main Task interface
export interface Task {
  id: number
  projectId: number
  projectName: string
  title: string
  description: string
  assignedTo: string[]
  assignedToIds: number[]
  assignedBy: string
  assignedById: number
  priority: TaskPriority
  status: TaskStatus
  startDate: string
  dueDate: string
  completedDate?: string
  estimatedHours: number
  hoursSpent: number
  comments: TaskComment[]
  attachments: TaskAttachment[]
  tags: string[]
  createdAt: string
  updatedAt: string
}

// Task creation data
export interface CreateTaskData {
  projectId: number
  projectName: string
  title: string
  description: string
  assignedTo: string[]
  assignedToIds: number[]
  priority: TaskPriority
  dueDate: string
  estimatedHours?: number
  tags?: string[]
}

// Task update data
export interface UpdateTaskData {
  title?: string
  description?: string
  assignedTo?: string[]
  assignedToIds?: number[]
  priority?: TaskPriority
  status?: TaskStatus
  dueDate?: string
  estimatedHours?: number
  hoursSpent?: number
  tags?: string[]
}

// Task filter options
export interface TaskFilter {
  projectId?: number
  status?: TaskStatus
  priority?: TaskPriority
  assignedTo?: string
  search?: string
  dueDate?: string
  page?: number
  limit?: number
}

// Task statistics
export interface TaskStats {
  total: number
  completed: number
  pending: number
  ongoing: number
  blocked: number
  overdue: number
  highPriority: number
  completionRate: number
}

// Task summary (for lists/cards)
export interface TaskSummary {
  id: number
  title: string
  projectId: number
  projectName: string
  assignedTo: string[]
  priority: TaskPriority
  status: TaskStatus
  dueDate: string
  comments: number
  attachments: number
}

// Task time tracking
export interface TaskTimeEntry {
  id: number
  taskId: number
  userId: number
  userName: string
  hours: number
  description?: string
  date: string
}

// Task dependency
export interface TaskDependency {
  id: number
  taskId: number
  dependsOn: number
  type: 'blocks' | 'blocked_by' | 'relates_to'
}

// ==================== HELPER FUNCTIONS ====================

// Get status color
export function getTaskStatusColor(status: TaskStatus): string {
  const colors: Record<TaskStatus, string> = {
    pending: 'yellow',
    ongoing: 'blue',
    completed: 'green',
    blocked: 'red'
  }
  return colors[status]
}

// Get priority color
export function getTaskPriorityColor(priority: TaskPriority): string {
  const colors: Record<TaskPriority, string> = {
    low: 'green',
    medium: 'yellow',
    high: 'red'
  }
  return colors[priority]
}

// Get status icon
export function getTaskStatusIcon(status: TaskStatus): string {
  const icons: Record<TaskStatus, string> = {
    pending: '⏳',
    ongoing: '⚙️',
    completed: '✅',
    blocked: '🚫'
  }
  return icons[status]
}

// Get priority icon
export function getTaskPriorityIcon(priority: TaskPriority): string {
  const icons: Record<TaskPriority, string> = {
    low: '🟢',
    medium: '🟡',
    high: '🔴'
  }
  return icons[priority]
}

// Calculate days remaining
export function getTaskDaysRemaining(dueDate: string): number {
  const today = new Date()
  const due = new Date(dueDate)
  const diffTime = due.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

// Check if task is overdue
export function isTaskOverdue(task: Task): boolean {
  if (task.status === 'completed') return false
  return getTaskDaysRemaining(task.dueDate) < 0
}

// Check if task is due soon
export function isTaskDueSoon(task: Task, days: number = 3): boolean {
  if (task.status === 'completed') return false
  const daysLeft = getTaskDaysRemaining(task.dueDate)
  return daysLeft <= days && daysLeft >= 0
}

// Get task progress status
export function getTaskProgressStatus(task: Task): string {
  if (task.status === 'completed') return 'Complete'
  if (task.status === 'blocked') return 'Blocked'
  if (task.hoursSpent === 0) return 'Not Started'
  if (task.hoursSpent < task.estimatedHours) return 'In Progress'
  if (task.hoursSpent >= task.estimatedHours) return 'Exceeded Estimate'
  return 'In Progress'
}

// Calculate task progress percentage
export function calculateTaskProgress(task: Task): number {
  if (task.status === 'completed') return 100
  if (task.estimatedHours === 0) return 0
  const progress = Math.round((task.hoursSpent / task.estimatedHours) * 100)
  return Math.min(progress, 100)
}

// Format task date
export function formatTaskDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// ==================== VALIDATION FUNCTIONS ====================

// Validate task data
export function validateTask(data: Partial<Task>): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data.title) errors.push('Title is required')
  if (!data.description) errors.push('Description is required')
  if (!data.projectId) errors.push('Project is required')
  if (!data.assignedTo?.length) errors.push('Assign at least one person')
  if (!data.dueDate) errors.push('Due date is required')

  if (data.estimatedHours && data.estimatedHours < 0) {
    errors.push('Estimated hours cannot be negative')
  }

  if (data.hoursSpent && data.hoursSpent < 0) {
    errors.push('Hours spent cannot be negative')
  }

  return {
    valid: errors.length === 0,
    errors
  }
}

// Validate time entry
export function validateTimeEntry(entry: Partial<TaskTimeEntry>): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!entry.hours) errors.push('Hours are required')
  if (entry.hours && entry.hours <= 0) errors.push('Hours must be positive')
  if (entry.hours && entry.hours > 24) errors.push('Cannot log more than 24 hours')

  return {
    valid: errors.length === 0,
    errors
  }
}

// ==================== MOCK DATA GENERATOR ====================

// Generate mock task (for testing)
export function generateMockTask(id: number, projectId: number = 1): Task {
  const statuses: TaskStatus[] = ['pending', 'ongoing', 'completed', 'blocked']
  const priorities: TaskPriority[] = ['low', 'medium', 'high']
  const users = ['Ali Ahmed', 'Sara Khan', 'Bilal Ahmed']
  
  const status = statuses[Math.floor(Math.random() * statuses.length)]
  const estimatedHours = Math.floor(Math.random() * 40) + 10
  
  return {
    id,
    projectId,
    projectName: `Project ${projectId}`,
    title: `Task ${id}: ${['Design', 'Develop', 'Test', 'Review'][Math.floor(Math.random() * 4)]}`,
    description: `Description for task ${id}`,
    assignedTo: [users[Math.floor(Math.random() * users.length)]],
    assignedToIds: [Math.floor(Math.random() * 10) + 1],
    assignedBy: 'Dr. Muhammad Ali',
    assignedById: 2,
    priority: priorities[Math.floor(Math.random() * priorities.length)],
    status,
    startDate: new Date().toISOString(),
    dueDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    completedDate: status === 'completed' ? new Date().toISOString() : undefined,
    estimatedHours,
    hoursSpent: status === 'completed' ? estimatedHours : Math.floor(Math.random() * estimatedHours),
    comments: [],
    attachments: [],
    tags: ['development', 'frontend'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
}

// Generate mock comments
export function generateMockComments(taskId: number, count: number = 3): TaskComment[] {
  const comments: TaskComment[] = []
  const users = ['Ali Ahmed', 'Sara Khan', 'Dr. Muhammad Ali']
  
  for (let i = 1; i <= count; i++) {
    comments.push({
      id: i,
      userId: i,
      userName: users[Math.floor(Math.random() * users.length)],
      content: `This is comment ${i} for task ${taskId}`,
      createdAt: new Date(Date.now() - i * 3600000).toISOString()
    })
  }
  
  return comments
}

// ==================== SORTING FUNCTIONS ====================

// Sort tasks by due date
export function sortTasksByDueDate(tasks: Task[], ascending: boolean = true): Task[] {
  return [...tasks].sort((a, b) => {
    const dateA = new Date(a.dueDate).getTime()
    const dateB = new Date(b.dueDate).getTime()
    return ascending ? dateA - dateB : dateB - dateA
  })
}

// Sort tasks by priority
export function sortTasksByPriority(tasks: Task[]): Task[] {
  const priorityWeight: Record<TaskPriority, number> = {
    high: 3,
    medium: 2,
    low: 1
  }
  
  return [...tasks].sort((a, b) => 
    priorityWeight[b.priority] - priorityWeight[a.priority]
  )
}

// Sort tasks by status
export function sortTasksByStatus(tasks: Task[]): Task[] {
  const statusOrder: Record<TaskStatus, number> = {
    ongoing: 1,
    pending: 2,
    blocked: 3,
    completed: 4
  }
  
  return [...tasks].sort((a, b) => 
    statusOrder[a.status] - statusOrder[b.status]
  )
}

// ==================== FILTERING FUNCTIONS ====================

// Filter tasks by search query
export function filterTasksBySearch(tasks: Task[], query: string): Task[] {
  if (!query) return tasks
  
  const lowerQuery = query.toLowerCase()
  return tasks.filter(task => 
    task.title.toLowerCase().includes(lowerQuery) ||
    task.description.toLowerCase().includes(lowerQuery) ||
    task.projectName.toLowerCase().includes(lowerQuery)
  )
}

// Filter tasks by assignee
export function filterTasksByAssignee(tasks: Task[], assignee: string): Task[] {
  if (!assignee) return tasks
  
  return tasks.filter(task => 
    task.assignedTo.some(name => 
      name.toLowerCase().includes(assignee.toLowerCase())
    )
  )
}

// Get overdue tasks
export function getOverdueTasks(tasks: Task[]): Task[] {
  return tasks.filter(task => isTaskOverdue(task))
}

// Get tasks due soon
export function getTasksDueSoon(tasks: Task[], days: number = 3): Task[] {
  return tasks.filter(task => isTaskDueSoon(task, days))
}

// ==================== STATISTICS FUNCTIONS ====================

// Calculate task statistics
export function calculateTaskStats(tasks: Task[]): TaskStats {
  const now = new Date()
  
  return {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    pending: tasks.filter(t => t.status === 'pending').length,
    ongoing: tasks.filter(t => t.status === 'ongoing').length,
    blocked: tasks.filter(t => t.status === 'blocked').length,
    overdue: tasks.filter(t => 
      t.status !== 'completed' && new Date(t.dueDate) < now
    ).length,
    highPriority: tasks.filter(t => t.priority === 'high').length,
    completionRate: tasks.length > 0 
      ? Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100)
      : 0
  }
}

// Calculate hours summary
export function calculateHoursSummary(tasks: Task[]): {
  totalEstimated: number
  totalSpent: number
  remaining: number
} {
  const totalEstimated = tasks.reduce((sum, t) => sum + t.estimatedHours, 0)
  const totalSpent = tasks.reduce((sum, t) => sum + t.hoursSpent, 0)
  
  return {
    totalEstimated,
    totalSpent,
    remaining: Math.max(0, totalEstimated - totalSpent)
  }
}