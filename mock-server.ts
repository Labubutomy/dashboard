import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import rateLimit from 'express-rate-limit'

const app = express()
const PORT = process.env.MOCK_SERVER_PORT || 3001
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-key'

// Middleware
app.use(cors())
app.use(express.json())

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
})
app.use(limiter)

// Mock data
const users = [
  {
    id: '1',
    email: 'admin@devmatch.com',
    name: 'Admin User',
    role: 'admin',
    password: 'admin123',
    avatar: null,
    bio: 'System Administrator',
    location: 'San Francisco, CA',
    website: 'https://devmatch.com',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    email: 'customer@devmatch.com',
    name: 'John Customer',
    role: 'customer',
    password: 'customer123',
    avatar: null,
    bio: 'Looking for quality developers',
    location: 'New York, NY',
    website: 'https://mycompany.com',
    createdAt: '2024-01-02T00:00:00Z',
  },
  {
    id: '3',
    email: 'developer@devmatch.com',
    name: 'Jane Developer',
    role: 'developer',
    password: 'developer123',
    avatar: null,
    bio: 'Full-stack developer with 5+ years experience',
    location: 'London, UK',
    website: 'https://jane-dev.com',
    createdAt: '2024-01-03T00:00:00Z',
  },
]

const tasks = [
  {
    id: '1',
    title: 'Create authentication service',
    description:
      'Build a secure authentication service using JWT tokens with refresh token support',
    status: 'todo',
    priority: 'high',
    assignee: null,
    progress: 0,
    timeRemaining: '3 days',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    tags: ['backend', 'security', 'nodejs'],
    requirements: ['JWT implementation', 'Refresh tokens', 'Password hashing'],
    solution: null,
    validation: null,
    feedback: null,
  },
  {
    id: '2',
    title: 'Fix responsive layout issues',
    description: 'Fix mobile responsiveness issues on the dashboard page',
    status: 'ai-processing',
    priority: 'medium',
    assignee: null,
    progress: 0,
    timeRemaining: '2 days',
    createdAt: '2024-01-14T14:30:00Z',
    updatedAt: '2024-01-14T14:30:00Z',
    tags: ['frontend', 'css', 'responsive'],
    requirements: ['Mobile-first design', 'Cross-browser compatibility'],
    solution: null,
    validation: null,
    feedback: null,
  },
  {
    id: '3',
    title: 'Add unit tests for API endpoints',
    description: 'Write comprehensive unit tests for all API endpoints',
    status: 'in-progress',
    priority: 'high',
    assignee: '3',
    progress: 60,
    timeRemaining: '1 day',
    createdAt: '2024-01-13T09:15:00Z',
    updatedAt: '2024-01-15T16:45:00Z',
    tags: ['testing', 'backend', 'jest'],
    requirements: ['100% coverage', 'Mock external services'],
    solution: null,
    validation: {
      unitTests: { passed: 45, total: 75 },
      eslint: { errors: 0 },
      coverage: 85,
      typescript: { errors: 0 },
      security: { vulnerabilities: 0 },
    },
    feedback: null,
  },
]

const notifications = [
  {
    id: '1',
    type: 'task',
    title: 'New task assigned',
    message: 'You have been assigned to "Add unit tests for API endpoints"',
    read: false,
    createdAt: '2024-01-15T16:45:00Z',
    data: { taskId: '3' },
  },
  {
    id: '2',
    type: 'payment',
    title: 'Payment received',
    message: 'Payment of $500 has been received for task completion',
    read: false,
    createdAt: '2024-01-15T14:20:00Z',
    data: { amount: 500, taskId: '1' },
  },
  {
    id: '3',
    type: 'system',
    title: 'System maintenance',
    message: 'Scheduled maintenance will occur tonight from 2-4 AM UTC',
    read: true,
    createdAt: '2024-01-15T10:00:00Z',
    data: {},
  },
]

const paymentMethods = [
  {
    id: '1',
    type: 'card',
    last4: '4242',
    brand: 'Visa',
    isDefault: true,
  },
  {
    id: '2',
    type: 'card',
    last4: '5555',
    brand: 'Mastercard',
    isDefault: false,
  },
]

const transactions = [
  {
    id: 'TXN-001',
    amount: 500,
    currency: 'USD',
    status: 'completed',
    description: 'Payment for task completion',
    createdAt: '2024-01-15T14:20:00Z',
    taskId: '1',
  },
  {
    id: 'TXN-002',
    amount: 300,
    currency: 'USD',
    status: 'pending',
    description: 'Payment for task #2',
    createdAt: '2024-01-15T16:30:00Z',
    taskId: '2',
  },
]

// JWT middleware
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({ error: 'Access token required' })
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' })
    }
    req.user = user
    next()
  })
}

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body

  const user = users.find(u => u.email === email && u.password === password)
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' })
  }

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, {
    expiresIn: '24h',
  })

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
  })
})

app.post('/api/auth/register', (req, res) => {
  const { email, password, name } = req.body

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'User already exists' })
  }

  const newUser = {
    id: String(users.length + 1),
    email,
    name: name || email.split('@')[0],
    role: 'customer' as const,
    password,
    avatar: null,
    bio: '',
    location: '',
    website: '',
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)

  const token = jwt.sign({ id: newUser.id, email: newUser.email, role: newUser.role }, JWT_SECRET, {
    expiresIn: '24h',
  })

  res.json({
    token,
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
    },
  })
})

app.post('/api/auth/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' })
})

app.get('/api/auth/profile', authenticateToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id)
  if (!user) {
    return res.status(404).json({ error: 'User not found' })
  }

  res.json({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    avatar: user.avatar,
    bio: user.bio,
    location: user.location,
    website: user.website,
    createdAt: user.createdAt,
  })
})

app.put('/api/auth/profile', authenticateToken, (req, res) => {
  const userIndex = users.findIndex(u => u.id === req.user.id)
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' })
  }

  users[userIndex] = { ...users[userIndex], ...req.body }
  const updatedUser = users[userIndex]

  res.json({
    id: updatedUser.id,
    email: updatedUser.email,
    name: updatedUser.name,
    role: updatedUser.role,
    avatar: updatedUser.avatar,
    bio: updatedUser.bio,
    location: updatedUser.location,
    website: updatedUser.website,
    createdAt: updatedUser.createdAt,
  })
})

// Task routes
app.get('/api/tasks', authenticateToken, (req, res) => {
  const { status, assignee } = req.query
  let filteredTasks = tasks

  if (status) {
    filteredTasks = filteredTasks.filter(t => t.status === status)
  }
  if (assignee) {
    filteredTasks = filteredTasks.filter(t => t.assignee === assignee)
  }

  res.json(filteredTasks)
})

app.get('/api/tasks/:id', authenticateToken, (req, res) => {
  const task = tasks.find(t => t.id === req.params.id)
  if (!task) {
    return res.status(404).json({ error: 'Task not found' })
  }
  res.json(task)
})

app.post('/api/tasks', authenticateToken, (req, res) => {
  const newTask = {
    id: String(tasks.length + 1),
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  tasks.push(newTask)
  res.json(newTask)
})

app.put('/api/tasks/:id', authenticateToken, (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === req.params.id)
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' })
  }

  tasks[taskIndex] = { ...tasks[taskIndex], ...req.body, updatedAt: new Date().toISOString() }
  res.json(tasks[taskIndex])
})

app.delete('/api/tasks/:id', authenticateToken, (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === req.params.id)
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' })
  }

  tasks.splice(taskIndex, 1)
  res.json({ message: 'Task deleted successfully' })
})

app.get('/api/tasks/stats', authenticateToken, (req, res) => {
  const totalTasks = tasks.length
  const aiCompleted = tasks.filter(t => t.status === 'ai-processing').length
  const inProgress = tasks.filter(t => t.status === 'in-progress').length
  const successRate = '95%'

  res.json({ totalTasks, aiCompleted, inProgress, successRate })
})

app.post('/api/tasks/:id/solution', authenticateToken, (req, res) => {
  const { solution } = req.body
  const taskIndex = tasks.findIndex(t => t.id === req.params.id)
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' })
  }

  tasks[taskIndex].solution = solution
  tasks[taskIndex].status = 'review'
  res.json({ message: 'Solution submitted successfully' })
})

app.post('/api/tasks/:id/feedback', authenticateToken, (req, res) => {
  const { rating, comment } = req.body
  const taskIndex = tasks.findIndex(t => t.id === req.params.id)
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' })
  }

  tasks[taskIndex].feedback = {
    rating,
    comment,
    createdAt: new Date().toISOString(),
  }
  res.json({ message: 'Feedback submitted successfully' })
})

// Notification routes
app.get('/api/notifications', authenticateToken, (req, res) => {
  const { type, read } = req.query
  let filteredNotifications = notifications

  if (type) {
    filteredNotifications = filteredNotifications.filter(n => n.type === type)
  }
  if (read !== undefined) {
    filteredNotifications = filteredNotifications.filter(n => n.read === (read === 'true'))
  }

  res.json(filteredNotifications)
})

app.put('/api/notifications/:id/read', authenticateToken, (req, res) => {
  const notificationIndex = notifications.findIndex(n => n.id === req.params.id)
  if (notificationIndex === -1) {
    return res.status(404).json({ error: 'Notification not found' })
  }

  notifications[notificationIndex].read = true
  res.json({ message: 'Notification marked as read' })
})

app.put('/api/notifications/read-all', authenticateToken, (req, res) => {
  notifications.forEach(n => (n.read = true))
  res.json({ message: 'All notifications marked as read' })
})

app.delete('/api/notifications/:id', authenticateToken, (req, res) => {
  const notificationIndex = notifications.findIndex(n => n.id === req.params.id)
  if (notificationIndex === -1) {
    return res.status(404).json({ error: 'Notification not found' })
  }

  notifications.splice(notificationIndex, 1)
  res.json({ message: 'Notification deleted successfully' })
})

app.get('/api/notifications/preferences', authenticateToken, (req, res) => {
  res.json({
    email: true,
    push: true,
    sms: false,
    quietHours: {
      enabled: false,
      start: '22:00',
      end: '08:00',
    },
  })
})

app.put('/api/notifications/preferences', authenticateToken, (req, res) => {
  res.json(req.body)
})

// Billing routes
app.get('/api/billing/payment-methods', authenticateToken, (req, res) => {
  res.json(paymentMethods)
})

app.post('/api/billing/payment-methods', authenticateToken, (req, res) => {
  const newMethod = {
    id: String(paymentMethods.length + 1),
    ...req.body,
  }
  paymentMethods.push(newMethod)
  res.json(newMethod)
})

app.put('/api/billing/payment-methods/:id/default', authenticateToken, (req, res) => {
  paymentMethods.forEach(m => (m.isDefault = m.id === req.params.id))
  res.json({ message: 'Default payment method updated' })
})

app.delete('/api/billing/payment-methods/:id', authenticateToken, (req, res) => {
  const methodIndex = paymentMethods.findIndex(m => m.id === req.params.id)
  if (methodIndex === -1) {
    return res.status(404).json({ error: 'Payment method not found' })
  }

  paymentMethods.splice(methodIndex, 1)
  res.json({ message: 'Payment method deleted successfully' })
})

app.get('/api/billing/transactions', authenticateToken, (req, res) => {
  res.json(transactions)
})

app.get('/api/billing/invoices', authenticateToken, (req, res) => {
  res.json([])
})

app.post('/api/billing/payments', authenticateToken, (req, res) => {
  res.json({ message: 'Payment processed successfully' })
})

// Admin routes
app.get('/api/admin/system-overview', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' })
  }

  res.json({
    activeUsers: 150,
    tasksInSystem: 45,
    aiSuccessRate: 95,
    systemHealth: 'operational',
  })
})

app.get('/api/admin/ai-performance', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' })
  }

  res.json({
    accuracy: 92,
    falsePositiveRate: 3,
    falseNegativeRate: 5,
    learningProgress: 78,
    modelVersion: 'v2.1.0',
  })
})

app.get('/api/admin/developer-pool', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' })
  }

  res.json({
    totalDevelopers: 250,
    availableDevelopers: 45,
    averageRating: 4.2,
    skillGaps: [
      { skill: 'React', demand: 80, supply: 60 },
      { skill: 'Node.js', demand: 70, supply: 50 },
      { skill: 'Python', demand: 90, supply: 40 },
    ],
  })
})

app.get('/api/admin/financial-report', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' })
  }

  res.json({
    totalRevenue: 125000,
    monthlyRevenue: 15000,
    pendingPayouts: 5000,
    completedPayouts: 120000,
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Mock server running on port ${PORT}`)
  console.log(`📝 Available endpoints:`)
  console.log(`   POST /api/auth/login`)
  console.log(`   POST /api/auth/register`)
  console.log(`   GET  /api/auth/profile`)
  console.log(`   GET  /api/tasks`)
  console.log(`   GET  /api/notifications`)
  console.log(`   GET  /api/billing/payment-methods`)
  console.log(`   GET  /api/admin/system-overview`)
  console.log(`\n🔑 Test credentials:`)
  console.log(`   Admin: admin@devmatch.com / admin123`)
  console.log(`   Customer: customer@devmatch.com / customer123`)
  console.log(`   Developer: developer@devmatch.com / developer123`)
})

export default app
