// ==================== PROJECT TYPES ====================

// Project status options
export type ProjectStatus = 'pending' | 'ongoing' | 'completed' | 'archived'

// Project priority options
export type ProjectPriority = 'low' | 'medium' | 'high'

// Team member interface
export interface TeamMember {
  id: number
  name: string
  role: string
  email: string
  avatar?: string
}

// Main Project interface
export interface Project {
  id: number
  title: string
  description: string
  department: string
  supervisor: string
  supervisorId: number
  students: string[]
  studentIds: number[]
  status: ProjectStatus
  progress: number
  priority: ProjectPriority
  startDate: string
  endDate: string
  budget: string
  tasks: number
  completedTasks: number
  attachments: number
  team: TeamMember[]
  createdAt: string
  updatedAt: string
}

// Project creation data (omit auto-generated fields)
export interface CreateProjectData {
  title: string
  description: string
  department: string
  supervisor: string
  supervisorId: number
  startDate: string
  endDate: string
  budget?: string
  priority?: ProjectPriority
}

// Project update data (all fields optional)
export interface UpdateProjectData {
  title?: string
  description?: string
  department?: string
  supervisor?: string
  status?: ProjectStatus
  progress?: number
  endDate?: string
  budget?: string
  priority?: ProjectPriority
}

// Project filter options
export interface ProjectFilter {
  status?: ProjectStatus
  department?: string
  priority?: ProjectPriority
  search?: string
  supervisor?: string
  page?: number
  limit?: number
}

// Project statistics
export interface ProjectStats {
  total: number
  ongoing: number
  completed: number
  pending: number
  archived: number
  highPriority: number
  averageProgress: number
  completionRate: number
}

// Project summary (for lists/cards)
export interface ProjectSummary {
  id: number
  title: string
  department: string
  supervisor: string
  status: ProjectStatus
  progress: number
  priority: ProjectPriority
  endDate: string
  tasks: number
  completedTasks: number
}

// Project timeline event
export interface ProjectTimelineEvent {
  id: number
  projectId: number
  type: 'created' | 'updated' | 'status_change' | 'task_completed' | 'milestone'
  title: string
  description?: string
  userId: number
  userName: string
  createdAt: string
}

// Project milestone
export interface ProjectMilestone {
  id: number
  projectId: number
  title: string
  description?: string
  dueDate: string
  completed: boolean
  completedDate?: string
}

// Project document/attachment
export interface ProjectDocument {
  id: number
  projectId: number
  name: string
  url: string
  type: 'image' | 'document' | 'video' | 'other'
  size: number
  uploadedBy: string
  uploadedById: number
  uploadedAt: string
}

// Project comment
export interface ProjectComment {
  id: number
  projectId: number
  userId: number
  userName: string
  userAvatar?: string
  content: string
  attachments?: ProjectDocument[]
  createdAt: string
  updatedAt?: string
}

// ==================== HELPER FUNCTIONS ====================

// Get status color
export function getProjectStatusColor(status: ProjectStatus): string {
  const colors: Record<ProjectStatus, string> = {
    pending: 'yellow',
    ongoing: 'blue',
    completed: 'green',
    archived: 'gray'
  }
  return colors[status]
}

// Get priority color
export function getProjectPriorityColor(priority: ProjectPriority): string {
  const colors: Record<ProjectPriority, string> = {
    low: 'green',
    medium: 'yellow',
    high: 'red'
  }
  return colors[priority]
}

// Get status icon
export function getProjectStatusIcon(status: ProjectStatus): string {
  const icons: Record<ProjectStatus, string> = {
    pending: '⏳',
    ongoing: '⚙️',
    completed: '✅',
    archived: '📦'
  }
  return icons[status]
}

// Get priority icon
export function getProjectPriorityIcon(priority: ProjectPriority): string {
  const icons: Record<ProjectPriority, string> = {
    low: '🟢',
    medium: '🟡',
    high: '🔴'
  }
  return icons[priority]
}

// Calculate days remaining
export function getDaysRemaining(endDate: string): number {
  const today = new Date()
  const end = new Date(endDate)
  const diffTime = end.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

// Check if project is overdue
export function isProjectOverdue(project: Project): boolean {
  if (project.status === 'completed') return false
  return getDaysRemaining(project.endDate) < 0
}

// Check if project is at risk
export function isProjectAtRisk(project: Project): boolean {
  if (project.status === 'completed') return false
  const daysLeft = getDaysRemaining(project.endDate)
  return daysLeft <= 7 && daysLeft >= 0 // At risk if less than 7 days left
}

// Get project progress status
export function getProjectProgressStatus(progress: number): string {
  if (progress === 0) return 'Not Started'
  if (progress < 25) return 'Early Stage'
  if (progress < 50) return 'In Progress'
  if (progress < 75) return 'Mid Stage'
  if (progress < 100) return 'Final Stage'
  return 'Completed'
}

// Calculate completion percentage
export function calculateCompletion(completed: number, total: number): number {
  if (total === 0) return 0
  return Math.round((completed / total) * 100)
}

// Format project date
export function formatProjectDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// ==================== VALIDATION FUNCTIONS ====================

// Validate project data
export function validateProject(data: Partial<Project>): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data.title) errors.push('Title is required')
  if (!data.description) errors.push('Description is required')
  if (!data.department) errors.push('Department is required')
  if (!data.supervisor) errors.push('Supervisor is required')
  if (!data.startDate) errors.push('Start date is required')
  if (!data.endDate) errors.push('End date is required')

  if (data.startDate && data.endDate) {
    const start = new Date(data.startDate)
    const end = new Date(data.endDate)
    if (end <= start) {
      errors.push('End date must be after start date')
    }
  }

  if (data.progress !== undefined && (data.progress < 0 || data.progress > 100)) {
    errors.push('Progress must be between 0 and 100')
  }

  return {
    valid: errors.length === 0,
    errors
  }
}

// ==================== MOCK DATA GENERATOR ====================

// Generate mock project (for testing)
export function generateMockProject(id: number): Project {
  const statuses: ProjectStatus[] = ['pending', 'ongoing', 'completed', 'archived']
  const priorities: ProjectPriority[] = ['low', 'medium', 'high']
  
  return {
    id,
    title: `Project ${id}`,
    description: `Description for project ${id}`,
    department: 'Medical Lab Technology',
    supervisor: 'Dr. Muhammad Ali',
    supervisorId: 2,
    students: ['Ali Ahmed', 'Sara Khan'],
    studentIds: [5, 6],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    progress: Math.floor(Math.random() * 100),
    priority: priorities[Math.floor(Math.random() * priorities.length)],
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    budget: `${Math.floor(Math.random() * 200) + 50},000`,
    tasks: Math.floor(Math.random() * 30) + 10,
    completedTasks: Math.floor(Math.random() * 20),
    attachments: Math.floor(Math.random() * 10),
    team: [
      { id: 2, name: 'Dr. Muhammad Ali', role: 'Supervisor', email: 'dr.ali@example.com' },
      { id: 5, name: 'Ali Ahmed', role: 'Developer', email: 'ali@example.com' }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
}