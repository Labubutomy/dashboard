import { createEffect } from 'effector'
import { api } from '@shared/api/base'

export interface Task {
  id: string
  title: string
  description: string
  status: 'todo' | 'ai-processing' | 'in-progress' | 'review' | 'completed' | 'paid'
  priority: 'low' | 'medium' | 'high'
  assignee?: string
  progress: number
  timeRemaining?: string
  createdAt: string
  updatedAt: string
  tags: string[]
  requirements: string[]
  solution?: string
  validation?: {
    unitTests: { passed: number; total: number }
    eslint: { errors: number }
    coverage: number
    typescript: { errors: number }
    security: { vulnerabilities: number }
  }
  feedback?: {
    rating: number
    comment: string
    createdAt: string
  }
}

export interface CreateTaskRequest {
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
  tags: string[]
  requirements: string[]
}

export interface TaskStats {
  totalTasks: number
  aiCompleted: number
  inProgress: number
  successRate: string
}

// Effects for task operations
export const getTasksFx = createEffect<{ status?: string; assignee?: string }, Task[]>(
  async (params) => {
    const response = await api.get<Task[]>('/tasks', { params })
    return response.data
  }
)

export const getTaskFx = createEffect<string, Task>(
  async (id) => {
    const response = await api.get<Task>(`/tasks/${id}`)
    return response.data
  }
)

export const createTaskFx = createEffect<CreateTaskRequest, Task>(
  async (data) => {
    const response = await api.post<Task>('/tasks', data)
    return response.data
  }
)

export const updateTaskFx = createEffect<{ id: string; data: Partial<Task> }, Task>(
  async ({ id, data }) => {
    const response = await api.put<Task>(`/tasks/${id}`, data)
    return response.data
  }
)

export const deleteTaskFx = createEffect<string, void>(
  async (id) => {
    await api.delete(`/tasks/${id}`)
  }
)

export const getTaskStatsFx = createEffect<void, TaskStats>(
  async () => {
    const response = await api.get<TaskStats>('/tasks/stats')
    return response.data
  }
)

export const submitSolutionFx = createEffect<{ id: string; solution: string }, void>(
  async ({ id, solution }) => {
    await api.post(`/tasks/${id}/solution`, { solution })
  }
)

export const submitFeedbackFx = createEffect<{ id: string; rating: number; comment: string }, void>(
  async ({ id, rating, comment }) => {
    await api.post(`/tasks/${id}/feedback`, { rating, comment })
  }
)
