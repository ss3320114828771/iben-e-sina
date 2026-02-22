'use client'

import { useState, useEffect, useCallback } from 'react'

interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'supervisor' | 'student' | 'faculty'
  avatar?: string
  department?: string
  phone?: string
}

interface LoginCredentials {
  email: string
  password: string
}

interface RegisterData {
  name: string
  email: string
  password: string
  phone?: string
  role?: string
}

interface AuthState {
  user: User | null
  loading: boolean
  error: string | null
}

export default function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null
  })

  // Check authentication status on mount
  useEffect(() => {
    checkAuth()
  }, [])

  // Check if user is authenticated
  const checkAuth = useCallback(async () => {
    try {
      setAuthState(prev => ({ ...prev, loading: true, error: null }))
      
      // Get token from localStorage
      const token = localStorage.getItem('auth_token')
      const savedUser = localStorage.getItem('auth_user')
      
      if (!token || !savedUser) {
        setAuthState({
          user: null,
          loading: false,
          error: null
        })
        return
      }

      // Parse user data
      const userData = JSON.parse(savedUser) as User
      
      // In a real app, you would validate the token with your backend
      // For demo, we'll just use the saved data
      
      setAuthState({
        user: userData,
        loading: false,
        error: null
      })
      
    } catch (error) {
      console.error('Auth check error:', error)
      setAuthState({
        user: null,
        loading: false,
        error: 'Failed to authenticate'
      })
    }
  }, [])

  // Login function
  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      setAuthState(prev => ({ ...prev, loading: true, error: null }))
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock validation
      if (!credentials.email || !credentials.password) {
        throw new Error('Email and password are required')
      }
      
      // Mock user data based on email
      let mockUser: User
      
      if (credentials.email.includes('admin')) {
        mockUser = {
          id: 1,
          name: 'Admin User',
          email: credentials.email,
          role: 'admin',
          department: 'Administration',
          avatar: '👨‍💼'
        }
      } else if (credentials.email.includes('supervisor')) {
        mockUser = {
          id: 2,
          name: 'Supervisor User',
          email: credentials.email,
          role: 'supervisor',
          department: 'Medical Lab',
          avatar: '👨‍🔬'
        }
      } else if (credentials.email.includes('faculty')) {
        mockUser = {
          id: 3,
          name: 'Faculty Member',
          email: credentials.email,
          role: 'faculty',
          department: 'Radiology',
          avatar: '👨‍🏫'
        }
      } else {
        mockUser = {
          id: 4,
          name: 'Student User',
          email: credentials.email,
          role: 'student',
          department: 'MLT',
          avatar: '👨‍🎓'
        }
      }
      
      // Store in localStorage
      localStorage.setItem('auth_token', 'mock_jwt_token_' + Date.now())
      localStorage.setItem('auth_user', JSON.stringify(mockUser))
      
      setAuthState({
        user: mockUser,
        loading: false,
        error: null
      })
      
      return { success: true, user: mockUser }
      
    } catch (error: any) {
      const errorMessage = error.message || 'Login failed'
      setAuthState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage
      }))
      return { success: false, error: errorMessage }
    }
  }, [])

  // Register function
  const register = useCallback(async (data: RegisterData) => {
    try {
      setAuthState(prev => ({ ...prev, loading: true, error: null }))
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Validate inputs
      if (!data.name || !data.email || !data.password) {
        throw new Error('Name, email and password are required')
      }
      
      if (data.password.length < 6) {
        throw new Error('Password must be at least 6 characters')
      }
      
      // Create new user
      const newUser: User = {
        id: Date.now(),
        name: data.name,
        email: data.email,
        role: (data.role as any) || 'student',
        phone: data.phone,
        avatar: '👤'
      }
      
      // Store in localStorage
      localStorage.setItem('auth_token', 'mock_jwt_token_' + Date.now())
      localStorage.setItem('auth_user', JSON.stringify(newUser))
      
      setAuthState({
        user: newUser,
        loading: false,
        error: null
      })
      
      return { success: true, user: newUser }
      
    } catch (error: any) {
      const errorMessage = error.message || 'Registration failed'
      setAuthState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage
      }))
      return { success: false, error: errorMessage }
    }
  }, [])

  // Logout function
  const logout = useCallback(async () => {
    try {
      setAuthState(prev => ({ ...prev, loading: true }))
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Clear localStorage
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')
      
      setAuthState({
        user: null,
        loading: false,
        error: null
      })
      
      return { success: true }
      
    } catch (error: any) {
      console.error('Logout error:', error)
      setAuthState(prev => ({
        ...prev,
        loading: false
      }))
      return { success: false, error: 'Logout failed' }
    }
  }, [])

  // Update user profile
  const updateProfile = useCallback(async (updates: Partial<User>) => {
    try {
      setAuthState(prev => ({ ...prev, loading: true, error: null }))
      
      if (!authState.user) {
        throw new Error('No user logged in')
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const updatedUser = {
        ...authState.user,
        ...updates
      }
      
      // Update localStorage
      localStorage.setItem('auth_user', JSON.stringify(updatedUser))
      
      setAuthState({
        user: updatedUser,
        loading: false,
        error: null
      })
      
      return { success: true, user: updatedUser }
      
    } catch (error: any) {
      const errorMessage = error.message || 'Update failed'
      setAuthState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage
      }))
      return { success: false, error: errorMessage }
    }
  }, [authState.user])

  // Check if user has specific role
  const hasRole = useCallback((roles: string | string[]) => {
    if (!authState.user) return false
    
    const roleList = Array.isArray(roles) ? roles : [roles]
    return roleList.includes(authState.user.role)
  }, [authState.user])

  // Check if user is authenticated
  const isAuthenticated = !!authState.user

  return {
    user: authState.user,
    loading: authState.loading,
    error: authState.error,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile,
    hasRole,
    checkAuth
  }
}

// Admin hook for admin-specific functionality
export function useAdmin() {
  const auth = useAuth()
  
  const isAdmin = auth.hasRole('admin')
  
  return {
    ...auth,
    isAdmin,
    requireAdmin: () => {
      if (!isAdmin) {
        throw new Error('Admin access required')
      }
    }
  }
}

// Student hook for student-specific functionality
export function useStudent() {
  const auth = useAuth()
  
  const isStudent = auth.hasRole('student')
  
  return {
    ...auth,
    isStudent
  }
}

// Faculty hook for faculty-specific functionality
export function useFaculty() {
  const auth = useAuth()
  
  const isFaculty = auth.hasRole(['faculty', 'supervisor'])
  
  return {
    ...auth,
    isFaculty
  }
}