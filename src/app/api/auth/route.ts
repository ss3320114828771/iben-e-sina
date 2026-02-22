import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

// Mock user data (in real app, this would come from database)
const users = [
  {
    id: 1,
    name: 'Hafiz Syed Sajid Hussain',
    email: 'sajid@ibnesina.edu.pk',
    password: 'password123',
    role: 'admin'
  },
  {
    id: 2,
    name: 'Test Student',
    email: 'student@ibnesina.edu.pk',
    password: 'student123',
    role: 'student'
  }
]

// POST /api/auth
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password, action } = body

    // Handle different auth actions
    switch (action) {
      case 'login':
        return handleLogin(email, password)
      
      case 'register':
        return handleRegister(body)
      
      case 'logout':
        return handleLogout()
      
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        )
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// GET /api/auth
export async function GET() {
  try {
    const cookieStore = await cookies()
    const session = cookieStore.get('session')

    if (!session) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      )
    }

    // Parse session data
    const userData = JSON.parse(session.value)
    
    return NextResponse.json({
      authenticated: true,
      user: userData
    })
  } catch (error) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401 }
    )
  }
}

// Handle login
function handleLogin(email: string, password: string) {
  // Find user
  const user = users.find(u => u.email === email && u.password === password)

  if (!user) {
    return NextResponse.json(
      { error: 'Invalid email or password' },
      { status: 401 }
    )
  }

  // Remove password from user object
  const { password: _, ...userWithoutPassword } = user

  // Create session cookie
  const session = JSON.stringify(userWithoutPassword)
  
  // Set cookie in response
  const response = NextResponse.json({
    success: true,
    user: userWithoutPassword
  })

  response.cookies.set({
    name: 'session',
    value: session,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7 // 7 days
  })

  return response
}

// Handle register
function handleRegister(body: any) {
  const { fullName, email, phone, password } = body

  // Validate required fields
  if (!fullName || !email || !phone || !password) {
    return NextResponse.json(
      { error: 'All fields are required' },
      { status: 400 }
    )
  }

  // Check if user already exists
  const existingUser = users.find(u => u.email === email)
  
  if (existingUser) {
    return NextResponse.json(
      { error: 'User already exists' },
      { status: 400 }
    )
  }

  // Create new user (in real app, save to database)
  const newUser = {
    id: users.length + 1,
    name: fullName,
    email,
    phone,
    role: 'student'
  }

  return NextResponse.json({
    success: true,
    message: 'User registered successfully',
    user: newUser
  })
}

// Handle logout
function handleLogout() {
  const response = NextResponse.json({
    success: true,
    message: 'Logged out successfully'
  })

  // Clear session cookie
  response.cookies.delete('session')

  return response
}

// PUT /api/auth
export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { userId, updates } = body

    // Find user
    const userIndex = users.findIndex(u => u.id === userId)
    
    if (userIndex === -1) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Update user (in real app, update database)
    users[userIndex] = { ...users[userIndex], ...updates }

    return NextResponse.json({
      success: true,
      message: 'User updated successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE /api/auth
export async function DELETE(request: Request) {
  try {
    const body = await request.json()
    const { userId } = body

    // Find user
    const userIndex = users.findIndex(u => u.id === userId)
    
    if (userIndex === -1) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Remove user (in real app, delete from database)
    users.splice(userIndex, 1)

    return NextResponse.json({
      success: true,
      message: 'User deleted successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}