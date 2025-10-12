import { createEffect } from 'effector'
import { api } from '@shared/api/base'

export interface Notification {
  id: string
  type: 'task' | 'payment' | 'system'
  title: string
  message: string
  read: boolean
  createdAt: string
  data?: Record<string, any>
}

export interface NotificationPreferences {
  email: boolean
  push: boolean
  sms: boolean
  quietHours: {
    enabled: boolean
    start: string
    end: string
  }
}

// Effects for notification operations
export const getNotificationsFx = createEffect<{ type?: string; read?: boolean }, Notification[]>(
  async (params) => {
    const response = await api.get<Notification[]>('/notifications', { params })
    return response.data
  }
)

export const markAsReadFx = createEffect<string, void>(
  async (id) => {
    await api.put(`/notifications/${id}/read`)
  }
)

export const markAllAsReadFx = createEffect<void, void>(
  async () => {
    await api.put('/notifications/read-all')
  }
)

export const deleteNotificationFx = createEffect<string, void>(
  async (id) => {
    await api.delete(`/notifications/${id}`)
  }
)

export const getPreferencesFx = createEffect<void, NotificationPreferences>(
  async () => {
    const response = await api.get<NotificationPreferences>('/notifications/preferences')
    return response.data
  }
)

export const updatePreferencesFx = createEffect<Partial<NotificationPreferences>, NotificationPreferences>(
  async (data) => {
    const response = await api.put<NotificationPreferences>('/notifications/preferences', data)
    return response.data
  }
)
