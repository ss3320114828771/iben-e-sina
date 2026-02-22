// ==================== SIMPLE TYPES ====================

export interface User {
  id: number
  name: string
  email: string
  role: string
  avatar?: string
  department?: string
}

export interface Project {
  id: number
  title: string
  description: string
  department: string
  supervisor: string
  status: string
  progress: number
  priority: string
  startDate: string
  endDate: string
}

export interface Task {
  id: number
  projectId: number
  projectName: string
  title: string
  description: string
  assignedTo: string[]
  priority: string
  status: string
  dueDate: string
}

export interface Notification {
  id: number
  userId: number
  type: string
  title: string
  message: string
  read: boolean
  createdAt: string
}

export interface Activity {
  id: number
  userName: string
  action: string
  target: string
  createdAt: string
}

export interface Course {
  id: number
  name: string
  duration: string
  department: string
  fee: string
  seats: number
  icon: string
}

export interface Department {
  id: number
  name: string
  head: string
  icon: string
}

// ==================== MOCK USERS ====================

export const users: User[] = [
  {
    id: 1,
    name: 'Hafiz Syed Sajid Hussain',
    email: 'admin@ibnesina.edu.pk',
    role: 'admin',
    avatar: '👨‍🏫',
    department: 'Administration'
  },
  {
    id: 2,
    name: 'Dr. Muhammad Ali',
    email: 'dr.ali@ibnesina.edu.pk',
    role: 'faculty',
    avatar: '👨‍🔬',
    department: 'Medical Lab'
  },
  {
    id: 3,
    name: 'Ali Ahmed',
    email: 'ali@student.ibnesina.edu.pk',
    role: 'student',
    avatar: '👨‍🎓',
    department: 'MLT'
  },
  {
    id: 4,
    name: 'Sara Khan',
    email: 'sara@student.ibnesina.edu.pk',
    role: 'student',
    avatar: '👩‍🎓',
    department: 'Radiology'
  }
]

// ==================== MOCK PROJECTS ====================

export const projects: Project[] = [
  {
    id: 1,
    title: 'Blood Bank Management System',
    description: 'System for managing blood donations and inventory',
    department: 'Medical Lab',
    supervisor: 'Dr. Muhammad Ali',
    status: 'ongoing',
    progress: 65,
    priority: 'high',
    startDate: '2024-01-15',
    endDate: '2024-06-30'
  },
  {
    id: 2,
    title: 'X-Ray Analysis Tool',
    description: 'AI tool for X-ray image analysis',
    department: 'Radiology',
    supervisor: 'Dr. Fatima Hassan',
    status: 'completed',
    progress: 100,
    priority: 'high',
    startDate: '2023-09-01',
    endDate: '2024-02-28'
  },
  {
    id: 3,
    title: 'OT Scheduling System',
    description: 'Operation theater scheduling system',
    department: 'OT Tech',
    supervisor: 'Prof. Kamran Shahzad',
    status: 'pending',
    progress: 0,
    priority: 'medium',
    startDate: '2024-03-01',
    endDate: '2024-08-31'
  }
]

// ==================== MOCK TASKS ====================

export const tasks: Task[] = [
  {
    id: 1,
    projectId: 1,
    projectName: 'Blood Bank System',
    title: 'Design Database Schema',
    description: 'Create database design',
    assignedTo: ['Ali Ahmed', 'Sara Khan'],
    priority: 'high',
    status: 'completed',
    dueDate: '2024-01-30'
  },
  {
    id: 2,
    projectId: 1,
    projectName: 'Blood Bank System',
    title: 'Develop API Endpoints',
    description: 'Create REST APIs',
    assignedTo: ['Ali Ahmed'],
    priority: 'high',
    status: 'ongoing',
    dueDate: '2024-02-28'
  },
  {
    id: 3,
    projectId: 1,
    projectName: 'Blood Bank System',
    title: 'Create Frontend',
    description: 'Build React components',
    assignedTo: ['Sara Khan'],
    priority: 'medium',
    status: 'pending',
    dueDate: '2024-03-15'
  }
]

// ==================== MOCK NOTIFICATIONS ====================

export const notifications: Notification[] = [
  {
    id: 1,
    userId: 1,
    type: 'task',
    title: 'Task Assigned',
    message: 'New task: Design Database Schema',
    read: false,
    createdAt: new Date(Date.now() - 5 * 60000).toISOString()
  },
  {
    id: 2,
    userId: 1,
    type: 'comment',
    title: 'New Comment',
    message: 'Ali commented on your task',
    read: false,
    createdAt: new Date(Date.now() - 30 * 60000).toISOString()
  },
  {
    id: 3,
    userId: 1,
    type: 'project',
    title: 'Project Update',
    message: 'Project progress updated to 65%',
    read: true,
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString()
  }
]

// ==================== MOCK ACTIVITIES ====================

export const activities: Activity[] = [
  {
    id: 1,
    userName: 'Ali Ahmed',
    action: 'completed task',
    target: 'Database Design',
    createdAt: new Date(Date.now() - 10 * 60000).toISOString()
  },
  {
    id: 2,
    userName: 'Sara Khan',
    action: 'commented on',
    target: 'API Development',
    createdAt: new Date(Date.now() - 25 * 60000).toISOString()
  },
  {
    id: 3,
    userName: 'Dr. Muhammad Ali',
    action: 'assigned task',
    target: 'Bilal Ahmed',
    createdAt: new Date(Date.now() - 45 * 60000).toISOString()
  }
]

// ==================== MOCK COURSES ====================

export const courses: Course[] = [
  {
    id: 1,
    name: 'Medical Lab Technology',
    duration: '2 Years',
    department: 'Medical Lab',
    fee: '45,000/semester',
    seats: 50,
    icon: '🔬'
  },
  {
    id: 2,
    name: 'Radiology & Imaging',
    duration: '2 Years',
    department: 'Radiology',
    fee: '50,000/semester',
    seats: 40,
    icon: '📡'
  },
  {
    id: 3,
    name: 'Operation Theater Tech',
    duration: '2 Years',
    department: 'OT Tech',
    fee: '48,000/semester',
    seats: 35,
    icon: '🏥'
  }
]

// ==================== MOCK DEPARTMENTS ====================

export const departments: Department[] = [
  {
    id: 1,
    name: 'Medical Lab Technology',
    head: 'Dr. Muhammad Ali',
    icon: '🔬'
  },
  {
    id: 2,
    name: 'Radiology & Imaging',
    head: 'Dr. Fatima Hassan',
    icon: '📡'
  },
  {
    id: 3,
    name: 'Operation Theater Tech',
    head: 'Prof. Kamran Shahzad',
    icon: '🏥'
  }
]

// ==================== SIMPLE STATS ====================

export const getDashboardStats = () => {
  return {
    totalProjects: projects.length,
    ongoingProjects: projects.filter(p => p.status === 'ongoing').length,
    completedProjects: projects.filter(p => p.status === 'completed').length,
    totalTasks: tasks.length,
    completedTasks: tasks.filter(t => t.status === 'completed').length,
    totalStudents: users.filter(u => u.role === 'student').length,
    totalFaculty: users.filter(u => u.role === 'faculty').length
  }
}

// ==================== SIMPLE HELPER FUNCTIONS ====================

// Get user by ID
export const getUserById = (id: number) => {
  return users.find(u => u.id === id)
}

// Get project by ID
export const getProjectById = (id: number) => {
  return projects.find(p => p.id === id)
}

// Get projects by status
export const getProjectsByStatus = (status: string) => {
  return projects.filter(p => p.status === status)
}

// Get task by ID
export const getTaskById = (id: number) => {
  return tasks.find(t => t.id === id)
}

// Get tasks by project
export const getTasksByProject = (projectId: number) => {
  return tasks.filter(t => t.projectId === projectId)
}

// Get tasks by user
export const getTasksByUser = (userName: string) => {
  return tasks.filter(t => t.assignedTo.includes(userName))
}

// Get notifications for user
export const getUserNotifications = (userId: number) => {
  return notifications.filter(n => n.userId === userId)
}

// Get unread count
export const getUnreadCount = (userId: number) => {
  return notifications.filter(n => n.userId === userId && !n.read).length
}

// Get recent activities
export const getRecentActivities = (limit: number = 5) => {
  return activities
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit)
}

// Simple date formatter
export const formatDate = (date: string) => {
  const d = new Date(date)
  const now = new Date()
  const diff = Math.floor((now.getTime() - d.getTime()) / 60000)
  
  if (diff < 1) return 'just now'
  if (diff < 60) return `${diff} min ago`
  if (diff < 1440) return `${Math.floor(diff / 60)} hour ago`
  return d.toLocaleDateString()
}

// Get status color
export const getStatusColor = (status: string) => {
  if (status === 'completed') return 'green'
  if (status === 'ongoing') return 'blue'
  if (status === 'pending') return 'yellow'
  if (status === 'high') return 'red'
  if (status === 'medium') return 'yellow'
  if (status === 'low') return 'green'
  return 'gray'
}

// Get status icon
export const getStatusIcon = (status: string) => {
  if (status === 'completed') return '✅'
  if (status === 'ongoing') return '⚙️'
  if (status === 'pending') return '⏳'
  if (status === 'high') return '🔴'
  if (status === 'medium') return '🟡'
  if (status === 'low') return '🟢'
  return '📝'
}