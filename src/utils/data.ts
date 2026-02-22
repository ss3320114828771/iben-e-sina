import {
  USER_ROLES,
  PROJECT_STATUS,
  PROJECT_PRIORITY,
  TASK_STATUS,
  TASK_PRIORITY,
  DEPARTMENTS
} from '@/utils/constants'

// ==================== USER TYPES ====================

export interface User {
  id: number
  name: string
  email: string
  role: typeof USER_ROLES[keyof typeof USER_ROLES]
  avatar?: string
  department?: string
  phone?: string
  bio?: string
  joinDate: string
  lastActive: string
  status: 'online' | 'away' | 'offline'
}

// ==================== PROJECT TYPES ====================

export interface Project {
  id: number
  title: string
  description: string
  department: string
  supervisor: string
  supervisorId: number
  students: string[]
  studentIds: number[]
  status: typeof PROJECT_STATUS[keyof typeof PROJECT_STATUS]
  progress: number
  priority: typeof PROJECT_PRIORITY[keyof typeof PROJECT_PRIORITY]
  startDate: string
  endDate: string
  budget: string
  tasks: number
  completedTasks: number
  attachments: number
  createdAt: string
  updatedAt: string
}

// ==================== TASK TYPES ====================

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
  priority: typeof TASK_PRIORITY[keyof typeof TASK_PRIORITY]
  status: typeof TASK_STATUS[keyof typeof TASK_STATUS]
  startDate: string
  dueDate: string
  completedDate?: string
  estimatedHours: number
  hoursSpent: number
  comments: number
  attachments: number
  tags: string[]
  createdAt: string
  updatedAt: string
}

// ==================== NOTIFICATION TYPES ====================

export interface Notification {
  id: number
  userId: number
  type: 'task' | 'project' | 'comment' | 'deadline' | 'system'
  title: string
  message: string
  read: boolean
  createdAt: string
}

// ==================== ACTIVITY TYPES ====================

export interface Activity {
  id: number
  userId: number
  userName: string
  userAvatar?: string
  action: string
  target: string
  targetId?: number
  details?: string
  createdAt: string
}

// ==================== COURSE TYPES ====================

export interface Course {
  id: number
  name: string
  code: string
  duration: string
  department: string
  fee: string
  seats: number
  enrolled: number
  icon: string
}

// ==================== DEPARTMENT TYPES ====================

export interface Department {
  id: number
  name: string
  head: string
  headId: number
  students: number
  faculty: number
  projects: number
  icon: string
}

// ==================== MOCK USERS ====================

export const users: User[] = [
  {
    id: 1,
    name: 'Hafiz Syed Sajid Hussain',
    email: 'admin@ibnesina.edu.pk',
    role: USER_ROLES.ADMIN,
    avatar: '👨‍🏫',
    department: 'Administration',
    phone: '+92 308 4591993',
    bio: 'Founder and Principal with 15+ years of experience in paramedical education.',
    joinDate: '2020-01-15',
    lastActive: new Date().toISOString(),
    status: 'online'
  },
  {
    id: 2,
    name: 'Dr. Muhammad Ali',
    email: 'dr.ali@ibnesina.edu.pk',
    role: USER_ROLES.FACULTY,
    avatar: '👨‍🔬',
    department: 'Medical Lab Technology',
    phone: '+92 300 1234567',
    bio: 'PhD in Clinical Pathology with 10 years of teaching experience.',
    joinDate: '2021-03-10',
    lastActive: new Date().toISOString(),
    status: 'online'
  },
  {
    id: 3,
    name: 'Dr. Fatima Hassan',
    email: 'dr.fatima@ibnesina.edu.pk',
    role: USER_ROLES.FACULTY,
    avatar: '👩‍🔬',
    department: 'Radiology & Imaging',
    phone: '+92 321 7654321',
    bio: 'Specialist in Diagnostic Radiology with 8 years of experience.',
    joinDate: '2021-08-20',
    lastActive: new Date().toISOString(),
    status: 'away'
  },
  {
    id: 4,
    name: 'Prof. Kamran Shahzad',
    email: 'kamran@ibnesina.edu.pk',
    role: USER_ROLES.SUPERVISOR,
    avatar: '👨‍⚕️',
    department: 'Operation Theater Tech',
    phone: '+92 333 9876543',
    bio: 'Senior Surgical Technologist with 12 years of OT experience.',
    joinDate: '2020-11-05',
    lastActive: new Date().toISOString(),
    status: 'online'
  },
  {
    id: 5,
    name: 'Ali Ahmed',
    email: 'ali.ahmed@student.ibnesina.edu.pk',
    role: USER_ROLES.STUDENT,
    avatar: '👨‍🎓',
    department: 'Medical Lab Technology',
    phone: '+92 312 3456789',
    bio: 'Final year student specializing in clinical chemistry.',
    joinDate: '2022-09-15',
    lastActive: new Date().toISOString(),
    status: 'online'
  },
  {
    id: 6,
    name: 'Sara Khan',
    email: 'sara.khan@student.ibnesina.edu.pk',
    role: USER_ROLES.STUDENT,
    avatar: '👩‍🎓',
    department: 'Radiology & Imaging',
    phone: '+92 313 4567890',
    bio: '3rd year student interested in MRI technology.',
    joinDate: '2022-09-15',
    lastActive: new Date().toISOString(),
    status: 'away'
  },
  {
    id: 7,
    name: 'Bilal Ahmed',
    email: 'bilal.ahmed@student.ibnesina.edu.pk',
    role: USER_ROLES.STUDENT,
    avatar: '👨‍🎓',
    department: 'Operation Theater Tech',
    phone: '+92 314 5678901',
    bio: '2nd year student passionate about surgical procedures.',
    joinDate: '2023-09-10',
    lastActive: new Date().toISOString(),
    status: 'offline'
  },
  {
    id: 8,
    name: 'Ayesha Malik',
    email: 'ayesha.malik@student.ibnesina.edu.pk',
    role: USER_ROLES.STUDENT,
    avatar: '👩‍🎓',
    department: 'Pharmacy Technician',
    phone: '+92 315 6789012',
    bio: '3rd year student focusing on clinical pharmacy.',
    joinDate: '2022-09-15',
    lastActive: new Date().toISOString(),
    status: 'online'
  }
]

// ==================== MOCK PROJECTS ====================

export const projects: Project[] = [
  {
    id: 1,
    title: 'Blood Bank Management System',
    description: 'A comprehensive system for managing blood donations, inventory, and requests.',
    department: 'Medical Lab Technology',
    supervisor: 'Dr. Muhammad Ali',
    supervisorId: 2,
    students: ['Ali Ahmed', 'Sara Khan', 'Bilal Ahmed'],
    studentIds: [5, 6, 7],
    status: PROJECT_STATUS.ONGOING,
    progress: 65,
    priority: PROJECT_PRIORITY.HIGH,
    startDate: '2024-01-15',
    endDate: '2024-06-30',
    budget: '150,000',
    tasks: 24,
    completedTasks: 16,
    attachments: 8,
    createdAt: '2024-01-10',
    updatedAt: '2024-03-15'
  },
  {
    id: 2,
    title: 'Digital X-Ray Analysis Tool',
    description: 'AI-powered tool for analyzing X-ray images and detecting abnormalities.',
    department: 'Radiology & Imaging',
    supervisor: 'Dr. Fatima Hassan',
    supervisorId: 3,
    students: ['Bilal Ahmed', 'Ayesha Malik'],
    studentIds: [7, 8],
    status: PROJECT_STATUS.COMPLETED,
    progress: 100,
    priority: PROJECT_PRIORITY.HIGH,
    startDate: '2023-09-01',
    endDate: '2024-02-28',
    budget: '200,000',
    tasks: 32,
    completedTasks: 32,
    attachments: 15,
    createdAt: '2023-08-15',
    updatedAt: '2024-02-28'
  },
  {
    id: 3,
    title: 'Operation Theater Scheduling System',
    description: 'Efficient scheduling system for operation theaters and surgical procedures.',
    department: 'Operation Theater Tech',
    supervisor: 'Prof. Kamran Shahzad',
    supervisorId: 4,
    students: ['Usman Ali', 'Zainab Abbas'],
    studentIds: [],
    status: PROJECT_STATUS.PENDING,
    progress: 0,
    priority: PROJECT_PRIORITY.MEDIUM,
    startDate: '2024-03-01',
    endDate: '2024-08-31',
    budget: '120,000',
    tasks: 18,
    completedTasks: 0,
    attachments: 3,
    createdAt: '2024-02-20',
    updatedAt: '2024-02-20'
  },
  {
    id: 4,
    title: 'Patient Record Management',
    description: 'Digital system for managing patient records and medical history.',
    department: 'Community Health',
    supervisor: 'Dr. Sana Malik',
    supervisorId: 9,
    students: ['Hamza Ali', 'Fatima Akhtar'],
    studentIds: [],
    status: PROJECT_STATUS.ONGOING,
    progress: 40,
    priority: PROJECT_PRIORITY.MEDIUM,
    startDate: '2024-02-01',
    endDate: '2024-07-31',
    budget: '180,000',
    tasks: 20,
    completedTasks: 8,
    attachments: 5,
    createdAt: '2024-01-25',
    updatedAt: '2024-03-10'
  },
  {
    id: 5,
    title: 'Pharmacy Inventory System',
    description: 'Automated inventory management for pharmacy stocks and expiries.',
    department: 'Pharmacy Technician',
    supervisor: 'Dr. Ahmad Raza',
    supervisorId: 10,
    students: ['Omar Farooq', 'Hafsa Bibi'],
    studentIds: [],
    status: PROJECT_STATUS.COMPLETED,
    progress: 100,
    priority: PROJECT_PRIORITY.LOW,
    startDate: '2023-10-01',
    endDate: '2024-03-31',
    budget: '160,000',
    tasks: 22,
    completedTasks: 22,
    attachments: 10,
    createdAt: '2023-09-15',
    updatedAt: '2024-03-31'
  }
]

// ==================== MOCK TASKS ====================

export const tasks: Task[] = [
  {
    id: 1,
    projectId: 1,
    projectName: 'Blood Bank Management System',
    title: 'Design Database Schema',
    description: 'Create ERD and database schema for blood bank system including donors, blood units, requests, and inventory tables.',
    assignedTo: ['Ali Ahmed', 'Sara Khan'],
    assignedToIds: [5, 6],
    assignedBy: 'Dr. Muhammad Ali',
    assignedById: 2,
    priority: TASK_PRIORITY.HIGH,
    status: TASK_STATUS.COMPLETED,
    startDate: '2024-01-15',
    dueDate: '2024-01-30',
    completedDate: '2024-01-28',
    estimatedHours: 20,
    hoursSpent: 24,
    comments: 2,
    attachments: 1,
    tags: ['database', 'design', 'backend'],
    createdAt: '2024-01-10',
    updatedAt: '2024-01-28'
  },
  {
    id: 2,
    projectId: 1,
    projectName: 'Blood Bank Management System',
    title: 'Develop API Endpoints',
    description: 'Create RESTful APIs for blood bank management including CRUD operations for donors, blood units, and requests.',
    assignedTo: ['Ali Ahmed'],
    assignedToIds: [5],
    assignedBy: 'Dr. Muhammad Ali',
    assignedById: 2,
    priority: TASK_PRIORITY.HIGH,
    status: TASK_STATUS.ONGOING,
    startDate: '2024-02-01',
    dueDate: '2024-02-28',
    estimatedHours: 40,
    hoursSpent: 32,
    comments: 1,
    attachments: 0,
    tags: ['api', 'backend', 'rest'],
    createdAt: '2024-01-28',
    updatedAt: '2024-02-15'
  },
  {
    id: 3,
    projectId: 1,
    projectName: 'Blood Bank Management System',
    title: 'Create Frontend Components',
    description: 'Build React components for user interface including dashboard, forms, and data tables.',
    assignedTo: ['Sara Khan'],
    assignedToIds: [6],
    assignedBy: 'Dr. Muhammad Ali',
    assignedById: 2,
    priority: TASK_PRIORITY.MEDIUM,
    status: TASK_STATUS.PENDING,
    startDate: '2024-03-01',
    dueDate: '2024-03-15',
    estimatedHours: 30,
    hoursSpent: 0,
    comments: 0,
    attachments: 0,
    tags: ['frontend', 'react', 'ui'],
    createdAt: '2024-02-20',
    updatedAt: '2024-02-20'
  },
  {
    id: 4,
    projectId: 2,
    projectName: 'Digital X-Ray Analysis Tool',
    title: 'Train AI Model',
    description: 'Train machine learning model for X-ray analysis using pre-processed image dataset.',
    assignedTo: ['Bilal Ahmed'],
    assignedToIds: [7],
    assignedBy: 'Dr. Fatima Hassan',
    assignedById: 3,
    priority: TASK_PRIORITY.HIGH,
    status: TASK_STATUS.COMPLETED,
    startDate: '2023-09-15',
    dueDate: '2023-12-15',
    completedDate: '2023-12-10',
    estimatedHours: 120,
    hoursSpent: 130,
    comments: 1,
    attachments: 0,
    tags: ['ai', 'ml', 'python'],
    createdAt: '2023-09-01',
    updatedAt: '2023-12-10'
  },
  {
    id: 5,
    projectId: 2,
    projectName: 'Digital X-Ray Analysis Tool',
    title: 'Test Model Accuracy',
    description: 'Test model accuracy with sample images and validate results.',
    assignedTo: ['Ayesha Malik'],
    assignedToIds: [8],
    assignedBy: 'Dr. Fatima Hassan',
    assignedById: 3,
    priority: TASK_PRIORITY.MEDIUM,
    status: TASK_STATUS.COMPLETED,
    startDate: '2023-12-16',
    dueDate: '2024-01-30',
    completedDate: '2024-01-25',
    estimatedHours: 60,
    hoursSpent: 55,
    comments: 0,
    attachments: 2,
    tags: ['testing', 'validation'],
    createdAt: '2023-12-10',
    updatedAt: '2024-01-25'
  }
]

// ==================== MOCK NOTIFICATIONS ====================

export const notifications: Notification[] = [
  {
    id: 1,
    userId: 1,
    type: 'task',
    title: 'Task Assigned',
    message: 'You have been assigned a new task: Design Database Schema',
    read: false,
    createdAt: new Date(Date.now() - 5 * 60000).toISOString()
  },
  {
    id: 2,
    userId: 1,
    type: 'comment',
    title: 'New Comment',
    message: 'Ali Ahmed commented on your task',
    read: false,
    createdAt: new Date(Date.now() - 30 * 60000).toISOString()
  },
  {
    id: 3,
    userId: 1,
    type: 'project',
    title: 'Project Update',
    message: 'Blood Bank project progress updated to 65%',
    read: true,
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString()
  },
  {
    id: 4,
    userId: 1,
    type: 'deadline',
    title: 'Upcoming Deadline',
    message: 'Task "Develop API Endpoints" is due in 3 days',
    read: false,
    createdAt: new Date(Date.now() - 5 * 3600000).toISOString()
  },
  {
    id: 5,
    userId: 1,
    type: 'system',
    title: 'Welcome!',
    message: 'Welcome to Ibne Sina Paramedical College Dashboard',
    read: true,
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString()
  }
]

// ==================== MOCK ACTIVITIES ====================

export const activities: Activity[] = [
  {
    id: 1,
    userId: 5,
    userName: 'Ali Ahmed',
    userAvatar: '👨‍🎓',
    action: 'completed task',
    target: 'Design Database Schema',
    targetId: 1,
    details: 'Task completed ahead of schedule',
    createdAt: new Date(Date.now() - 10 * 60000).toISOString()
  },
  {
    id: 2,
    userId: 6,
    userName: 'Sara Khan',
    userAvatar: '👩‍🎓',
    action: 'commented on',
    target: 'API Development',
    targetId: 2,
    details: 'Asked for clarification on endpoints',
    createdAt: new Date(Date.now() - 25 * 60000).toISOString()
  },
  {
    id: 3,
    userId: 2,
    userName: 'Dr. Muhammad Ali',
    userAvatar: '👨‍🔬',
    action: 'assigned task to',
    target: 'Bilal Ahmed',
    targetId: 7,
    details: 'Assigned testing phase',
    createdAt: new Date(Date.now() - 45 * 60000).toISOString()
  },
  {
    id: 4,
    userId: 1,
    userName: 'System',
    action: 'updated project',
    target: 'Blood Bank Management System',
    targetId: 1,
    details: 'Progress updated to 65%',
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString()
  },
  {
    id: 5,
    userId: 8,
    userName: 'Ayesha Malik',
    userAvatar: '👩‍🎓',
    action: 'uploaded file',
    target: 'X-Ray Analysis Results',
    targetId: 2,
    details: 'Added training data set',
    createdAt: new Date(Date.now() - 5 * 3600000).toISOString()
  }
]

// ==================== MOCK COURSES ====================

export const courses: Course[] = [
  {
    id: 1,
    name: 'Medical Lab Technology',
    code: 'MLT-101',
    duration: '2 Years',
    department: 'Medical Lab Technology',
    fee: '45,000/semester',
    seats: 50,
    enrolled: 42,
    icon: '🔬'
  },
  {
    id: 2,
    name: 'Radiology & Imaging',
    code: 'RAD-101',
    duration: '2 Years',
    department: 'Radiology & Imaging',
    fee: '50,000/semester',
    seats: 40,
    enrolled: 35,
    icon: '📡'
  },
  {
    id: 3,
    name: 'Operation Theater Tech',
    code: 'OTT-101',
    duration: '2 Years',
    department: 'Operation Theater Tech',
    fee: '48,000/semester',
    seats: 35,
    enrolled: 28,
    icon: '🏥'
  },
  {
    id: 4,
    name: 'Pharmacy Technician',
    code: 'PHR-101',
    duration: '2 Years',
    department: 'Pharmacy Technician',
    fee: '42,000/semester',
    seats: 45,
    enrolled: 38,
    icon: '💊'
  },
  {
    id: 5,
    name: 'Community Health',
    code: 'CH-101',
    duration: '2 Years',
    department: 'Community Health',
    fee: '40,000/semester',
    seats: 40,
    enrolled: 25,
    icon: '🌍'
  }
]

// ==================== MOCK DEPARTMENTS ====================

export const departments: Department[] = [
  {
    id: 1,
    name: 'Medical Lab Technology',
    head: 'Dr. Muhammad Ali',
    headId: 2,
    students: 120,
    faculty: 8,
    projects: 3,
    icon: '🔬'
  },
  {
    id: 2,
    name: 'Radiology & Imaging',
    head: 'Dr. Fatima Hassan',
    headId: 3,
    students: 85,
    faculty: 6,
    projects: 2,
    icon: '📡'
  },
  {
    id: 3,
    name: 'Operation Theater Tech',
    head: 'Prof. Kamran Shahzad',
    headId: 4,
    students: 60,
    faculty: 5,
    projects: 2,
    icon: '🏥'
  },
  {
    id: 4,
    name: 'Pharmacy Technician',
    head: 'Dr. Ahmad Raza',
    headId: 9,
    students: 95,
    faculty: 7,
    projects: 2,
    icon: '💊'
  },
  {
    id: 5,
    name: 'Community Health',
    head: 'Dr. Sana Malik',
    headId: 10,
    students: 45,
    faculty: 4,
    projects: 1,
    icon: '🌍'
  }
]

// ==================== HELPER FUNCTIONS ====================

// Get user by ID
export const getUserById = (id: number): User | undefined => {
  return users.find(u => u.id === id)
}

// Get users by role
export const getUsersByRole = (role: string): User[] => {
  return users.filter(u => u.role === role)
}

// Get project by ID
export const getProjectById = (id: number): Project | undefined => {
  return projects.find(p => p.id === id)
}

// Get projects by status
export const getProjectsByStatus = (status: string): Project[] => {
  return projects.filter(p => p.status === status)
}

// Get projects by department
export const getProjectsByDepartment = (department: string): Project[] => {
  return projects.filter(p => p.department === department)
}

// Get task by ID
export const getTaskById = (id: number): Task | undefined => {
  return tasks.find(t => t.id === id)
}

// Get tasks by project
export const getTasksByProject = (projectId: number): Task[] => {
  return tasks.filter(t => t.projectId === projectId)
}

// Get tasks by user
export const getTasksByUser = (userId: number): Task[] => {
  return tasks.filter(t => t.assignedToIds.includes(userId))
}

// Get notifications for user
export const getUserNotifications = (userId: number): Notification[] => {
  return notifications.filter(n => n.userId === userId)
}

// Get unread count
export const getUnreadCount = (userId: number): number => {
  return notifications.filter(n => n.userId === userId && !n.read).length
}

// Get recent activities
export const getRecentActivities = (limit: number = 5): Activity[] => {
  return activities
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit)
}

// Get course by ID
export const getCourseById = (id: number): Course | undefined => {
  return courses.find(c => c.id === id)
}

// Get department by ID
export const getDepartmentById = (id: number): Department | undefined => {
  return departments.find(d => d.id === id)
}

// Get dashboard statistics
export const getDashboardStats = () => {
  const now = new Date()
  
  return {
    totalProjects: projects.length,
    ongoingProjects: projects.filter(p => p.status === PROJECT_STATUS.ONGOING).length,
    completedProjects: projects.filter(p => p.status === PROJECT_STATUS.COMPLETED).length,
    pendingProjects: projects.filter(p => p.status === PROJECT_STATUS.PENDING).length,
    
    totalTasks: tasks.length,
    completedTasks: tasks.filter(t => t.status === TASK_STATUS.COMPLETED).length,
    pendingTasks: tasks.filter(t => t.status === TASK_STATUS.PENDING).length,
    ongoingTasks: tasks.filter(t => t.status === TASK_STATUS.ONGOING).length,
    overdueTasks: tasks.filter(t => 
      t.status !== TASK_STATUS.COMPLETED && new Date(t.dueDate) < now
    ).length,
    
    totalStudents: users.filter(u => u.role === USER_ROLES.STUDENT).length,
    totalFaculty: users.filter(u => u.role === USER_ROLES.FACULTY || u.role === USER_ROLES.SUPERVISOR).length,
    totalAdmins: users.filter(u => u.role === USER_ROLES.ADMIN).length,
    
    upcomingDeadlines: tasks.filter(t => {
      const dueDate = new Date(t.dueDate)
      const diffDays = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
      return t.status !== TASK_STATUS.COMPLETED && diffDays <= 3 && diffDays >= 0
    }).length,
    
    averageProgress: Math.round(
      projects.reduce((sum, p) => sum + p.progress, 0) / projects.length
    )
  }
}