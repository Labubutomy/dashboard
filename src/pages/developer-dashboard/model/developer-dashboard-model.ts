import { createStore, createEvent } from 'effector'

export interface Skill {
  name: string
  level: number
  category: 'frontend' | 'backend' | 'devops' | 'ai-ml'
}

export interface AvailableTask {
  id: string
  title: string
  description: string
  matchPercentage: number
  price: number
  estimatedTime: string
  technologies: string[]
  priority: 'low' | 'medium' | 'high'
  createdAt: string
}

export interface MyTask {
  id: string
  title: string
  status: 'assigned' | 'in-progress' | 'validation' | 'completed'
  progress: number
  timeRemaining: string
  deadline: string
  price: number
}

export interface DeveloperStats {
  tasksCompleted: number
  averageRating: number
  acceptanceRate: number
  totalEarned: number
}

export const skillsLoaded = createEvent<Skill[]>()
export const availableTasksLoaded = createEvent<AvailableTask[]>()
export const myTasksLoaded = createEvent<MyTask[]>()
export const statsLoaded = createEvent<DeveloperStats>()
export const taskClaimed = createEvent<string>()
export const solutionSubmitted = createEvent<{ taskId: string; solution: string }>()

export const $skills = createStore<Skill[]>([])
export const $availableTasks = createStore<AvailableTask[]>([])
export const $myTasks = createStore<MyTask[]>([])
export const $stats = createStore<DeveloperStats>({
  tasksCompleted: 0,
  averageRating: 0,
  acceptanceRate: 0,
  totalEarned: 0,
})
export const $isLoading = createStore(false)

$skills.on(skillsLoaded, (_, skills) => skills)
$availableTasks.on(availableTasksLoaded, (_, tasks) => tasks)
$myTasks.on(myTasksLoaded, (_, tasks) => tasks)
$stats.on(statsLoaded, (_, stats) => stats)

export const developerDashboardModel = {
  $skills,
  $availableTasks,
  $myTasks,
  $stats,
  $isLoading,
  skillsLoaded,
  availableTasksLoaded,
  myTasksLoaded,
  statsLoaded,
  taskClaimed,
  solutionSubmitted,
}
