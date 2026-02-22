import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

// Mock tasks data (in real app, this would come from database)
let tasks = [
  {
    id: 1,
    projectId: 1,
    title: 'Design Database Schema',
    description: 'Create ERD and database schema for blood bank system',
    assignedTo: ['Ali Ahmed', 'Sara Khan'],
    assignedBy: 'Dr. Muhammad Ali',
    priority: 'high',
    status: 'completed',
    startDate: '2024-01-15',
    dueDate: '2024-01-30',
    completedDate: '2024-01-28',
    comments: [],
    attachments: [],
    hoursSpent: 24
  },
  {
    id: 2,
    projectId: 1,
    title: 'Develop API Endpoints',
    description: 'Create RESTful APIs for blood bank management',
    assignedTo: ['Ali Ahmed'],
    assignedBy: 'Dr. Muhammad Ali',
    priority: 'high',
    status: 'ongoing',
    startDate: '2024-02-01',
    dueDate: '2024-02-28',
    completedDate: null,
    comments: [
      {
        user: 'Ali Ahmed',
        comment: 'Working on authentication',
        date: '2024-02-05'
      }
    ],
    attachments: [],
    hoursSpent: 40
  },
  {
    id: 3,
    projectId: 1,
    title: 'Create Frontend Components',
    description: 'Build React components for user interface',
    assignedTo: ['Sara Khan'],
    assignedBy: 'Dr. Muhammad Ali',
    priority: 'medium',
    status: 'pending',
    startDate: '2024-03-01',
    dueDate: '2024-03-15',
    completedDate: null,
    comments: [],
    attachments: [],
    hoursSpent: 0
  },
  {
    id: 4,
    projectId: 2,
    title: 'Train AI Model',
    description: 'Train machine learning model for X-ray analysis',
    assignedTo: ['Bilal Ahmed'],
    assignedBy: 'Dr. Fatima Hassan',
    priority: 'high',
    status: 'completed',
    startDate: '2023-09-15',
    dueDate: '2023-12-15',
    completedDate: '2023-12-10',
    comments: [],
    attachments: [],
    hoursSpent: 120
  },
  {
    id: 5,
    projectId: 2,
    title: 'Test Accuracy',
    description: 'Test model accuracy with sample images',
    assignedTo: ['Ayesha Malik'],
    assignedBy: 'Dr. Fatima Hassan',
    priority: 'medium',
    status: 'completed',
    startDate: '2023-12-16',
    dueDate: '2024-01-30',
    completedDate: '2024-01-25',
    comments: [],
    attachments: [],
    hoursSpent: 60
  },
  {
    id: 6,
    projectId: 3,
    title: 'Research Requirements',
    description: 'Gather requirements for OT scheduling system',
    assignedTo: ['Usman Ali', 'Zainab Abbas'],
    assignedBy: 'Dr. Kamran Shahzad',
    priority: 'low',
    status: 'pending',
    startDate: '2024-03-01',
    dueDate: '2024-03-15',
    completedDate: null,
    comments: [],
    attachments: [],
    hoursSpent: 0
  }
]

// Helper function to check authentication
async function checkAuth() {
  try {
    const cookieStore = await cookies()
    const session = cookieStore.get('session')
    
    if (!session || !session.value) {
      return null
    }
    
    try {
      return JSON.parse(session.value)
    } catch {
      return null
    }
  } catch {
    return null
  }
}

// GET /api/tasks
export async function GET(req: Request) {
  try {
    const user = await checkAuth()
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    const url = new URL(req.url)
    const projectId = url.searchParams.get('projectId')
    const assignedTo = url.searchParams.get('assignedTo')
    const status = url.searchParams.get('status')
    const priority = url.searchParams.get('priority')
    const id = url.searchParams.get('id')
    
    // Single task request
    if (id) {
      const numericId = Number(id)
      if (isNaN(numericId)) {
        return NextResponse.json(
          { error: 'Invalid task ID format' },
          { status: 400 }
        )
      }
      
      const task = tasks.find(t => t.id === numericId)
      if (!task) {
        return NextResponse.json(
          { error: 'Task not found' },
          { status: 404 }
        )
      }
      
      return NextResponse.json({ task })
    }
    
    // Filter tasks
    let filteredTasks = [...tasks]
    
    if (projectId) {
      const numericProjectId = Number(projectId)
      if (!isNaN(numericProjectId)) {
        filteredTasks = filteredTasks.filter(t => t.projectId === numericProjectId)
      }
    }
    
    if (assignedTo) {
      filteredTasks = filteredTasks.filter(t => 
        t.assignedTo.some(name => 
          name.toLowerCase().includes(assignedTo.toLowerCase())
        )
      )
    }
    
    if (status) {
      filteredTasks = filteredTasks.filter(t => t.status === status)
    }
    
    if (priority) {
      filteredTasks = filteredTasks.filter(t => t.priority === priority)
    }
    
    return NextResponse.json({
      tasks: filteredTasks,
      count: filteredTasks.length
    })
    
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/tasks
export async function POST(req: Request) {
  try {
    const user = await checkAuth()
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    const body = await req.json()
    const { projectId, title, description, assignedTo, priority, dueDate } = body
    
    if (!projectId || !title || !description || !priority) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }
    
    const numericProjectId = Number(projectId)
    if (isNaN(numericProjectId)) {
      return NextResponse.json(
        { error: 'Invalid project ID format' },
        { status: 400 }
      )
    }
    
    const newTask = {
      id: tasks.length + 1,
      projectId: numericProjectId,
      title,
      description,
      assignedTo: assignedTo || [],
      assignedBy: user.name || 'Unknown',
      priority,
      status: 'pending',
      startDate: new Date().toISOString().split('T')[0],
      dueDate: dueDate || '',
      completedDate: null,
      comments: [],
      attachments: [],
      hoursSpent: 0
    }
    
    tasks.push(newTask)
    
    return NextResponse.json({
      message: 'Task created successfully',
      task: newTask
    }, { status: 201 })
    
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT /api/tasks
export async function PUT(req: Request) {
  try {
    const user = await checkAuth()
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    const body = await req.json()
    const { id, updates } = body
    
    if (!id) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      )
    }
    
    const numericId = Number(id)
    if (isNaN(numericId)) {
      return NextResponse.json(
        { error: 'Invalid task ID format' },
        { status: 400 }
      )
    }
    
    const taskIndex = tasks.findIndex(t => t.id === numericId)
    
    if (taskIndex === -1) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      )
    }
    
    tasks[taskIndex] = { ...tasks[taskIndex], ...updates }
    
    return NextResponse.json({
      message: 'Task updated successfully',
      task: tasks[taskIndex]
    })
    
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PATCH /api/tasks
export async function PATCH(req: Request) {
  try {
    const user = await checkAuth()
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    const body = await req.json()
    const { id, status, hoursSpent, comment } = body
    
    if (!id) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      )
    }
    
    const numericId = Number(id)
    if (isNaN(numericId)) {
      return NextResponse.json(
        { error: 'Invalid task ID format' },
        { status: 400 }
      )
    }
    
    const taskIndex = tasks.findIndex(t => t.id === numericId)
    
    if (taskIndex === -1) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      )
    }
    
    if (status) {
      tasks[taskIndex].status = status
      if (status === 'completed' && !tasks[taskIndex].completedDate) {
        tasks[taskIndex].completedDate = new Date().toISOString().split('T')[0]
      }
    }
    
    if (hoursSpent !== undefined) {
      tasks[taskIndex].hoursSpent = (tasks[taskIndex].hoursSpent || 0) + Number(hoursSpent)
    }
    
    if (comment) {
      if (!tasks[taskIndex].comments) {
        tasks[taskIndex].comments = []
      }
      tasks[taskIndex].comments.push(

)
    }
    
    return NextResponse.json({
      message: 'Task updated successfully',
      task: tasks[taskIndex]
    })
    
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE /api/tasks
export async function DELETE(req: Request) {
  try {
    const user = await checkAuth()
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    const url = new URL(req.url)
    const id = url.searchParams.get('id')
    
    if (!id) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      )
    }
    
    const numericId = Number(id)
    if (isNaN(numericId)) {
      return NextResponse.json(
        { error: 'Invalid task ID format' },
        { status: 400 }
      )
    }
    
    const taskIndex = tasks.findIndex(t => t.id === numericId)
    
    if (taskIndex === -1) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      )
    }
    
    tasks.splice(taskIndex, 1)
    
    return NextResponse.json({
      message: 'Task deleted successfully'
    })
    
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}