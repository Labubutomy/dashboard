import { createStore, createEvent, createEffect, sample } from 'effector'
import { authApi } from '@features/auth/api'

export interface User {
  id: string
  email: string
  name: string
  role: 'customer' | 'developer' | 'admin'
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

// Events
export const loginRequested = createEvent<{ email: string; password: string }>()
export const registerRequested = createEvent<{ email: string; password: string; name?: string }>()
export const logoutRequested = createEvent()
export const profileRequested = createEvent()
export const profileUpdated = createEvent<Partial<User>>()
export const authErrorCleared = createEvent()

// Effects
const loginFx = createEffect(async ({ email, password }: { email: string; password: string }) => {
  const response = await authApi.login({ email, password })
  return response.data
})

const registerFx = createEffect(async ({ email, password, name }: { email: string; password: string; name?: string }) => {
  const response = await authApi.register({ email, password, name })
  return response.data
})

const logoutFx = createEffect(async () => {
  await authApi.logout()
})

const getProfileFx = createEffect(async () => {
  const response = await authApi.getProfile()
  return response.data
})

const updateProfileFx = createEffect(async (data: Partial<User>) => {
  const response = await authApi.updateProfile(data)
  return response.data
})

// Stores
export const $auth = createStore<AuthState>({
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  isLoading: false,
  error: null,
})

// Reducers
$auth
  .on(loginRequested, state => ({ ...state, isLoading: true, error: null }))
  .on(loginFx.done, (state, { result }) => ({
    ...state,
    user: result.user,
    token: result.token,
    isAuthenticated: true,
    isLoading: false,
    error: null,
  }))
  .on(loginFx.fail, (state, { error }) => ({
    ...state,
    isLoading: false,
    error: error.message || 'Login failed',
  }))

$auth
  .on(registerRequested, state => ({ ...state, isLoading: true, error: null }))
  .on(registerFx.done, (state, { result }) => ({
    ...state,
    user: result.user,
    token: result.token,
    isAuthenticated: true,
    isLoading: false,
    error: null,
  }))
  .on(registerFx.fail, (state, { error }) => ({
    ...state,
    isLoading: false,
    error: error.message || 'Registration failed',
  }))

$auth
  .on(logoutRequested, state => ({ ...state, isLoading: true }))
  .on(logoutFx.done, () => ({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
  }))
  .on(logoutFx.fail, (state) => ({
    ...state,
    isLoading: false,
  }))

$auth
  .on(profileRequested, state => ({ ...state, isLoading: true }))
  .on(getProfileFx.done, (state, { result }) => ({
    ...state,
    user: result,
    isLoading: false,
  }))
  .on(getProfileFx.fail, (state, { error }) => ({
    ...state,
    isLoading: false,
    error: error.message || 'Failed to load profile',
  }))

$auth
  .on(profileUpdated, (state, updates) => ({
    ...state,
    user: state.user ? { ...state.user, ...updates } : null,
  }))
  .on(updateProfileFx.done, (state, { result }) => ({
    ...state,
    user: result,
  }))

$auth
  .on(authErrorCleared, state => ({ ...state, error: null }))

// Samples
sample({
  clock: loginRequested,
  target: loginFx,
})

sample({
  clock: registerRequested,
  target: registerFx,
})

sample({
  clock: logoutRequested,
  target: logoutFx,
})

sample({
  clock: profileRequested,
  target: getProfileFx,
})

sample({
  clock: profileUpdated,
  target: updateProfileFx,
})

// Token management
$auth.watch((state) => {
  if (state.token) {
    localStorage.setItem('token', state.token)
  } else {
    localStorage.removeItem('token')
  }
})

// Auto-load profile on token change
sample({
  clock: $auth,
  filter: (state) => state.isAuthenticated && !state.user && !state.isLoading,
  target: profileRequested,
})

export const authModel = {
  $auth,
  $user: $auth.map(state => state.user),
  $isAuthenticated: $auth.map(state => state.isAuthenticated),
  $isLoading: $auth.map(state => state.isLoading),
  $error: $auth.map(state => state.error),
  loginRequested,
  registerRequested,
  logoutRequested,
  profileRequested,
  profileUpdated,
  authErrorCleared,
}
