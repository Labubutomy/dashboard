import { api } from '@shared/api/base'

export interface AuthRequest {
  email: string
  password: string
  name?: string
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
  bio?: string
  location?: string
  website?: string
  createdAt: string
}

export const authApi = {
  login: (data: AuthRequest) => api.post<AuthResponse>('/auth/login', data),
  register: (data: AuthRequest) => api.post<AuthResponse>('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get<User>('/auth/profile'),
  updateProfile: (data: Partial<User>) => api.put<User>('/auth/profile', data),
  socialAuth: (provider: 'google' | 'github') => api.get<AuthResponse>(`/auth/${provider}`),
}
