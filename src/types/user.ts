// ==================== USER TYPES ====================

// User role options
export type UserRole = 'admin' | 'supervisor' | 'faculty' | 'student'

// User status options
export type UserStatus = 'online' | 'away' | 'offline'

// Main User interface
export interface User {
  id: number
  name: string
  email: string
  role: UserRole
  avatar?: string
  department?: string
  phone?: string
  bio?: string
  joinDate?: string
  lastActive?: string
  status?: UserStatus
}

// User creation data
export interface CreateUserData {
  name: string
  email: string
  password: string
  role: UserRole
  department?: string
  phone?: string
  bio?: string
}

// User update data
export interface UpdateUserData {
  name?: string
  email?: string
  role?: UserRole
  department?: string
  phone?: string
  bio?: string
  avatar?: string
}

// User login credentials
export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

// User registration data
export interface RegisterData {
  name: string
  email: string
  password: string
  confirmPassword: string
  role?: string
  department?: string
  phone?: string
}

// User session
export interface UserSession {
  user: User
  token: string
  expiresAt: number
}

// User filter options
export interface UserFilter {
  role?: UserRole
  department?: string
  status?: UserStatus
  search?: string
  page?: number
  limit?: number
}

// User statistics
export interface UserStats {
  total: number
  admins: number
  supervisors: number
  faculty: number
  students: number
  online: number
  away: number
  offline: number
  newThisMonth: number
  activeToday: number
}

// User summary (for lists/cards)
export interface UserSummary {
  id: number
  name: string
  email: string
  role: UserRole
  avatar?: string
  department?: string
  status?: UserStatus
}

// User activity
export interface UserActivity {
  id: number
  userId: number
  action: string
  target: string
  details?: string
  ip?: string
  createdAt: string
}

// User notification preferences
export interface UserPreferences {
  userId: number
  emailNotifications: boolean
  pushNotifications: boolean
  taskAssignments: boolean
  taskComments: boolean
  projectUpdates: boolean
  deadlineReminders: boolean
  marketingEmails: boolean
}

// User security settings
export interface UserSecurity {
  userId: number
  twoFactorEnabled: boolean
  loginAlerts: boolean
  lastPasswordChange?: string
  lastLogin?: string
  lastLoginIp?: string
  loginHistory?: UserLoginHistory[]
}

// User login history
export interface UserLoginHistory {
  id: number
  userId: number
  ip: string
  userAgent: string
  location?: string
  success: boolean
  createdAt: string
}

// Password change request
export interface PasswordChangeRequest {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

// Password reset request
export interface PasswordResetRequest {
  email: string
}

// Password reset confirmation
export interface PasswordResetConfirm {
  token: string
  newPassword: string
  confirmPassword: string
}

// ==================== HELPER FUNCTIONS ====================

// Get role color
export function getUserRoleColor(role: UserRole): string {
  const colors: Record<UserRole, string> = {
    admin: 'red',
    supervisor: 'purple',
    faculty: 'blue',
    student: 'green'
  }
  return colors[role]
}

// Get status color
export function getUserStatusColor(status: UserStatus): string {
  const colors: Record<UserStatus, string> = {
    online: 'green',
    away: 'yellow',
    offline: 'gray'
  }
  return colors[status]
}

// Get role icon
export function getUserRoleIcon(role: UserRole): string {
  const icons: Record<UserRole, string> = {
    admin: '👑',
    supervisor: '⭐',
    faculty: '👨‍🏫',
    student: '👨‍🎓'
  }
  return icons[role]
}

// Get status icon
export function getUserStatusIcon(status: UserStatus): string {
  const icons: Record<UserStatus, string> = {
    online: '🟢',
    away: '🟡',
    offline: '⚪'
  }
  return icons[status]
}

// Get role display name
export function getRoleDisplayName(role: UserRole): string {
  const names: Record<UserRole, string> = {
    admin: 'Administrator',
    supervisor: 'Supervisor',
    faculty: 'Faculty Member',
    student: 'Student'
  }
  return names[role]
}

// Format user name (first name only)
export function getFirstName(fullName: string): string {
  return fullName.split(' ')[0]
}

// Get user initials
export function getUserInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

// Format join date
export function formatJoinDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Calculate membership duration
export function getMembershipDuration(joinDate: string): string {
  const join = new Date(joinDate)
  const now = new Date()
  const diffYears = now.getFullYear() - join.getFullYear()
  const diffMonths = now.getMonth() - join.getMonth()
  
  if (diffYears > 0) {
    return `${diffYears} year${diffYears > 1 ? 's' : ''}`
  }
  if (diffMonths > 0) {
    return `${diffMonths} month${diffMonths > 1 ? 's' : ''}`
  }
  return 'Less than a month'
}

// Check if user is online
export function isUserOnline(user: User): boolean {
  return user.status === 'online'
}

// Check if user is away
export function isUserAway(user: User): boolean {
  return user.status === 'away'
}

// Get last active time
export function getLastActiveTime(lastActive: string): string {
  const now = new Date()
  const last = new Date(lastActive)
  const diffMs = now.getTime() - last.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins} min ago`
  if (diffHours < 24) return `${diffHours} hour ago`
  if (diffDays < 7) return `${diffDays} day ago`
  return formatJoinDate(lastActive)
}

// ==================== VALIDATION FUNCTIONS ====================

// Validate email
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate password strength
export function validatePassword(password: string): { valid: boolean; message: string } {
  if (password.length < 8) {
    return { valid: false, message: 'Password must be at least 8 characters' }
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, message: 'Password must contain an uppercase letter' }
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, message: 'Password must contain a lowercase letter' }
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, message: 'Password must contain a number' }
  }
  return { valid: true, message: 'Password is strong' }
}

// Validate phone number
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/
  return phoneRegex.test(phone)
}

// Validate user data
export function validateUser(data: Partial<User>): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data.name) errors.push('Name is required')
  if (!data.email) errors.push('Email is required')
  if (data.email && !isValidEmail(data.email)) {
    errors.push('Invalid email format')
  }
  if (!data.role) errors.push('Role is required')

  return {
    valid: errors.length === 0,
    errors
  }
}

// Validate login credentials
export function validateLogin(data: LoginCredentials): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data.email) errors.push('Email is required')
  if (data.email && !isValidEmail(data.email)) {
    errors.push('Invalid email format')
  }
  if (!data.password) errors.push('Password is required')

  return {
    valid: errors.length === 0,
    errors
  }
}

// Validate registration data
export function validateRegister(data: RegisterData): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data.name) errors.push('Name is required')
  if (!data.email) errors.push('Email is required')
  if (data.email && !isValidEmail(data.email)) {
    errors.push('Invalid email format')
  }
  if (!data.password) errors.push('Password is required')
  if (data.password) {
    const passwordCheck = validatePassword(data.password)
    if (!passwordCheck.valid) {
      errors.push(passwordCheck.message)
    }
  }
  if (data.password !== data.confirmPassword) {
    errors.push('Passwords do not match')
  }

  return {
    valid: errors.length === 0,
    errors
  }
}

// Validate password change
export function validatePasswordChange(data: PasswordChangeRequest): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data.currentPassword) errors.push('Current password is required')
  if (!data.newPassword) errors.push('New password is required')
  if (data.newPassword) {
    const passwordCheck = validatePassword(data.newPassword)
    if (!passwordCheck.valid) {
      errors.push(passwordCheck.message)
    }
  }
  if (data.newPassword !== data.confirmPassword) {
    errors.push('Passwords do not match')
  }

  return {
    valid: errors.length === 0,
    errors
  }
}

// ==================== MOCK DATA GENERATOR ====================

// Generate mock user (for testing)
export function generateMockUser(id: number): User {
  const roles: UserRole[] = ['admin', 'supervisor', 'faculty', 'student']
  const statuses: UserStatus[] = ['online', 'away', 'offline']
  const firstNames = ['Ali', 'Sara', 'Bilal', 'Ayesha', 'Usman', 'Fatima']
  const lastNames = ['Ahmed', 'Khan', 'Malik', 'Ali', 'Hassan', 'Abbas']
  
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
  const role = roles[Math.floor(Math.random() * roles.length)]
  
  return {
    id,
    name: `${firstName} ${lastName}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
    role,
    avatar: role === 'admin' ? '👨‍💼' : 
            role === 'supervisor' ? '👨‍🔬' :
            role === 'faculty' ? '👨‍🏫' : '👨‍🎓',
    department: ['MLT', 'Radiology', 'Pharmacy', 'OT Tech'][Math.floor(Math.random() * 4)],
    phone: `+92 3${Math.floor(Math.random() * 9)} ${Math.floor(Math.random() * 10000000)}`,
    bio: `Experienced professional with background in healthcare education.`,
    joinDate: new Date(Date.now() - Math.random() * 3 * 365 * 24 * 60 * 60 * 1000).toISOString(),
    lastActive: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
    status: statuses[Math.floor(Math.random() * statuses.length)]
  }
}

// Generate mock users list
export function generateMockUsers(count: number = 10): User[] {
  const users: User[] = []
  for (let i = 1; i <= count; i++) {
    users.push(generateMockUser(i))
  }
  return users
}

// ==================== STATISTICS FUNCTIONS ====================

// Calculate user statistics
export function calculateUserStats(users: User[]): UserStats {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1)
  
  return {
    total: users.length,
    admins: users.filter(u => u.role === 'admin').length,
    supervisors: users.filter(u => u.role === 'supervisor').length,
    faculty: users.filter(u => u.role === 'faculty').length,
    students: users.filter(u => u.role === 'student').length,
    online: users.filter(u => u.status === 'online').length,
    away: users.filter(u => u.status === 'away').length,
    offline: users.filter(u => u.status === 'offline').length,
    newThisMonth: users.filter(u => 
      u.joinDate && new Date(u.joinDate) >= thisMonth
    ).length,
    activeToday: users.filter(u => 
      u.lastActive && new Date(u.lastActive) >= today
    ).length
  }
}

// Get active users (online + away)
export function getActiveUsers(users: User[]): User[] {
  return users.filter(u => u.status === 'online' || u.status === 'away')
}

// Get users by role
export function getUsersByRole(users: User[], role: UserRole): User[] {
  return users.filter(u => u.role === role)
}

// Get users by department
export function getUsersByDepartment(users: User[], department: string): User[] {
  return users.filter(u => u.department === department)
}

// ==================== SORTING FUNCTIONS ====================

// Sort users by name
export function sortUsersByName(users: User[], ascending: boolean = true): User[] {
  return [...users].sort((a, b) => {
    const nameA = a.name.toLowerCase()
    const nameB = b.name.toLowerCase()
    return ascending ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA)
  })
}

// Sort users by join date
export function sortUsersByJoinDate(users: User[], newest: boolean = true): User[] {
  return [...users].sort((a, b) => {
    const dateA = a.joinDate ? new Date(a.joinDate).getTime() : 0
    const dateB = b.joinDate ? new Date(b.joinDate).getTime() : 0
    return newest ? dateB - dateA : dateA - dateB
  })
}

// Sort users by last active
export function sortUsersByLastActive(users: User[]): User[] {
  return [...users].sort((a, b) => {
    const dateA = a.lastActive ? new Date(a.lastActive).getTime() : 0
    const dateB = b.lastActive ? new Date(b.lastActive).getTime() : 0
    return dateB - dateA
  })
}

// ==================== FILTERING FUNCTIONS ====================

// Search users
export function searchUsers(users: User[], query: string): User[] {
  if (!query) return users
  
  const lowerQuery = query.toLowerCase()
  return users.filter(user => 
    user.name.toLowerCase().includes(lowerQuery) ||
    user.email.toLowerCase().includes(lowerQuery) ||
    user.department?.toLowerCase().includes(lowerQuery)
  )
}

// Filter users by role
export function filterUsersByRole(users: User[], roles: UserRole[]): User[] {
  if (!roles.length) return users
  return users.filter(user => roles.includes(user.role))
}

// Filter users by status
export function filterUsersByStatus(users: User[], statuses: UserStatus[]): User[] {
  if (!statuses.length) return users
  return users.filter(user => user.status && statuses.includes(user.status))
}

// Filter users by department
export function filterUsersByDepartment(users: User[], departments: string[]): User[] {
  if (!departments.length) return users
  return users.filter(user => user.department && departments.includes(user.department))
}