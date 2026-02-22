// ==================== APP CONSTANTS ====================

// App information
export const APP_NAME = 'Ibne Sina Paramedical College'
export const APP_SHORT_NAME = 'ISPC'
export const APP_VERSION = '1.0.0'
export const APP_DESCRIPTION = 'Leading paramedical education institution in Chiniot'
export const APP_URL = 'https://ibnesina.edu.pk'
export const APP_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'

// Contact information
export const CONTACT_EMAIL = 'info@ibnesina.edu.pk'
export const CONTACT_PHONE = '+92 308 4591993'
export const CONTACT_ADDRESS = 'Main Jhang Road, Chiniot, Punjab, Pakistan'
export const CONTACT_WHATSAPP = 'https://wa.me/923084591993'

// Social media links
export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/ibnesina',
  twitter: 'https://twitter.com/ibnesina',
  instagram: 'https://instagram.com/ibnesina',
  linkedin: 'https://linkedin.com/company/ibnesina',
  youtube: 'https://youtube.com/ibnesina'
}

// ==================== ROUTES ====================

// Public routes
export const ROUTES = {
  home: '/',
  about: '/about',
  courses: '/courses',
  admissions: '/admissions',
  faculty: '/faculty',
  contact: '/contact',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password'
}

// Dashboard routes
export const DASHBOARD_ROUTES = {
  dashboard: '/dashboard',
  projects: '/dashboard/projects',
  tasks: '/dashboard/tasks',
  team: '/dashboard/team',
  calendar: '/dashboard/calendar',
  reports: '/dashboard/reports',
  settings: '/dashboard/settings',
  profile: '/dashboard/profile'
}

// Admin routes
export const ADMIN_ROUTES = {
  users: '/admin/users',
  departments: '/admin/departments',
  courses: '/admin/courses',
  settings: '/admin/settings',
  logs: '/admin/logs'
}

// ==================== API ENDPOINTS ====================

export const API_ENDPOINTS = {
  auth: {
    login: '/api/auth/login',
    register: '/api/auth/register',
    logout: '/api/auth/logout',
    refresh: '/api/auth/refresh',
    me: '/api/auth/me'
  },
  users: {
    list: '/api/users',
    detail: (id: number) => `/api/users/${id}`,
    profile: '/api/users/profile',
    update: (id: number) => `/api/users/${id}`
  },
  projects: {
    list: '/api/projects',
    detail: (id: number) => `/api/projects/${id}`,
    tasks: (id: number) => `/api/projects/${id}/tasks`,
    team: (id: number) => `/api/projects/${id}/team`
  },
  tasks: {
    list: '/api/tasks',
    detail: (id: number) => `/api/tasks/${id}`,
    comments: (id: number) => `/api/tasks/${id}/comments`
  },
  notifications: {
    list: '/api/notifications',
    markRead: (id: number) => `/api/notifications/${id}/read`,
    markAllRead: '/api/notifications/read-all'
  }
}

// ==================== USER ROLES ====================

export const USER_ROLES = {
  ADMIN: 'admin',
  SUPERVISOR: 'supervisor',
  FACULTY: 'faculty',
  STUDENT: 'student'
} as const

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES]

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  [USER_ROLES.ADMIN]: 'Administrator',
  [USER_ROLES.SUPERVISOR]: 'Supervisor',
  [USER_ROLES.FACULTY]: 'Faculty Member',
  [USER_ROLES.STUDENT]: 'Student'
}

export const USER_ROLE_COLORS: Record<UserRole, string> = {
  [USER_ROLES.ADMIN]: 'red',
  [USER_ROLES.SUPERVISOR]: 'purple',
  [USER_ROLES.FACULTY]: 'blue',
  [USER_ROLES.STUDENT]: 'green'
}

export const USER_ROLE_ICONS: Record<UserRole, string> = {
  [USER_ROLES.ADMIN]: '👑',
  [USER_ROLES.SUPERVISOR]: '⭐',
  [USER_ROLES.FACULTY]: '👨‍🏫',
  [USER_ROLES.STUDENT]: '👨‍🎓'
}

// ==================== PROJECT STATUS ====================

export const PROJECT_STATUS = {
  PENDING: 'pending',
  ONGOING: 'ongoing',
  COMPLETED: 'completed',
  ARCHIVED: 'archived'
} as const

export type ProjectStatus = typeof PROJECT_STATUS[keyof typeof PROJECT_STATUS]

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  [PROJECT_STATUS.PENDING]: 'Pending',
  [PROJECT_STATUS.ONGOING]: 'In Progress',
  [PROJECT_STATUS.COMPLETED]: 'Completed',
  [PROJECT_STATUS.ARCHIVED]: 'Archived'
}

export const PROJECT_STATUS_COLORS: Record<ProjectStatus, string> = {
  [PROJECT_STATUS.PENDING]: 'yellow',
  [PROJECT_STATUS.ONGOING]: 'blue',
  [PROJECT_STATUS.COMPLETED]: 'green',
  [PROJECT_STATUS.ARCHIVED]: 'gray'
}

export const PROJECT_STATUS_ICONS: Record<ProjectStatus, string> = {
  [PROJECT_STATUS.PENDING]: '⏳',
  [PROJECT_STATUS.ONGOING]: '⚙️',
  [PROJECT_STATUS.COMPLETED]: '✅',
  [PROJECT_STATUS.ARCHIVED]: '📦'
}

// ==================== PROJECT PRIORITY ====================

export const PROJECT_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
} as const

export type ProjectPriority = typeof PROJECT_PRIORITY[keyof typeof PROJECT_PRIORITY]

export const PROJECT_PRIORITY_LABELS: Record<ProjectPriority, string> = {
  [PROJECT_PRIORITY.LOW]: 'Low',
  [PROJECT_PRIORITY.MEDIUM]: 'Medium',
  [PROJECT_PRIORITY.HIGH]: 'High'
}

export const PROJECT_PRIORITY_COLORS: Record<ProjectPriority, string> = {
  [PROJECT_PRIORITY.LOW]: 'green',
  [PROJECT_PRIORITY.MEDIUM]: 'yellow',
  [PROJECT_PRIORITY.HIGH]: 'red'
}

export const PROJECT_PRIORITY_ICONS: Record<ProjectPriority, string> = {
  [PROJECT_PRIORITY.LOW]: '🟢',
  [PROJECT_PRIORITY.MEDIUM]: '🟡',
  [PROJECT_PRIORITY.HIGH]: '🔴'
}

// ==================== TASK STATUS ====================

export const TASK_STATUS = {
  PENDING: 'pending',
  ONGOING: 'ongoing',
  COMPLETED: 'completed',
  BLOCKED: 'blocked'
} as const

export type TaskStatus = typeof TASK_STATUS[keyof typeof TASK_STATUS]

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  [TASK_STATUS.PENDING]: 'To Do',
  [TASK_STATUS.ONGOING]: 'In Progress',
  [TASK_STATUS.COMPLETED]: 'Done',
  [TASK_STATUS.BLOCKED]: 'Blocked'
}

export const TASK_STATUS_COLORS: Record<TaskStatus, string> = {
  [TASK_STATUS.PENDING]: 'yellow',
  [TASK_STATUS.ONGOING]: 'blue',
  [TASK_STATUS.COMPLETED]: 'green',
  [TASK_STATUS.BLOCKED]: 'red'
}

export const TASK_STATUS_ICONS: Record<TaskStatus, string> = {
  [TASK_STATUS.PENDING]: '⏳',
  [TASK_STATUS.ONGOING]: '⚙️',
  [TASK_STATUS.COMPLETED]: '✅',
  [TASK_STATUS.BLOCKED]: '🚫'
}

// ==================== TASK PRIORITY ====================

export const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
} as const

export type TaskPriority = typeof TASK_PRIORITY[keyof typeof TASK_PRIORITY]

export const TASK_PRIORITY_LABELS: Record<TaskPriority, string> = {
  [TASK_PRIORITY.LOW]: 'Low',
  [TASK_PRIORITY.MEDIUM]: 'Medium',
  [TASK_PRIORITY.HIGH]: 'High'
}

export const TASK_PRIORITY_COLORS: Record<TaskPriority, string> = {
  [TASK_PRIORITY.LOW]: 'green',
  [TASK_PRIORITY.MEDIUM]: 'yellow',
  [TASK_PRIORITY.HIGH]: 'red'
}

export const TASK_PRIORITY_ICONS: Record<TaskPriority, string> = {
  [TASK_PRIORITY.LOW]: '🟢',
  [TASK_PRIORITY.MEDIUM]: '🟡',
  [TASK_PRIORITY.HIGH]: '🔴'
}

// ==================== DEPARTMENTS ====================

export const DEPARTMENTS = [
  { id: 1, name: 'Medical Lab Technology', code: 'MLT', icon: '🔬' },
  { id: 2, name: 'Radiology & Imaging', code: 'RAD', icon: '📡' },
  { id: 3, name: 'Operation Theater Tech', code: 'OTT', icon: '🏥' },
  { id: 4, name: 'Pharmacy Technician', code: 'PHR', icon: '💊' },
  { id: 5, name: 'Community Health', code: 'CH', icon: '🌍' },
  { id: 6, name: 'Dental Hygiene', code: 'DEN', icon: '🦷' },
  { id: 7, name: 'Physiotherapy', code: 'PHY', icon: '🦵' }
] as const

// ==================== COURSE DURATIONS ====================

export const COURSE_DURATIONS = [
  { value: '1', label: '1 Year' },
  { value: '2', label: '2 Years' },
  { value: '3', label: '3 Years' },
  { value: '4', label: '4 Years' }
] as const

// ==================== PAGINATION ====================

export const DEFAULT_PAGE_SIZE = 10
export const PAGE_SIZE_OPTIONS = [5, 10, 25, 50, 100] as const

// ==================== DATE FORMATS ====================

export const DATE_FORMATS = {
  DISPLAY: 'MMM DD, YYYY',
  DISPLAY_TIME: 'MMM DD, YYYY h:mm A',
  INPUT: 'YYYY-MM-DD',
  INPUT_TIME: 'YYYY-MM-DDTHH:mm',
  API: 'YYYY-MM-DDTHH:mm:ss.SSSZ',
  TIME: 'h:mm A',
  DAY: 'dddd',
  MONTH: 'MMMM YYYY'
} as const

// ==================== STORAGE KEYS ====================

export const STORAGE_KEYS = {
  THEME: 'app_theme',
  LANGUAGE: 'app_language',
  AUTH_TOKEN: 'auth_token',
  USER: 'auth_user',
  SESSION: 'auth_session',
  REMEMBER_ME: 'auth_remember',
  SETTINGS: 'app_settings'
} as const

// ==================== THEME ====================

export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system'
} as const

export type Theme = typeof THEMES[keyof typeof THEMES]

// ==================== ANIMATIONS ====================

export const ANIMATIONS = {
  DURATION: {
    FAST: 150,
    NORMAL: 300,
    SLOW: 500
  },
  EASING: {
    LINEAR: 'linear',
    EASE: 'ease',
    EASE_IN: 'ease-in',
    EASE_OUT: 'ease-out',
    EASE_IN_OUT: 'ease-in-out'
  }
} as const

// ==================== BREAKPOINTS ====================

export const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536
} as const

// ==================== HTTP STATUS CODES ====================

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504
} as const

// ==================== ERROR MESSAGES ====================

export const ERROR_MESSAGES = {
  GENERIC: 'Something went wrong. Please try again.',
  NETWORK: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION: 'Please check your input and try again.',
  SERVER: 'Server error. Please try again later.',
  TIMEOUT: 'Request timed out. Please try again.',
  OFFLINE: 'You are offline. Please check your internet connection.'
} as const

// ==================== SUCCESS MESSAGES ====================

export const SUCCESS_MESSAGES = {
  LOGIN: 'Login successful!',
  LOGOUT: 'Logout successful!',
  REGISTER: 'Registration successful!',
  CREATE: 'Created successfully!',
  UPDATE: 'Updated successfully!',
  DELETE: 'Deleted successfully!',
  SAVE: 'Saved successfully!',
  UPLOAD: 'Uploaded successfully!',
  DOWNLOAD: 'Downloaded successfully!'
} as const

// ==================== VALIDATION RULES ====================

export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
  EMAIL_MAX_LENGTH: 255,
  PHONE_REGEX: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  URL_REGEX: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
} as const

// ==================== FILE UPLOAD ====================

export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: {
    image: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    document: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    video: ['video/mp4', 'video/webm', 'video/ogg']
  },
  MAX_FILES: 10
} as const

// ==================== NOTIFICATION TYPES ====================

export const NOTIFICATION_TYPES = {
  TASK: 'task',
  PROJECT: 'project',
  COMMENT: 'comment',
  MENTION: 'mention',
  DEADLINE: 'deadline',
  SYSTEM: 'system'
} as const

export type NotificationType = typeof NOTIFICATION_TYPES[keyof typeof NOTIFICATION_TYPES]

// ==================== ACTIVITY TYPES ====================

export const ACTIVITY_TYPES = {
  CREATE: 'created',
  UPDATE: 'updated',
  DELETE: 'deleted',
  COMPLETE: 'completed',
  ASSIGN: 'assigned',
  COMMENT: 'commented',
  UPLOAD: 'uploaded',
  DOWNLOAD: 'downloaded'
} as const

// ==================== CHART COLORS ====================

export const CHART_COLORS = {
  primary: ['#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE', '#DBEAFE'],
  success: ['#10B981', '#34D399', '#6EE7B7', '#A7F3D0', '#D1FAE5'],
  warning: ['#F59E0B', '#FBBF24', '#FCD34D', '#FDE68A', '#FEF3C7'],
  danger: ['#EF4444', '#F87171', '#FCA5A5', '#FECACA', '#FEE2E2'],
  purple: ['#8B5CF6', '#A78BFA', '#C4B5FD', '#DDD6FE', '#EDE9FE'],
  pink: ['#EC4899', '#F472B6', '#F9A8D4', '#FBCFE8', '#FCE7F3']
} as const

// ==================== SORT OPTIONS ====================

export const SORT_OPTIONS = {
  ASC: 'asc',
  DESC: 'desc'
} as const

export type SortOrder = typeof SORT_OPTIONS[keyof typeof SORT_OPTIONS]

// ==================== TIME RANGES ====================

export const TIME_RANGES = {
  TODAY: 'today',
  YESTERDAY: 'yesterday',
  THIS_WEEK: 'this_week',
  LAST_WEEK: 'last_week',
  THIS_MONTH: 'this_month',
  LAST_MONTH: 'last_month',
  THIS_YEAR: 'this_year',
  LAST_YEAR: 'last_year',
  ALL: 'all'
} as const

export type TimeRange = typeof TIME_RANGES[keyof typeof TIME_RANGES]

// ==================== EXPORT ====================

export default {
  APP_NAME,
  APP_SHORT_NAME,
  APP_VERSION,
  ROUTES,
  DASHBOARD_ROUTES,
  USER_ROLES,
  PROJECT_STATUS,
  PROJECT_PRIORITY,
  TASK_STATUS,
  TASK_PRIORITY,
  DEPARTMENTS,
  DEFAULT_PAGE_SIZE,
  STORAGE_KEYS,
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  VALIDATION,
  BREAKPOINTS
}