'use client'

// Types
export interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'supervisor' | 'faculty' | 'student'
  avatar?: string
  department?: string
  phone?: string
  createdAt?: string
  lastLogin?: string
}

export interface AuthSession {
  user: User
  token: string
  expiresAt: number
}

export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterData {
  name: string
  email: string
  password: string
  confirmPassword: string
  role?: string
  department?: string
  phone?: string
}

export interface AuthResponse {
  success: boolean
  user?: User
  token?: string
  error?: string
  message?: string
}

// Constants
const TOKEN_KEY = 'auth_token'
const USER_KEY = 'auth_user'
const SESSION_KEY = 'auth_session'
const REMEMBER_ME_KEY = 'auth_remember'
const TOKEN_EXPIRY = 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds

// Mock users database (in production, this would be in your backend)
const MOCK_USERS: User[] = [
  {
    id: 1,
    name: 'Hafiz Syed Sajid Hussain',
    email: 'admin@ibnesina.edu.pk',
    role: 'admin',
    department: 'Administration',
    phone: '+92 308 4591993',
    avatar: '👨‍🏫',
    createdAt: '2020-01-15T00:00:00Z',
    lastLogin: new Date().toISOString()
  },
  {
    id: 2,
    name: 'Dr. Muhammad Ali',
    email: 'faculty@ibnesina.edu.pk',
    role: 'faculty',
    department: 'Medical Lab Technology',
    phone: '+92 300 1234567',
    avatar: '👨‍🔬',
    createdAt: '2021-03-10T00:00:00Z',
    lastLogin: new Date().toISOString()
  },
  {
    id: 3,
    name: 'Supervisor User',
    email: 'supervisor@ibnesina.edu.pk',
    role: 'supervisor',
    department: 'Radiology',
    phone: '+92 321 7654321',
    avatar: '👨‍⚕️',
    createdAt: '2022-01-20T00:00:00Z',
    lastLogin: new Date().toISOString()
  },
  {
    id: 4,
    name: 'Student User',
    email: 'student@ibnesina.edu.pk',
    role: 'student',
    department: 'MLT',
    phone: '+92 312 9876543',
    avatar: '👨‍🎓',
    createdAt: '2023-09-01T00:00:00Z',
    lastLogin: new Date().toISOString()
  }
]

// Helper: Generate a random token
const generateToken = (userId: number): string => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const payload = btoa(JSON.stringify({ 
    userId, 
    exp: Date.now() + TOKEN_EXPIRY,
    iat: Date.now()
  }))
  const signature = btoa(`${userId}-${Date.now()}-${Math.random()}`)
  return `${header}.${payload}.${signature}`
}

// Helper: Validate email format
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Helper: Validate password strength
const isStrongPassword = (password: string): { valid: boolean; message: string } => {
  if (password.length < 8) {
    return { valid: false, message: 'Password must be at least 8 characters long' }
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one uppercase letter' }
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one lowercase letter' }
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one number' }
  }
  if (!/[!@#$%^&*]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one special character (!@#$%^&*)' }
  }
  return { valid: true, message: 'Password is strong' }
}

// Login function
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  try {
    // Validate input
    if (!credentials.email || !credentials.password) {
      return { 
        success: false, 
        error: 'Email and password are required' 
      }
    }

    if (!isValidEmail(credentials.email)) {
      return { 
        success: false, 
        error: 'Invalid email format' 
      }
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800))

    // Find user by email (case-insensitive)
    const user = MOCK_USERS.find(u => 
      u.email.toLowerCase() === credentials.email.toLowerCase()
    )

    // Mock password validation (in production, use bcrypt)
    // For demo: password = "password123" for all users
    if (!user || credentials.password !== 'password123') {
      return { 
        success: false, 
        error: 'Invalid email or password' 
      }
    }

    // Update last login
    user.lastLogin = new Date().toISOString()

    // Generate token
    const token = generateToken(user.id)

    // Create session
    const session: AuthSession = {
      user,
      token,
      expiresAt: Date.now() + TOKEN_EXPIRY
    }

    // Store in localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, token)
      localStorage.setItem(USER_KEY, JSON.stringify(user))
      localStorage.setItem(SESSION_KEY, JSON.stringify(session))
      if (credentials.remember) {
        localStorage.setItem(REMEMBER_ME_KEY, 'true')
      }
    }

    return {
      success: true,
      user,
      token,
      message: 'Login successful'
    }

  } catch (error) {
    console.error('Login error:', error)
    return { 
      success: false, 
      error: 'An error occurred during login' 
    }
  }
}

// Register function
export const register = async (data: RegisterData): Promise<AuthResponse> => {
  try {
    // Validate input
    if (!data.name || !data.email || !data.password || !data.confirmPassword) {
      return { 
        success: false, 
        error: 'All fields are required' 
      }
    }

    if (!isValidEmail(data.email)) {
      return { 
        success: false, 
        error: 'Invalid email format' 
      }
    }

    const passwordCheck = isStrongPassword(data.password)
    if (!passwordCheck.valid) {
      return { 
        success: false, 
        error: passwordCheck.message 
      }
    }

    if (data.password !== data.confirmPassword) {
      return { 
        success: false, 
        error: 'Passwords do not match' 
      }
    }

    // Check if user already exists
    const existingUser = MOCK_USERS.find(u => 
      u.email.toLowerCase() === data.email.toLowerCase()
    )

    if (existingUser) {
      return { 
        success: false, 
        error: 'User with this email already exists' 
      }
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Create new user
    const newUser: User = {
      id: MOCK_USERS.length + 1,
      name: data.name,
      email: data.email,
      role: (data.role as any) || 'student',
      department: data.department,
      phone: data.phone,
      avatar: '👤',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }

    // In production, you would save to database
    // For demo, we'll just return success

    return {
      success: true,
      user: newUser,
      message: 'Registration successful! Please login.'
    }

  } catch (error) {
    console.error('Registration error:', error)
    return { 
      success: false, 
      error: 'An error occurred during registration' 
    }
  }
}

// Logout function
export const logout = async (): Promise<AuthResponse> => {
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 300))

    // Clear localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
      localStorage.removeItem(SESSION_KEY)
      localStorage.removeItem(REMEMBER_ME_KEY)
    }

    return {
      success: true,
      message: 'Logout successful'
    }

  } catch (error) {
    console.error('Logout error:', error)
    return { 
      success: false, 
      error: 'An error occurred during logout' 
    }
  }
}

// Get current session
export const getSession = (): AuthSession | null => {
  if (typeof window === 'undefined') return null

  try {
    const sessionStr = localStorage.getItem(SESSION_KEY)
    if (!sessionStr) return null

    const session: AuthSession = JSON.parse(sessionStr)

    // Check if session has expired
    if (session.expiresAt < Date.now()) {
      // Clear expired session
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
      localStorage.removeItem(SESSION_KEY)
      return null
    }

    return session

  } catch (error) {
    console.error('Get session error:', error)
    return null
  }
}

// Get current user
export const getCurrentUser = (): User | null => {
  const session = getSession()
  return session?.user || null
}

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return getSession() !== null
}

// Get auth token
export const getToken = (): string | null => {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(TOKEN_KEY)
}

// Update user profile
export const updateProfile = async (updates: Partial<User>): Promise<AuthResponse> => {
  try {
    const user = getCurrentUser()
    if (!user) {
      return { 
        success: false, 
        error: 'Not authenticated' 
      }
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800))

    const updatedUser = { ...user, ...updates }

    // Update in localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(USER_KEY, JSON.stringify(updatedUser))

      // Update session
      const session = getSession()
      if (session) {
        session.user = updatedUser
        localStorage.setItem(SESSION_KEY, JSON.stringify(session))
      }
    }

    return {
      success: true,
      user: updatedUser,
      message: 'Profile updated successfully'
    }

  } catch (error) {
    console.error('Update profile error:', error)
    return { 
      success: false, 
      error: 'An error occurred while updating profile' 
    }
  }
}

// Change password
export const changePassword = async (
  currentPassword: string, 
  newPassword: string,
  confirmPassword: string
): Promise<AuthResponse> => {
  try {
    // Validate
    if (!currentPassword || !newPassword || !confirmPassword) {
      return { 
        success: false, 
        error: 'All fields are required' 
      }
    }

    if (newPassword !== confirmPassword) {
      return { 
        success: false, 
        error: 'New passwords do not match' 
      }
    }

    const passwordCheck = isStrongPassword(newPassword)
    if (!passwordCheck.valid) {
      return { 
        success: false, 
        error: passwordCheck.message 
      }
    }

    // Verify current password (mock)
    if (currentPassword !== 'password123') {
      return { 
        success: false, 
        error: 'Current password is incorrect' 
      }
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800))

    return {
      success: true,
      message: 'Password changed successfully'
    }

  } catch (error) {
    console.error('Change password error:', error)
    return { 
      success: false, 
      error: 'An error occurred while changing password' 
    }
  }
}

// Request password reset
export const requestPasswordReset = async (email: string): Promise<AuthResponse> => {
  try {
    if (!email) {
      return { 
        success: false, 
        error: 'Email is required' 
      }
    }

    if (!isValidEmail(email)) {
      return { 
        success: false, 
        error: 'Invalid email format' 
      }
    }

    // Check if user exists
    const user = MOCK_USERS.find(u => 
      u.email.toLowerCase() === email.toLowerCase()
    )

    if (!user) {
      return { 
        success: false, 
        error: 'No account found with this email' 
      }
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800))

    return {
      success: true,
      message: 'Password reset instructions have been sent to your email'
    }

  } catch (error) {
    console.error('Password reset request error:', error)
    return { 
      success: false, 
      error: 'An error occurred while requesting password reset' 
    }
  }
}

// Reset password (with token)
export const resetPassword = async (
  token: string,
  newPassword: string,
  confirmPassword: string
): Promise<AuthResponse> => {
  try {
    if (!token || !newPassword || !confirmPassword) {
      return { 
        success: false, 
        error: 'All fields are required' 
      }
    }

    if (newPassword !== confirmPassword) {
      return { 
        success: false, 
        error: 'Passwords do not match' 
      }
    }

    const passwordCheck = isStrongPassword(newPassword)
    if (!passwordCheck.valid) {
      return { 
        success: false, 
        error: passwordCheck.message 
      }
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800))

    return {
      success: true,
      message: 'Password has been reset successfully'
    }

  } catch (error) {
    console.error('Password reset error:', error)
    return { 
      success: false, 
      error: 'An error occurred while resetting password' 
    }
  }
}

// Check if user has role
export const hasRole = (user: User | null, roles: string | string[]): boolean => {
  if (!user) return false

  const roleList = Array.isArray(roles) ? roles : [roles]
  return roleList.includes(user.role)
}

// Check if user is admin
export const isAdmin = (user: User | null): boolean => {
  return user?.role === 'admin'
}

// Check if user is faculty
export const isFaculty = (user: User | null): boolean => {
  return user?.role === 'faculty' || user?.role === 'supervisor'
}

// Check if user is student
export const isStudent = (user: User | null): boolean => {
  return user?.role === 'student'
}

// Get user permissions
export const getUserPermissions = (user: User | null): string[] => {
  if (!user) return []

  const permissions: Record<string, string[]> = {
    admin: ['*'], // All permissions
    supervisor: ['view_all', 'edit_tasks', 'manage_team', 'create_projects'],
    faculty: ['view_assigned', 'edit_tasks', 'comment', 'upload_files'],
    student: ['view_assigned', 'comment', 'upload_files']
  }

  return permissions[user.role] || []
}

// Refresh token
export const refreshToken = async (): Promise<AuthResponse> => {
  try {
    const user = getCurrentUser()
    if (!user) {
      return { 
        success: false, 
        error: 'Not authenticated' 
      }
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500))

    const newToken = generateToken(user.id)

    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, newToken)

      const session = getSession()
      if (session) {
        session.token = newToken
        session.expiresAt = Date.now() + TOKEN_EXPIRY
        localStorage.setItem(SESSION_KEY, JSON.stringify(session))
      }
    }

    return {
      success: true,
      token: newToken,
      message: 'Token refreshed successfully'
    }

  } catch (error) {
    console.error('Token refresh error:', error)
    return { 
      success: false, 
      error: 'An error occurred while refreshing token' 
    }
  }
}