import { api } from './base'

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

export const authApi = {
  login: (data: Omit<AuthRequest, 'confirmPassword'>) =>
    api.post<AuthResponse>('/auth/login', data),

  register: (data: AuthRequest) => api.post<AuthResponse>('/auth/register', data),

  logout: () => api.post('/auth/logout'),

  refreshToken: () => api.post<{ token: string }>('/auth/refresh'),

  getProfile: () => api.get<User>('/auth/profile'),

  updateProfile: (data: Partial<User>) => api.put<User>('/auth/profile', data),
}
