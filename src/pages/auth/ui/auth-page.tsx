import React from 'react'
import { useUnit } from 'effector-react'
import { authModel } from '../model/auth-model'
import { Button } from '@shared/ui/button'
import { Input } from '@shared/ui/input'
import { Card } from '@shared/ui/card'
import { useT } from '@shared/lib/use-translation'
import { Github, Mail } from 'lucide-react'

export const AuthPage = () => {
  const { $authMode, $isLoading, $authError, authModeChanged, authSubmitted, socialAuthClicked } =
    authModel
  const { t } = useT()

  const [authMode, isLoading, authError] = useUnit([$authMode, $isLoading, $authError])

  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [confirmPassword, setConfirmPassword] = React.useState('')
  const [name, setName] = React.useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password) {
      authSubmitted({
        email,
        password,
        confirmPassword: authMode === 'register' ? confirmPassword : undefined,
        name: authMode === 'register' ? name : undefined,
      })
    }
  }

  const handleSocialAuth = (provider: 'google' | 'github') => {
    socialAuthClicked(provider)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            {authMode === 'login' ? t('auth.loginTitle') : t('auth.registerTitle')}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {authMode === 'login' ? t('auth.noAccount') : t('auth.haveAccount')}{' '}
            <button
              onClick={() => authModeChanged(authMode === 'login' ? 'register' : 'login')}
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              {authMode === 'login' ? t('auth.registerButton') : t('auth.loginButton')}
            </button>
          </p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {authError && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
                {authError}
              </div>
            )}

            {authMode === 'register' && (
              <div>
                <Input
                  type="text"
                  placeholder={t('auth.namePlaceholder')}
                  value={name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                  autoFocus
                />
              </div>
            )}

            <div>
              <Input
                type="email"
                placeholder={t('auth.emailPlaceholder')}
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                autoFocus={authMode === 'login'}
              />
            </div>

            <div>
              <Input
                type="password"
                placeholder={t('auth.passwordPlaceholder')}
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              />
            </div>

            {authMode === 'register' && (
              <div>
                <Input
                  type="password"
                  placeholder={t('auth.confirmPasswordPlaceholder')}
                  value={confirmPassword}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setConfirmPassword(e.target.value)
                  }
                />
              </div>
            )}

            {authMode === 'login' && (
              <div className="text-right">
                <button type="button" className="text-sm text-blue-600 hover:text-blue-500">
                  {t('auth.forgotPassword')}
                </button>
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={!email || !password || (authMode === 'register' && !name) || isLoading}
              loading={isLoading}
            >
              {authMode === 'login' ? t('auth.loginButton') : t('auth.registerButton')}
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">{t('auth.or')}</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={() => handleSocialAuth('google')}
                className="w-full"
              >
                <Mail className="w-5 h-5 mr-2" />
                Google
              </Button>
              <Button
                variant="outline"
                onClick={() => handleSocialAuth('github')}
                className="w-full"
              >
                <Github className="w-5 h-5 mr-2" />
                GitHub
              </Button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              {t('common.please')} {t('common.agree')} {t('common.terms')} {t('common.and')}{' '}
              {t('common.privacy')}
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
