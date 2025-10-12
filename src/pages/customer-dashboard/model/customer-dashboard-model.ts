import { createStore, createEvent } from 'effector'

export interface Task {
  id: string
  title: string
  status: 'todo' | 'ai-processing' | 'in-progress' | 'review' | 'completed' | 'paid'
  priority: 'low' | 'medium' | 'high'
  assignee: string
  progress: number
  timeRemaining: string
  createdAt: string
}

export interface DashboardStats {
  totalTasks: number
  aiCompleted: number
  inProgress: number
  successRate: string
}

export const tasksLoaded = createEvent<Task[]>()
export const statsLoaded = createEvent<DashboardStats>()
export const taskCreated = createEvent<Partial<Task>>()
export const taskStatusChanged = createEvent<{ id: string; status: Task['status'] }>()

export const $tasks = createStore<Task[]>([])
export const $stats = createStore<DashboardStats>({
  totalTasks: 0,
  aiCompleted: 0,
  inProgress: 0,
  successRate: '0%',
})
export const $isLoading = createStore(false)

$tasks.on(tasksLoaded, (_, tasks) => tasks)
$stats.on(statsLoaded, (_, stats) => stats)

export const customerDashboardModel = {
  $tasks,
  $stats,
  $isLoading,
  tasksLoaded,
  statsLoaded,
  taskCreated,
  taskStatusChanged,
}
