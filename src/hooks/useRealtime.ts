'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

interface Message {
  id: string
  type: 'task' | 'project' | 'comment' | 'notification' | 'system'
  action: 'created' | 'updated' | 'deleted' | 'assigned' | 'completed'
  data: any
  userId?: number
  userName?: string
  timestamp: string
  read: boolean
}

interface ConnectionStatus {
  connected: boolean
  reconnectAttempt: number
  lastPing?: number
  lastPong?: number
}

interface RealtimeOptions {
  autoConnect?: boolean
  reconnectInterval?: number
  maxReconnectAttempts?: number
  heartbeatInterval?: number
}

interface UseRealtimeReturn {
  // State
  messages: Message[]
  unreadCount: number
  connectionStatus: ConnectionStatus
  isConnected: boolean

  // Connection
  connect: () => void
  disconnect: () => void
  reconnect: () => void

  // Messaging
  sendMessage: (message: Partial<Message>) => void
  subscribe: (type: string, callback: (message: Message) => void) => () => void
  unsubscribe: (type: string) => void

  // Notifications
  markAsRead: (messageId: string) => void
  markAllAsRead: () => void
  clearMessages: () => void

  // Typing indicators
  sendTyping: (isTyping: boolean, userId?: number) => void
  typingUsers: Map<number, boolean>

  // Presence
  updatePresence: (status: 'online' | 'away' | 'offline') => void
  userPresence: Map<number, { status: string; lastSeen: string }>
}

// Generate unique ID
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

export default function useRealtime(options: RealtimeOptions = {}): UseRealtimeReturn {
  const {
    autoConnect = true,
    reconnectInterval = 3000,
    maxReconnectAttempts = 5,
    heartbeatInterval = 30000
  } = options

  // State
  const [messages, setMessages] = useState<Message[]>([])
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>({
    connected: false,
    reconnectAttempt: 0
  })
  const [typingUsers, setTypingUsers] = useState<Map<number, boolean>>(new Map())
  const [userPresence, setUserPresence] = useState<Map<number, { status: string; lastSeen: string }>>(new Map())

  // Refs
  const heartbeatRef = useRef<NodeJS.Timeout | null>(null)
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const mockMessagesRef = useRef<NodeJS.Timeout | null>(null)
  const subscribersRef = useRef<Map<string, ((message: Message) => void)[]>>(new Map())
  const userIdRef = useRef<number>(Math.floor(Math.random() * 1000))

  // Unread count
  const unreadCount = messages.filter(m => !m.read).length

  // Start mock messages for demo
  const startMockMessages = useCallback(() => {
    if (mockMessagesRef.current) {
      clearInterval(mockMessagesRef.current)
    }

    const mockMessages = [
      {
        type: 'task' as const,
        action: 'assigned' as const,
        data: { taskId: 123, title: 'Design Database Schema' },
        userName: 'Dr. Muhammad Ali'
      },
      {
        type: 'project' as const,
        action: 'updated' as const,
        data: { projectId: 1, progress: 65 },
        userName: 'System'
      },
      {
        type: 'comment' as const,
        action: 'created' as const,
        data: { taskId: 2, comment: 'Great work!' },
        userName: 'Sara Khan'
      },
      {
        type: 'notification' as const,
        action: 'created' as const,
        data: { text: 'Deadline approaching' },
        userName: 'System'
      }
    ]

    let index = 0
    mockMessagesRef.current = setInterval(() => {
      if (!connectionStatus.connected) {
        return
      }

      const mock = mockMessages[index % mockMessages.length]
      sendMessage(mock)
      index++
    }, 15000) // Every 15 seconds
  }, [connectionStatus.connected, ])

  // Simulate WebSocket connection
  const connect = useCallback(() => {
    if (connectionStatus.connected) return

    console.log('Connecting to real-time server...')
    
    // Simulate connection delay
    setTimeout(() => {
      setConnectionStatus({
        connected: true,
        reconnectAttempt: 0,
        lastPing: Date.now()
      })

      // Send welcome message
      const welcomeMessage: Message = {
        id: generateId(),
        type: 'system',
        action: 'created',
        data: { text: 'Connected to real-time server' },
        timestamp: new Date().toISOString(),
        read: false
      }

      setMessages(prev => [welcomeMessage, ...prev])

      // Start heartbeat
      heartbeatRef.current = setInterval(() => {
        setConnectionStatus(prev => ({
          ...prev,
          lastPing: Date.now()
        }))
      }, heartbeatInterval)

      // Simulate incoming messages
      startMockMessages()

    }, 1000)

  }, [connectionStatus.connected, heartbeatInterval, startMockMessages])

  // Disconnect
  const disconnect = useCallback(() => {
    console.log('Disconnecting from real-time server...')

    setConnectionStatus({
      connected: false,
      reconnectAttempt: 0
    })

    // Clear intervals
    if (heartbeatRef.current) {
      clearInterval(heartbeatRef.current)
      heartbeatRef.current = null
    }
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current)
      reconnectTimeoutRef.current = null
    }
    if (mockMessagesRef.current) {
      clearInterval(mockMessagesRef.current)
      mockMessagesRef.current = null
    }

    // Clear typing indicators
    setTypingUsers(new Map())

  }, [])

  // Reconnect
  const reconnect = useCallback(() => {
    if (connectionStatus.reconnectAttempt >= maxReconnectAttempts) {
      console.log('Max reconnection attempts reached')
      return
    }

    setConnectionStatus(prev => ({
      ...prev,
      reconnectAttempt: prev.reconnectAttempt + 1
    }))

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current)
    }

    reconnectTimeoutRef.current = setTimeout(() => {
      connect()
    }, reconnectInterval)

  }, [connectionStatus.reconnectAttempt, maxReconnectAttempts, reconnectInterval, connect])

  // Send message
  const sendMessage = useCallback((message: Partial<Message>) => {
    if (!connectionStatus.connected) {
      console.warn('Cannot send message: not connected')
      return
    }

    const newMessage: Message = {
      id: generateId(),
      type: message.type || 'notification',
      action: message.action || 'created',
      data: message.data || {},
      userId: message.userId || userIdRef.current,
      userName: message.userName || `User ${userIdRef.current}`,
      timestamp: new Date().toISOString(),
      read: false
    }

    setMessages(prev => [newMessage, ...prev])

    // Simulate echo response for certain message types
    if (message.type === 'task') {
      setTimeout(() => {
        const response: Message = {
          id: generateId(),
          type: 'system',
          action: 'updated',
          data: { text: 'Task acknowledged' },
          timestamp: new Date().toISOString(),
          read: false
        }
        setMessages(prev => [response, ...prev])
      }, 500)
    }

  }, [connectionStatus.connected])

  // Subscribe to message types
  const subscribe = useCallback((type: string, callback: (message: Message) => void) => {
    const subscribers = subscribersRef.current.get(type) || []
    subscribers.push(callback)
    subscribersRef.current.set(type, subscribers)

    return () => {
      const current = subscribersRef.current.get(type) || []
      subscribersRef.current.set(type, current.filter(cb => cb !== callback))
    }
  }, [])

  // Unsubscribe from message type
  const unsubscribe = useCallback((type: string) => {
    subscribersRef.current.delete(type)
  }, [])

  // Mark message as read
  const markAsRead = useCallback((messageId: string) => {
    setMessages(prev =>
      prev.map(m =>
        m.id === messageId ? { ...m, read: true } : m
      )
    )
  }, [])

  // Mark all messages as read
  const markAllAsRead = useCallback(() => {
    setMessages(prev =>
      prev.map(m => ({ ...m, read: true }))
    )
  }, [])

  // Clear all messages
  const clearMessages = useCallback(() => {
    setMessages([])
  }, [])

  // Send typing indicator
  const sendTyping = useCallback((isTyping: boolean, userId?: number) => {
    const id = userId || userIdRef.current
    setTypingUsers(prev => {
      const newMap = new Map(prev)
      newMap.set(id, isTyping)
      return newMap
    })

    // Auto-clear after 3 seconds
    if (isTyping) {
      setTimeout(() => {
        setTypingUsers(prev => {
          const newMap = new Map(prev)
          newMap.set(id, false)
          return newMap
        })
      }, 3000)
    }
  }, [])

  // Update presence
  const updatePresence = useCallback((status: 'online' | 'away' | 'offline') => {
    setUserPresence(prev => {
      const newMap = new Map(prev)
      newMap.set(userIdRef.current, {
        status,
        lastSeen: new Date().toISOString()
      })
      return newMap
    })
  }, [])

  // Auto-connect on mount
  useEffect(() => {
    if (autoConnect) {
      connect()
    }

    return () => {
      disconnect()
    }
  }, [autoConnect, connect, disconnect])

  // Handle connection loss simulation
  useEffect(() => {
    if (!connectionStatus.connected) return

    const timeout = setTimeout(() => {
      // Simulate random disconnection
      if (Math.random() > 0.7) {
        console.log('Connection lost, reconnecting...')
        setConnectionStatus(prev => ({ ...prev, connected: false }))
        reconnect()
      }
    }, 60000) // Check every minute

    return () => clearTimeout(timeout)
  }, [connectionStatus.connected, reconnect])

  // Notify subscribers of new messages
  useEffect(() => {
    const lastMessage = messages[0]
    if (!lastMessage) return

    const subscribers = subscribersRef.current.get(lastMessage.type) || []
    subscribers.forEach(callback => callback(lastMessage))

  }, [messages])

  return {
    // State
    messages,
    unreadCount,
    connectionStatus,
    isConnected: connectionStatus.connected,

    // Connection
    connect,
    disconnect,
    reconnect,

    // Messaging
    sendMessage,
    subscribe,
    unsubscribe,

    // Notifications
    markAsRead,
    markAllAsRead,
    clearMessages,

    // Typing indicators
    sendTyping,
    typingUsers,

    // Presence
    updatePresence,
    userPresence
  }
}

// Hook for task-specific real-time updates
export function useTaskRealtime(taskId: number) {
  const realtime = useRealtime()
  const [taskMessages, setTaskMessages] = useState<Message[]>([])

  useEffect(() => {
    const unsubscribe = realtime.subscribe('task', (message) => {
      if (message.data?.taskId === taskId) {
        setTaskMessages(prev => [message, ...prev])
      }
    })

    return unsubscribe
  }, [realtime, taskId])

  return {
    ...realtime,
    taskMessages
  }
}

// Hook for project-specific real-time updates
export function useProjectRealtime(projectId: number) {
  const realtime = useRealtime()
  const [projectMessages, setProjectMessages] = useState<Message[]>([])

  useEffect(() => {
    const unsubscribe = realtime.subscribe('project', (message) => {
      if (message.data?.projectId === projectId) {
        setProjectMessages(prev => [message, ...prev])
      }
    })

    return unsubscribe
  }, [realtime, projectId])

  return {
    ...realtime,
    projectMessages
  }
}

// Hook for notifications
export function useNotifications() {
  const realtime = useRealtime()
  const [notifications, setNotifications] = useState<Message[]>([])

  useEffect(() => {
    const unsubscribe = realtime.subscribe('notification', (message) => {
      setNotifications(prev => [message, ...prev])
    })

    return unsubscribe
  }, [realtime])

  return {
    ...realtime,
    notifications,
    unreadNotifications: notifications.filter(n => !n.read).length
  }
}