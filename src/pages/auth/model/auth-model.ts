import { createStore, createEvent, createEffect, sample } from 'effector'
import { authApi } from '@features/auth/api'

export interface AuthFormData {
  email: string
  password: string
  confirmPassword?: string
  name?: string
}

export type AuthMode = 'login' | 'register'

// Events
export const authModeChanged = createEvent<AuthMode>()
export const authSubmitted = createEvent<AuthFormData>()
export const socialAuthClicked = createEvent<'google' | 'github'>()
export const authErrorCleared = createEvent()

// Effects
const loginFx = createEffect(async ({ email, password }: { email: string; password: string }) => {
  const response = await authApi.login({ email, password })
  return response.data
})

const registerFx = createEffect(
  async ({ email, password, name }: { email: string; password: string; name?: string }) => {
    const response = await authApi.register({ email, password, name })
    return response.data
  }
)

const socialAuthFx = createEffect(async (provider: 'google' | 'github') => {
  const response = await authApi.socialAuth(provider)
  return response.data
})

// Stores
export const $authMode = createStore<AuthMode>('login')
export const $isLoading = createStore(false)
export const $authError = createStore<string | null>(null)

// Reducers
$authMode.on(authModeChanged, (_, mode) => mode)

$isLoading
  .on(authSubmitted, () => true)
  .on(loginFx.done, () => false)
  .on(loginFx.fail, () => false)
  .on(registerFx.done, () => false)
  .on(registerFx.fail, () => false)
  .on(socialAuthClicked, () => true)
  .on(socialAuthFx.done, () => false)
  .on(socialAuthFx.fail, () => false)

$authError
  .on(authSubmitted, () => null)
  .on(socialAuthClicked, () => null)
  .on(authErrorCleared, () => null)
  .on(loginFx.fail, (_, { error }) => error.message || 'Login failed')
  .on(registerFx.fail, (_, { error }) => error.message || 'Registration failed')
  .on(socialAuthFx.fail, (_, { error }) => error.message || 'Social auth failed')

// Samples
sample({
  clock: authSubmitted,
  filter: ({ email, password }) => !!email && !!password,
  fn: ({ email, password, name }) => ({ email, password, name }),
  target: loginFx,
})

sample({
  clock: socialAuthClicked,
  target: socialAuthFx,
})

export const authModel = {
  $authMode,
  $isLoading,
  $authError,
  authModeChanged,
  authSubmitted,
  socialAuthClicked,
  authErrorCleared,
}
