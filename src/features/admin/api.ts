import { createEffect } from 'effector'
import { api } from '@shared/api/base'

export interface SystemOverview {
  activeUsers: number
  tasksInSystem: number
  aiSuccessRate: number
  systemHealth: 'operational' | 'degraded' | 'down'
}

export interface AIPerformance {
  accuracy: number
  falsePositiveRate: number
  falseNegativeRate: number
  learningProgress: number
  modelVersion: string
}

export interface DeveloperPool {
  totalDevelopers: number
  availableDevelopers: number
  averageRating: number
  skillGaps: Array<{
    skill: string
    demand: number
    supply: number
  }>
}

export interface FinancialReport {
  totalRevenue: number
  monthlyRevenue: number
  pendingPayouts: number
  completedPayouts: number
}

// Effects for admin operations
export const getSystemOverviewFx = createEffect<void, SystemOverview>(
  async () => {
    const response = await api.get<SystemOverview>('/admin/system-overview')
    return response.data
  }
)

export const getAIPerformanceFx = createEffect<void, AIPerformance>(
  async () => {
    const response = await api.get<AIPerformance>('/admin/ai-performance')
    return response.data
  }
)

export const getDeveloperPoolFx = createEffect<void, DeveloperPool>(
  async () => {
    const response = await api.get<DeveloperPool>('/admin/developer-pool')
    return response.data
  }
)

export const getFinancialReportFx = createEffect<void, FinancialReport>(
  async () => {
    const response = await api.get<FinancialReport>('/admin/financial-report')
    return response.data
  }
)

export const updateModelVersionFx = createEffect<string, void>(
  async (version) => {
    await api.put('/admin/ai-model', { version })
  }
)

export const generateReportFx = createEffect<{ type: string; period: string }, Blob>(
  async ({ type, period }) => {
    const response = await api.get(`/admin/reports/${type}`, { 
      params: { period },
      responseType: 'blob'
    })
    return response.data
  }
)
