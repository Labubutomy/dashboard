import { createEffect } from 'effector'
import { api } from '@shared/api/base'

export interface AuthRequest {
  email: string
  password: string
  confirmPassword?: string
}

export interface AuthResponse {
  token: string
  user: {
    id: string
    email: string
    name: string
    role: 'customer' | 'developer' | 'admin'
  }
}

export interface User {
  id: string
  email: string
  name: string
  role: 'customer' | 'developer' | 'admin'
  avatar?: string
  createdAt: string
}

// Effects for auth operations
export const loginFx = createEffect<Omit<AuthRequest, 'confirmPassword'>, AuthResponse>(
  async (data) => {
    const response = await api.post<AuthResponse>('/auth/login', data)
    return response.data
  }
)

export const registerFx = createEffect<AuthRequest, AuthResponse>(
  async (data) => {
    const response = await api.post<AuthResponse>('/auth/register', data)
    return response.data
  }
)

export const logoutFx = createEffect<void, void>(
  async () => {
    await api.post('/auth/logout')
  }
)

export const refreshTokenFx = createEffect<void, { token: string }>(
  async () => {
    const response = await api.post<{ token: string }>('/auth/refresh')
    return response.data
  }
)

export const getProfileFx = createEffect<void, User>(
  async () => {
    const response = await api.get<User>('/auth/profile')
    return response.data
  }
)

export const updateProfileFx = createEffect<Partial<User>, User>(
  async (data) => {
    const response = await api.put<User>('/auth/profile', data)
    return response.data
  }
)
