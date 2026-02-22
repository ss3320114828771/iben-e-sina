// Simple in-memory database utility

import {
  users,
  projects,
  tasks,
  notifications,
  activities,
  courses,
  departments
} from './data'

// ==================== SIMPLE DATABASE CLASS ====================

class LocalDB {
  // Collections
  private users = [...users]
  private projects = [...projects]
  private tasks = [...tasks]
  private notifications = [...notifications]
  private activities = [...activities]
  private courses = [...courses]
  private departments = [...departments]

  // ==================== USERS ====================

  getUsers() {
    return this.users
  }

  getUser(id: number) {
    return this.users.find(u => u.id === id)
  }

  getStudents() {
    return this.users.filter(u => u.role === 'student')
  }

  getFaculty() {
    return this.users.filter(u => u.role === 'faculty' || u.role === 'supervisor')
  }

  addUser(user: any) {
    const newUser = { id: this.users.length + 1, ...user }
    this.users.push(newUser)
    return newUser
  }

  updateUser(id: number, updates: any) {
    const index = this.users.findIndex(u => u.id === id)
    if (index === -1) return null
    this.users[index] = { ...this.users[index], ...updates }
    return this.users[index]
  }

  deleteUser(id: number) {
    const index = this.users.findIndex(u => u.id === id)
    if (index === -1) return false
    this.users.splice(index, 1)
    return true
  }

  // ==================== PROJECTS ====================

  getProjects() {
    return this.projects
  }

  getProject(id: number) {
    return this.projects.find(p => p.id === id)
  }

  getProjectsByStatus(status: string) {
    return this.projects.filter(p => p.status === status)
  }

  getOngoingProjects() {
    return this.projects.filter(p => p.status === 'ongoing')
  }

  getCompletedProjects() {
    return this.projects.filter(p => p.status === 'completed')
  }

  addProject(project: any) {
    const newProject = { id: this.projects.length + 1, ...project }
    this.projects.push(newProject)
    return newProject
  }

  updateProject(id: number, updates: any) {
    const index = this.projects.findIndex(p => p.id === id)
    if (index === -1) return null
    this.projects[index] = { ...this.projects[index], ...updates }
    return this.projects[index]
  }

  deleteProject(id: number) {
    const index = this.projects.findIndex(p => p.id === id)
    if (index === -1) return false
    this.projects.splice(index, 1)
    return true
  }

  // ==================== TASKS ====================

  getTasks() {
    return this.tasks
  }

  getTask(id: number) {
    return this.tasks.find(t => t.id === id)
  }

  getTasksByProject(projectId: number) {
    return this.tasks.filter(t => t.projectId === projectId)
  }

  getTasksByUser(userName: string) {
    return this.tasks.filter(t => t.assignedTo.includes(userName))
  }

  getTasksByStatus(status: string) {
    return this.tasks.filter(t => t.status === status)
  }

  getPendingTasks() {
    return this.tasks.filter(t => t.status === 'pending')
  }

  getCompletedTasks() {
    return this.tasks.filter(t => t.status === 'completed')
  }

  getOverdueTasks() {
    const now = new Date()
    return this.tasks.filter(t => 
      t.status !== 'completed' && new Date(t.dueDate) < now
    )
  }

  addTask(task: any) {
    const newTask = { id: this.tasks.length + 1, ...task }
    this.tasks.push(newTask)
    return newTask
  }

  updateTask(id: number, updates: any) {
    const index = this.tasks.findIndex(t => t.id === id)
    if (index === -1) return null
    this.tasks[index] = { ...this.tasks[index], ...updates }
    return this.tasks[index]
  }

  deleteTask(id: number) {
    const index = this.tasks.findIndex(t => t.id === id)
    if (index === -1) return false
    this.tasks.splice(index, 1)
    return true
  }

  completeTask(id: number) {
    return this.updateTask(id, { 
      status: 'completed'
    })
  }

  // ==================== NOTIFICATIONS ====================

  getNotifications() {
    return this.notifications
  }

  getUserNotifications(userId: number) {
    return this.notifications.filter(n => n.userId === userId)
  }

  getUnreadNotifications(userId: number) {
    return this.notifications.filter(n => n.userId === userId && !n.read)
  }

  getUnreadCount(userId: number) {
    return this.notifications.filter(n => n.userId === userId && !n.read).length
  }

  addNotification(notification: any) {
    const newNotification = { id: this.notifications.length + 1, ...notification }
    this.notifications.push(newNotification)
    return newNotification
  }

  markAsRead(id: number) {
    const index = this.notifications.findIndex(n => n.id === id)
    if (index === -1) return null
    this.notifications[index].read = true
    return this.notifications[index]
  }

  markAllAsRead(userId: number) {
    this.notifications.forEach(n => {
      if (n.userId === userId) n.read = true
    })
  }

  deleteNotification(id: number) {
    const index = this.notifications.findIndex(n => n.id === id)
    if (index === -1) return false
    this.notifications.splice(index, 1)
    return true
  }

  // ==================== ACTIVITIES ====================

  getActivities() {
    return this.activities
  }

  getRecentActivities(limit = 10) {
    return [...this.activities]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit)
  }

  addActivity(activity: any) {
    const newActivity = { id: this.activities.length + 1, ...activity }
    this.activities.push(newActivity)
    return newActivity
  }

  // ==================== COURSES ====================

  getCourses() {
    return this.courses
  }

  getCourse(id: number) {
    return this.courses.find(c => c.id === id)
  }

  // ==================== DEPARTMENTS ====================

  getDepartments() {
    return this.departments
  }

  getDepartment(id: number) {
    return this.departments.find(d => d.id === id)
  }

  // ==================== STATISTICS ====================

  getStats() {
    const now = new Date()
    
    return {
      totalProjects: this.projects.length,
      ongoingProjects: this.projects.filter(p => p.status === 'ongoing').length,
      completedProjects: this.projects.filter(p => p.status === 'completed').length,
      totalTasks: this.tasks.length,
      completedTasks: this.tasks.filter(t => t.status === 'completed').length,
      pendingTasks: this.tasks.filter(t => t.status === 'pending').length,
      overdueTasks: this.tasks.filter(t => 
        t.status !== 'completed' && new Date(t.dueDate) < now
      ).length,
      totalStudents: this.users.filter(u => u.role === 'student').length,
      totalFaculty: this.users.filter(u => u.role === 'faculty' || u.role === 'supervisor').length
    }
  }

  getProjectStats() {
    const total = this.projects.length
    const completed = this.projects.filter(p => p.status === 'completed').length
    
    return {
      total,
      ongoing: this.projects.filter(p => p.status === 'ongoing').length,
      completed,
      pending: this.projects.filter(p => p.status === 'pending').length,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
    }
  }

  getTaskStats() {
    const total = this.tasks.length
    const completed = this.tasks.filter(t => t.status === 'completed').length
    
    return {
      total,
      completed,
      pending: this.tasks.filter(t => t.status === 'pending').length,
      ongoing: this.tasks.filter(t => t.status === 'ongoing').length,
      overdue: this.tasks.filter(t => 
        t.status !== 'completed' && new Date(t.dueDate) < new Date()
      ).length,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
    }
  }

  // ==================== SEARCH ====================

  searchProjects(query: string) {
    const q = query.toLowerCase()
    return this.projects.filter(p => 
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    )
  }

  searchTasks(query: string) {
    const q = query.toLowerCase()
    return this.tasks.filter(t => 
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q)
    )
  }

  searchUsers(query: string) {
    const q = query.toLowerCase()
    return this.users.filter(u => 
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
    )
  }

  // ==================== RESET ====================

  reset() {
    this.users = [...users]
    this.projects = [...projects]
    this.tasks = [...tasks]
    this.notifications = [...notifications]
    this.activities = [...activities]
    this.courses = [...courses]
    this.departments = [...departments]
  }

  clear() {
    this.users = []
    this.projects = []
    this.tasks = []
    this.notifications = []
    this.activities = []
    this.courses = []
    this.departments = []
  }
}

// ==================== EXPORT ====================

export const db = new LocalDB()
export default LocalDB