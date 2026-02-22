import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// ==================== SIMPLE CONSTANTS ====================

// Routes that don't need login
const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/courses',
  '/admissions',
  '/contact',
  '/login',
  '/register'
]

// Routes only for admins
const ADMIN_ROUTES = [
  '/admin',
  '/admin/users',
  '/admin/settings'
]

// ==================== SIMPLE HELPER FUNCTIONS ====================

// Check if route is public
const isPublic = (path: string): boolean => {
  return PUBLIC_ROUTES.some(route => path === route || path.startsWith(route + '/'))
}

// Check if route is admin only
const isAdmin = (path: string): boolean => {
  return ADMIN_ROUTES.some(route => path === route || path.startsWith(route + '/'))
}

// Get token from request
const getToken = (req: NextRequest): string | null => {
  // Check cookie first
  const cookieToken = req.cookies.get('token')?.value
  if (cookieToken) return cookieToken
  
  // Check header
  const authHeader = req.headers.get('authorization')
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7)
  }
  
  return null
}

// Simple token check (mock)
const checkToken = (token: string): { ok: boolean; role?: string } => {
  // Very simple mock - in real app, verify with backend
  if (token && token.length > 10) {
    return {
      ok: true,
      role: token.includes('admin') ? 'admin' : 'user'
    }
  }
  return { ok: false }
}

// ==================== MAIN MIDDLEWARE ====================

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Allow public routes
  if (isPublic(pathname)) {
    return NextResponse.next()
  }
  
  // Check for token
  const token = getToken(request)
  
  // No token - redirect to login
  if (!token) {
    const url = new URL('/login', request.url)
    url.searchParams.set('from', pathname)
    return NextResponse.redirect(url)
  }
  
  // Check if token is valid
  const auth = checkToken(token)
  
  // Invalid token - clear and redirect
  if (!auth.ok) {
    const response = NextResponse.redirect(new URL('/login', request.url))
    response.cookies.delete('token')
    return response
  }
  
  // Check admin routes
  if (isAdmin(pathname) && auth.role !== 'admin') {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }
  
  // Allow access
  return NextResponse.next()
}

// ==================== CONFIG ====================

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}