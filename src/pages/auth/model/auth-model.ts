import { createStore, createEvent } from 'effector'

export interface AuthFormData {
  email: string
  password: string
  confirmPassword?: string
}

export const authModeChanged = createEvent<'login' | 'register'>()
export const authSubmitted = createEvent<AuthFormData>()
export const socialAuthClicked = createEvent<'google' | 'github'>()

export const $authMode = createStore<'login' | 'register'>('login')
export const $isLoading = createStore(false)
export const $authError = createStore<string | null>(null)

// Events
$authMode.on(authModeChanged, (_, mode) => mode)

export const authModel = {
  $authMode,
  $isLoading,
  $authError,
  authModeChanged,
  authSubmitted,
  socialAuthClicked,
}
