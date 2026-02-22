// ==================== USER ROLES ====================

export type UserRole = 'admin' | 'supervisor' | 'faculty' | 'student'

export interface User {
  id: number
  name: string
  email: string
  role: UserRole
  department?: string
}

// ==================== PERMISSION DEFINITIONS ====================

// Define all possible permissions
export type Permission = 
  | 'view_dashboard'
  | 'view_projects'
  | 'create_project'
  | 'edit_project'
  | 'delete_project'
  | 'view_tasks'
  | 'create_task'
  | 'edit_task'
  | 'delete_task'
  | 'assign_task'
  | 'complete_task'
  | 'view_team'
  | 'manage_team'
  | 'view_reports'
  | 'generate_reports'
  | 'manage_users'
  | 'view_settings'
  | 'edit_settings'
  | 'view_analytics'
  | 'manage_departments'
  | 'view_courses'
  | 'manage_courses'
  | 'view_notifications'
  | 'send_notifications'
  | 'manage_roles'

// ==================== ROLE PERMISSIONS MATRIX ====================

// Define which roles have which permissions
const rolePermissions: Record<UserRole, Permission[]> = {
  // Admin has all permissions
  admin: [
    'view_dashboard',
    'view_projects',
    'create_project',
    'edit_project',
    'delete_project',
    'view_tasks',
    'create_task',
    'edit_task',
    'delete_task',
    'assign_task',
    'complete_task',
    'view_team',
    'manage_team',
    'view_reports',
    'generate_reports',
    'manage_users',
    'view_settings',
    'edit_settings',
    'view_analytics',
    'manage_departments',
    'view_courses',
    'manage_courses',
    'view_notifications',
    'send_notifications',
    'manage_roles'
  ],

  // Supervisor has most permissions except user management
  supervisor: [
    'view_dashboard',
    'view_projects',
    'create_project',
    'edit_project',
    'view_tasks',
    'create_task',
    'edit_task',
    'assign_task',
    'complete_task',
    'view_team',
    'manage_team',
    'view_reports',
    'generate_reports',
    'view_analytics',
    'view_courses',
    'view_notifications',
    'send_notifications'
  ],

  // Faculty has task and project permissions
  faculty: [
    'view_dashboard',
    'view_projects',
    'view_tasks',
    'create_task',
    'edit_task',
    'complete_task',
    'view_team',
    'view_reports',
    'view_courses',
    'view_notifications'
  ],

  // Student has limited view permissions
  student: [
    'view_dashboard',
    'view_projects',
    'view_tasks',
    'complete_task',
    'view_team',
    'view_courses',
    'view_notifications'
  ]
}

// ==================== PERMISSION CHECK FUNCTIONS ====================

// Check if user has a specific permission
export function hasPermission(user: User | null, permission: Permission): boolean {
  if (!user) return false
  
  const permissions = rolePermissions[user.role]
  return permissions.includes(permission)
}

// Check if user has any of the given permissions
export function hasAnyPermission(user: User | null, permissions: Permission[]): boolean {
  if (!user) return false
  
  const userPermissions = rolePermissions[user.role]
  return permissions.some(p => userPermissions.includes(p))
}

// Check if user has all of the given permissions
export function hasAllPermissions(user: User | null, permissions: Permission[]): boolean {
  if (!user) return false
  
  const userPermissions = rolePermissions[user.role]
  return permissions.every(p => userPermissions.includes(p))
}

// ==================== ROLE CHECK FUNCTIONS ====================

// Check if user has a specific role
export function hasRole(user: User | null, role: UserRole | UserRole[]): boolean {
  if (!user) return false
  
  if (Array.isArray(role)) {
    return role.includes(user.role)
  }
  return user.role === role
}

// Check if user is admin
export function isAdmin(user: User | null): boolean {
  return user?.role === 'admin'
}

// Check if user is supervisor
export function isSupervisor(user: User | null): boolean {
  return user?.role === 'supervisor'
}

// Check if user is faculty
export function isFaculty(user: User | null): boolean {
  return user?.role === 'faculty'
}

// Check if user is student
export function isStudent(user: User | null): boolean {
  return user?.role === 'student'
}

// Check if user is faculty or supervisor
export function isTeachingStaff(user: User | null): boolean {
  return user?.role === 'faculty' || user?.role === 'supervisor'
}

// Check if user is admin or supervisor
export function isManagement(user: User | null): boolean {
  return user?.role === 'admin' || user?.role === 'supervisor'
}

// ==================== PERMISSION GROUPS ====================

// Get all permissions for a role
export function getPermissionsForRole(role: UserRole): Permission[] {
  return rolePermissions[role] || []
}

// Get all permissions for a user
export function getUserPermissions(user: User | null): Permission[] {
  if (!user) return []
  return rolePermissions[user.role] || []
}

// ==================== RESOURCE-BASED PERMISSIONS ====================

// Check if user can access a specific project
export function canAccessProject(user: User | null, project: any): boolean {
  if (!user) return false
  
  // Admin can access all projects
  if (isAdmin(user)) return true
  
  // Supervisor can access projects in their department
  if (isSupervisor(user)) {
    return project.department === user.department
  }
  
  // Faculty can access projects they supervise
  if (isFaculty(user)) {
    return project.supervisor === user.name
  }
  
  // Students can access projects they are assigned to
  if (isStudent(user)) {
    return project.students?.includes(user.name)
  }
  
  return false
}

// Check if user can edit a specific project
export function canEditProject(user: User | null, project: any): boolean {
  if (!user) return false
  
  if (isAdmin(user)) return true
  
  if (isSupervisor(user)) {
    return project.department === user.department
  }
  
  if (isFaculty(user)) {
    return project.supervisor === user.name
  }
  
  return false
}

// Check if user can access a specific task
export function canAccessTask(user: User | null, task: any): boolean {
  if (!user) return false
  
  if (isAdmin(user)) return true
  if (isSupervisor(user)) return true
  
  if (isFaculty(user)) {
    return task.assignedBy === user.name
  }
  
  if (isStudent(user)) {
    return task.assignedTo?.includes(user.name)
  }
  
  return false
}

// Check if user can edit a specific task
export function canEditTask(user: User | null, task: any): boolean {
  if (!user) return false
  
  if (isAdmin(user)) return true
  if (isSupervisor(user)) return true
  
  if (isFaculty(user)) {
    return task.assignedBy === user.name
  }
  
  return false
}

// ==================== UI HELPER FUNCTIONS ====================

// Get allowed actions for a user on a project
export function getAllowedProjectActions(user: User | null, project: any): string[] {
  const actions: string[] = []
  
  if (!user) return actions
  
  // View is always allowed if accessible
  if (canAccessProject(user, project)) {
    actions.push('view')
  }
  
  // Edit permissions
  if (canEditProject(user, project)) {
    actions.push('edit')
    actions.push('update_status')
    actions.push('manage_tasks')
  }
  
  // Delete only for admin
  if (isAdmin(user)) {
    actions.push('delete')
    actions.push('archive')
  }
  
  return actions
}

// Get allowed actions for a user on a task
export function getAllowedTaskActions(user: User | null, task: any): string[] {
  const actions: string[] = []
  
  if (!user) return actions
  
  if (canAccessTask(user, task)) {
    actions.push('view')
  }
  
  if (canEditTask(user, task)) {
    actions.push('edit')
    actions.push('assign')
    actions.push('update_status')
  }
  
  if (isAdmin(user)) {
    actions.push('delete')
  }
  
  // Students can complete tasks assigned to them
  if (isStudent(user) && task.assignedTo?.includes(user.name)) {
    actions.push('complete')
    actions.push('comment')
  }
  
  return actions
}

// ==================== ROUTE GUARD HELPERS ====================

// Check if user can access a route based on required permissions
export function canAccessRoute(
  user: User | null, 
  requiredPermissions?: Permission[],
  requiredRoles?: UserRole[]
): boolean {
  if (!user) return false
  
  // If no requirements, allow access
  if (!requiredPermissions?.length && !requiredRoles?.length) {
    return true
  }
  
  // Check roles first
  if (requiredRoles?.length) {
    if (!requiredRoles.includes(user.role)) {
      return false
    }
  }
  
  // Check permissions
  if (requiredPermissions?.length) {
    return hasAllPermissions(user, requiredPermissions)
  }
  
  return true
}

// ==================== FEATURE FLAGS ====================

// Simple feature flags based on user role
export function canUseFeature(user: User | null, feature: string): boolean {
  if (!user) return false
  
  // Define feature access by role
  const featureAccess: Record<string, UserRole[]> = {
    'advanced_analytics': ['admin', 'supervisor'],
    'user_management': ['admin'],
    'department_management': ['admin'],
    'bulk_operations': ['admin', 'supervisor'],
    'export_data': ['admin', 'supervisor', 'faculty'],
    'import_data': ['admin'],
    'api_access': ['admin', 'supervisor']
  }
  
  const allowedRoles = featureAccess[feature]
  if (!allowedRoles) return false
  
  return allowedRoles.includes(user.role)
}

// ==================== EXPORT ====================

export default {
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  hasRole,
  isAdmin,
  isSupervisor,
  isFaculty,
  isStudent,
  isTeachingStaff,
  isManagement,
  getPermissionsForRole,
  getUserPermissions,
  canAccessProject,
  canEditProject,
  canAccessTask,
  canEditTask,
  getAllowedProjectActions,
  getAllowedTaskActions,
  canAccessRoute,
  canUseFeature
}