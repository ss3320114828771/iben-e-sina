import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

// Mock projects data (in real app, this would come from database)
let projects = [
  {
    id: 1,
    title: 'Blood Bank Management System',
    description: 'A comprehensive system for managing blood donations and inventory',
    department: 'Medical Lab Technology',
    students: ['Ali Ahmed', 'Sara Khan'],
    supervisor: 'Dr. Muhammad Ali',
    status: 'ongoing',
    startDate: '2024-01-15',
    endDate: '2024-06-30',
    budget: '150,000',
    progress: 65
  },
  {
    id: 2,
    title: 'Digital X-Ray Analysis Tool',
    description: 'AI-powered tool for analyzing X-ray images',
    department: 'Radiology & Imaging',
    students: ['Bilal Ahmed', 'Ayesha Malik'],
    supervisor: 'Dr. Fatima Hassan',
    status: 'completed',
    startDate: '2023-09-01',
    endDate: '2024-02-28',
    budget: '200,000',
    progress: 100
  },
  {
    id: 3,
    title: 'Operation Theater Scheduling System',
    description: 'Efficient scheduling system for operation theaters',
    department: 'Operation Theater Tech',
    students: ['Usman Ali', 'Zainab Abbas'],
    supervisor: 'Dr. Kamran Shahzad',
    status: 'pending',
    startDate: '2024-03-01',
    endDate: '2024-08-31',
    budget: '120,000',
    progress: 0
  },
  {
    id: 4,
    title: 'Patient Record Management',
    description: 'Digital system for managing patient records',
    department: 'Community Health',
    students: ['Hamza Ali', 'Fatima Akhtar'],
    supervisor: 'Dr. Sana Malik',
    status: 'ongoing',
    startDate: '2024-02-01',
    endDate: '2024-07-31',
    budget: '180,000',
    progress: 40
  },
  {
    id: 5,
    title: 'Pharmacy Inventory System',
    description: 'Automated inventory management for pharmacy',
    department: 'Pharmacy Technician',
    students: ['Omar Farooq', 'Hafsa Bibi'],
    supervisor: 'Dr. Ahmad Raza',
    status: 'completed',
    startDate: '2023-10-01',
    endDate: '2024-03-31',
    budget: '160,000',
    progress: 100
  }
]

// Helper function to check authentication
async function checkAuth() {
  const cookieStore = await cookies()
  const session = cookieStore.get('session')
  
  if (!session) {
    return null
  }
  
  try {
    return JSON.parse(session.value)
  } catch {
    return null
  }
}

// GET /api/projects - Get all projects or filter by params
export async function GET(request: Request) {
  try {
    // Check authentication
    const user = await checkAuth()
    
    // Get URL parameters
    const { searchParams } = new URL(request.url)
    const department = searchParams.get('department')
    const status = searchParams.get('status')
    const id = searchParams.get('id')
    
    // If ID is provided, return single project
    if (id) {
      const project = projects.find(p => p.id === parseInt(id))
      
      if (!project) {
        return NextResponse.json(
          { error: 'Project not found' },
          { status: 404 }
        )
      }
      
      return NextResponse.json({
        success: true,
        project
      })
    }
    
    // Filter projects
    let filteredProjects = [...projects]
    
    if (department) {
      filteredProjects = filteredProjects.filter(p => 
        p.department.toLowerCase().includes(department.toLowerCase())
      )
    }
    
    if (status) {
      filteredProjects = filteredProjects.filter(p => 
        p.status === status
      )
    }
    
    return NextResponse.json({
      success: true,
      count: filteredProjects.length,
      projects: filteredProjects
    })
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/projects - Create new project
export async function POST(request: Request) {
  try {
    // Check authentication
    const user = await checkAuth()
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    // Only admin can create projects
    if (user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden: Admin access required' },
        { status: 403 }
      )
    }
    
    const body = await request.json()
    const { title, description, department, students, supervisor, startDate, endDate, budget } = body
    
    // Validate required fields
    if (!title || !description || !department || !supervisor) {
      return NextResponse.json(
        { error: 'Missing required fields: title, description, department, supervisor' },
        { status: 400 }
      )
    }
    
    // Create new project
    const newProject = {
      id: projects.length + 1,
      title,
      description,
      department,
      students: students || [],
      supervisor,
      status: 'pending',
      startDate: startDate || new Date().toISOString().split('T')[0],
      endDate: endDate || '',
      budget: budget || '0',
      progress: 0
    }
    
    projects.push(newProject)
    
    return NextResponse.json({
      success: true,
      message: 'Project created successfully',
      project: newProject
    }, { status: 201 })
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT /api/projects - Update project
export async function PUT(request: Request) {
  try {
    // Check authentication
    const user = await checkAuth()
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    // Only admin can update projects
    if (user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden: Admin access required' },
        { status: 403 }
      )
    }
    
    const body = await request.json()
    const { id, updates } = body
    
    if (!id) {
      return NextResponse.json(
        { error: 'Project ID is required' },
        { status: 400 }
      )
    }
    
    // Find project
    const projectIndex = projects.findIndex(p => p.id === id)
    
    if (projectIndex === -1) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }
    
    // Update project
    projects[projectIndex] = { ...projects[projectIndex], ...updates }
    
    return NextResponse.json({
      success: true,
      message: 'Project updated successfully',
      project: projects[projectIndex]
    })
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PATCH /api/projects - Update project progress
export async function PATCH(request: Request) {
  try {
    // Check authentication
    const user = await checkAuth()
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    const body = await request.json()
    const { id, progress, status } = body
    
    if (!id) {
      return NextResponse.json(
        { error: 'Project ID is required' },
        { status: 400 }
      )
    }
    
    // Find project
    const projectIndex = projects.findIndex(p => p.id === id)
    
    if (projectIndex === -1) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }
    
    // Update progress or status
    if (progress !== undefined) {
      projects[projectIndex].progress = progress
    }
    
    if (status) {
      projects[projectIndex].status = status
    }
    
    return NextResponse.json({
      success: true,
      message: 'Project updated successfully',
      project: projects[projectIndex]
    })
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE /api/projects - Delete project
export async function DELETE(request: Request) {
  try {
    // Check authentication
    const user = await checkAuth()
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    // Only admin can delete projects
    if (user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden: Admin access required' },
        { status: 403 }
      )
    }
    
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json(
        { error: 'Project ID is required' },
        { status: 400 }
      )
    }
    
    // Find project
    const projectIndex = projects.findIndex(p => p.id === parseInt(id))
    
    if (projectIndex === -1) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }
    
    // Remove project
    projects.splice(projectIndex, 1)
    
    return NextResponse.json({
      success: true,
      message: 'Project deleted successfully'
    })
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}