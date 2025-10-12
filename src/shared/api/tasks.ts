import { api } from './base'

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

export const tasksApi = {
  getTasks: (params?: { status?: string; assignee?: string }) =>
    api.get<Task[]>('/tasks', { params }),
  
  getTask: (id: string) =>
    api.get<Task>(`/tasks/${id}`),
  
  createTask: (data: CreateTaskRequest) =>
    api.post<Task>('/tasks', data),
  
  updateTask: (id: string, data: Partial<Task>) =>
    api.put<Task>(`/tasks/${id}`, data),
  
  deleteTask: (id: string) =>
    api.delete(`/tasks/${id}`),
  
  getTaskStats: () =>
    api.get<TaskStats>('/tasks/stats'),
  
  submitSolution: (id: string, solution: string) =>
    api.post(`/tasks/${id}/solution`, { solution }),
  
  submitFeedback: (id: string, rating: number, comment: string) =>
    api.post(`/tasks/${id}/feedback`, { rating, comment }),
}
