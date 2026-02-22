'use client'

import { useState, useEffect, useCallback } from 'react'

interface TeamMember {
  id: number
  name: string
  role: string
  email: string
  avatar?: string
}

interface Project {
  id: number
  title: string
  description: string
  department: string
  supervisor: string
  students: string[]
  status: 'pending' | 'ongoing' | 'completed' | 'archived'
  progress: number
  startDate: string
  endDate: string
  budget: string
  priority: 'low' | 'medium' | 'high'
  tasks: number
  completedTasks: number
  attachments: number
  team: TeamMember[]
}

interface CreateProjectData {
  title: string
  description: string
  department: string
  supervisor: string
  startDate: string
  endDate: string
  budget?: string
  priority?: 'low' | 'medium' | 'high'
}

interface UpdateProjectData {
  title?: string
  description?: string
  department?: string
  supervisor?: string
  status?: 'pending' | 'ongoing' | 'completed' | 'archived'
  progress?: number
  endDate?: string
  budget?: string
  priority?: 'low' | 'medium' | 'high'
}

interface ProjectsState {
  projects: Project[]
  currentProject: Project | null
  loading: boolean
  error: string | null
  totalCount: number
}

interface ProjectsFilter {
  status?: string
  department?: string
  priority?: string
  search?: string
  supervisor?: string
  page?: number
  limit?: number
}

export default function useProjects() {
  const [state, setState] = useState<ProjectsState>({
    projects: [],
    currentProject: null,
    loading: false,
    error: null,
    totalCount: 0
  })

  // Fetch all projects with optional filters
  const fetchProjects = useCallback(async (filters?: ProjectsFilter) => {
    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Mock projects data
      let mockProjects: Project[] = [
        {
          id: 1,
          title: 'Blood Bank Management System',
          description: 'A comprehensive system for managing blood donations, inventory, and requests.',
          department: 'Medical Lab Technology',
          supervisor: 'Dr. Muhammad Ali',
          students: ['Ali Ahmed', 'Sara Khan', 'Bilal Ahmed'],
          status: 'ongoing',
          progress: 65,
          startDate: '2024-01-15',
          endDate: '2024-06-30',
          budget: '150,000',
          priority: 'high',
          tasks: 24,
          completedTasks: 16,
          attachments: 8,
          team: [
            { id: 1, name: 'Ali Ahmed', role: 'Lead Developer', email: 'ali@example.com' },
            { id: 2, name: 'Sara Khan', role: 'Frontend Developer', email: 'sara@example.com' },
            { id: 3, name: 'Bilal Ahmed', role: 'Backend Developer', email: 'bilal@example.com' }
          ]
        },
        {
          id: 2,
          title: 'Digital X-Ray Analysis Tool',
          description: 'AI-powered tool for analyzing X-ray images and detecting abnormalities.',
          department: 'Radiology & Imaging',
          supervisor: 'Dr. Fatima Hassan',
          students: ['Bilal Ahmed', 'Ayesha Malik'],
          status: 'completed',
          progress: 100,
          startDate: '2023-09-01',
          endDate: '2024-02-28',
          budget: '200,000',
          priority: 'high',
          tasks: 32,
          completedTasks: 32,
          attachments: 15,
          team: [
            { id: 4, name: 'Bilal Ahmed', role: 'ML Engineer', email: 'bilal@example.com' },
            { id: 5, name: 'Ayesha Malik', role: 'Data Scientist', email: 'ayesha@example.com' }
          ]
        },
        {
          id: 3,
          title: 'Operation Theater Scheduling System',
          description: 'Efficient scheduling system for operation theaters and surgical procedures.',
          department: 'Operation Theater Tech',
          supervisor: 'Dr. Kamran Shahzad',
          students: ['Usman Ali', 'Zainab Abbas'],
          status: 'pending',
          progress: 0,
          startDate: '2024-03-01',
          endDate: '2024-08-31',
          budget: '120,000',
          priority: 'medium',
          tasks: 18,
          completedTasks: 0,
          attachments: 3,
          team: [
            { id: 6, name: 'Usman Ali', role: 'Developer', email: 'usman@example.com' },
            { id: 7, name: 'Zainab Abbas', role: 'Designer', email: 'zainab@example.com' }
          ]
        },
        {
          id: 4,
          title: 'Patient Record Management',
          description: 'Digital system for managing patient records and medical history.',
          department: 'Community Health',
          supervisor: 'Dr. Sana Malik',
          students: ['Hamza Ali', 'Fatima Akhtar'],
          status: 'ongoing',
          progress: 40,
          startDate: '2024-02-01',
          endDate: '2024-07-31',
          budget: '180,000',
          priority: 'medium',
          tasks: 20,
          completedTasks: 8,
          attachments: 5,
          team: [
            { id: 8, name: 'Hamza Ali', role: 'Developer', email: 'hamza@example.com' },
            { id: 9, name: 'Fatima Akhtar', role: 'Tester', email: 'fatima@example.com' }
          ]
        },
        {
          id: 5,
          title: 'Pharmacy Inventory System',
          description: 'Automated inventory management for pharmacy stocks and expiries.',
          department: 'Pharmacy Technician',
          supervisor: 'Dr. Ahmad Raza',
          students: ['Omar Farooq', 'Hafsa Bibi'],
          status: 'completed',
          progress: 100,
          startDate: '2023-10-01',
          endDate: '2024-03-31',
          budget: '160,000',
          priority: 'low',
          tasks: 22,
          completedTasks: 22,
          attachments: 10,
          team: [
            { id: 10, name: 'Omar Farooq', role: 'Developer', email: 'omar@example.com' },
            { id: 11, name: 'Hafsa Bibi', role: 'Analyst', email: 'hafsa@example.com' }
          ]
        }
      ]

      // Apply filters
      if (filters) {
        if (filters.status) {
          mockProjects = mockProjects.filter(p => p.status === filters.status)
        }
        if (filters.department) {
          mockProjects = mockProjects.filter(p => p.department.toLowerCase().includes(filters.department!.toLowerCase()))
        }
        if (filters.priority) {
          mockProjects = mockProjects.filter(p => p.priority === filters.priority)
        }
        if (filters.supervisor) {
          mockProjects = mockProjects.filter(p => p.supervisor.toLowerCase().includes(filters.supervisor!.toLowerCase()))
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase()
          mockProjects = mockProjects.filter(p => 
            p.title.toLowerCase().includes(searchLower) ||
            p.description.toLowerCase().includes(searchLower) ||
            p.department.toLowerCase().includes(searchLower)
          )
        }
      }

      setState({
        projects: mockProjects,
        currentProject: null,
        loading: false,
        error: null,
        totalCount: mockProjects.length
      })

      return { success: true, projects: mockProjects }

    } catch (error: any) {
      const errorMessage = error.message || 'Failed to fetch projects'
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage
      }))
      return { success: false, error: errorMessage }
    }
  }, [])

  // Fetch single project by ID
  const fetchProjectById = useCallback(async (id: number) => {
    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))

      // Find project from existing projects
      const project = state.projects.find(p => p.id === id)

      if (!project) {
        throw new Error('Project not found')
      }

      setState(prev => ({
        ...prev,
        currentProject: project,
        loading: false,
        error: null
      }))

      return { success: true, project }

    } catch (error: any) {
      const errorMessage = error.message || 'Failed to fetch project'
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage
      }))
      return { success: false, error: errorMessage }
    }
  }, [state.projects])

  // Create new project
  const createProject = useCallback(async (data: CreateProjectData) => {
    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Validate required fields
      if (!data.title || !data.description || !data.department || !data.supervisor || !data.startDate || !data.endDate) {
        throw new Error('All required fields must be filled')
      }

      // Create new project
      const newProject: Project = {
        id: Date.now(),
        title: data.title,
        description: data.description,
        department: data.department,
        supervisor: data.supervisor,
        students: [],
        status: 'pending',
        progress: 0,
        startDate: data.startDate,
        endDate: data.endDate,
        budget: data.budget || '0',
        priority: data.priority || 'medium',
        tasks: 0,
        completedTasks: 0,
        attachments: 0,
        team: []
      }

      setState(prev => ({
        ...prev,
        projects: [newProject, ...prev.projects],
        loading: false,
        error: null
      }))

      return { success: true, project: newProject }

    } catch (error: any) {
      const errorMessage = error.message || 'Failed to create project'
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage
      }))
      return { success: false, error: errorMessage }
    }
  }, [])

  // Update project
  const updateProject = useCallback(async (id: number, updates: UpdateProjectData) => {
    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Update in projects list
      const updatedProjects = state.projects.map(p => 
        p.id === id ? { ...p, ...updates } : p
      )

      // Update current project if it's the one being edited
      const updatedCurrentProject = state.currentProject?.id === id 
        ? { ...state.currentProject, ...updates }
        : state.currentProject

      setState({
        projects: updatedProjects,
        currentProject: updatedCurrentProject,
        loading: false,
        error: null,
        totalCount: updatedProjects.length
      })

      return { success: true }

    } catch (error: any) {
      const errorMessage = error.message || 'Failed to update project'
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage
      }))
      return { success: false, error: errorMessage }
    }
  }, [state.projects, state.currentProject])

  // Delete project
  const deleteProject = useCallback(async (id: number) => {
    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Filter out deleted project
      const filteredProjects = state.projects.filter(p => p.id !== id)

      // Clear current project if it was deleted
      const updatedCurrentProject = state.currentProject?.id === id ? null : state.currentProject

      setState({
        projects: filteredProjects,
        currentProject: updatedCurrentProject,
        loading: false,
        error: null,
        totalCount: filteredProjects.length
      })

      return { success: true }

    } catch (error: any) {
      const errorMessage = error.message || 'Failed to delete project'
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage
      }))
      return { success: false, error: errorMessage }
    }
  }, [state.projects, state.currentProject])

  // Update project progress
  const updateProgress = useCallback(async (id: number, progress: number) => {
    return updateProject(id, { progress })
  }, [updateProject])

  // Update project status
  const updateStatus = useCallback(async (id: number, status: 'pending' | 'ongoing' | 'completed' | 'archived') => {
    return updateProject(id, { status })
  }, [updateProject])

  // Add team member to project
  const addTeamMember = useCallback(async (projectId: number, member: Omit<TeamMember, 'id'>) => {
    try {
      const project = state.projects.find(p => p.id === projectId)
      if (!project) throw new Error('Project not found')

      const newMember = {
        id: Date.now(),
        ...member
      }

      const updatedTeam = [...project.team, newMember]
      return updateProject(projectId, {  })

    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }, [state.projects, updateProject])

  // Remove team member from project
  const removeTeamMember = useCallback(async (projectId: number, memberId: number) => {
    try {
      const project = state.projects.find(p => p.id === projectId)
      if (!project) throw new Error('Project not found')

      const updatedTeam = project.team.filter(m => m.id !== memberId)
      return updateProject(projectId, {  })

    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }, [state.projects, updateProject])

  // Get projects by status
  const getProjectsByStatus = useCallback((status: string) => {
    return state.projects.filter(p => p.status === status)
  }, [state.projects])

  // Get projects by priority
  const getProjectsByPriority = useCallback((priority: string) => {
    return state.projects.filter(p => p.priority === priority)
  }, [state.projects])

  // Get projects by department
  const getProjectsByDepartment = useCallback((department: string) => {
    return state.projects.filter(p => 
      p.department.toLowerCase().includes(department.toLowerCase())
    )
  }, [state.projects])

  // Get project statistics
  const getProjectStats = useCallback(() => {
    const total = state.projects.length
    const ongoing = state.projects.filter(p => p.status === 'ongoing').length
    const completed = state.projects.filter(p => p.status === 'completed').length
    const pending = state.projects.filter(p => p.status === 'pending').length
    const archived = state.projects.filter(p => p.status === 'archived').length
    const highPriority = state.projects.filter(p => p.priority === 'high').length

    const totalProgress = state.projects.reduce((sum, p) => sum + p.progress, 0)
    const averageProgress = total > 0 ? Math.round(totalProgress / total) : 0

    return {
      total,
      ongoing,
      completed,
      pending,
      archived,
      highPriority,
      averageProgress
    }
  }, [state.projects])

  // Clear error
  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }))
  }, [])

  return {
    // State
    projects: state.projects,
    currentProject: state.currentProject,
    loading: state.loading,
    error: state.error,
    totalCount: state.totalCount,

    // CRUD Operations
    fetchProjects,
    fetchProjectById,
    createProject,
    updateProject,
    deleteProject,
    updateProgress,
    updateStatus,

    // Team Management
    addTeamMember,
    removeTeamMember,

    // Filtering
    getProjectsByStatus,
    getProjectsByPriority,
    getProjectsByDepartment,

    // Statistics
    getProjectStats,

    // Utility
    clearError
  }
}

// Hook for active projects only
export function useActiveProjects() {
  const projects = useProjects()
  
  const activeProjects = projects.projects.filter(p => 
    p.status === 'ongoing' || p.status === 'pending'
  )

  return {
    ...projects,
    activeProjects
  }
}

// Hook for completed projects only
export function useCompletedProjects() {
  const projects = useProjects()
  
  const completedProjects = projects.projects.filter(p => 
    p.status === 'completed'
  )

  return {
    ...projects,
    completedProjects
  }
}

// Hook for project statistics
export function useProjectStats() {
  const projects = useProjects()
  
  const stats = projects.getProjectStats()

  return {
    ...projects,
    stats
  }
}