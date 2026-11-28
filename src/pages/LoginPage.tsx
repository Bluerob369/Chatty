import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { useAuth } from '../auth/useAuth'

function LoginPage() {
  const { user, logIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const identifierError = identifier.trim() ? '' : 'Enter your email or username.'
  const passwordError = password ? '' : 'Enter your password.'
  const isValid = !identifierError && !passwordError
  const notice = typeof location.state === 'object'
    && location.state !== null
    && 'message' in location.state
    && typeof location.state.message === 'string'
    ? location.state.message
    : ''

  if (user) return <Navigate to="/dashboard" replace />

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValid || submitting) return

    setError('')
    setSubmitting(true)
    try {
      await logIn(identifier, password, rememberMe)
      navigate('/dashboard', { replace: true })
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Unable to log in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to pick up right where you left off."
      footer={<>New to Chatty? <Link to="/signup" className="font-medium text-indigo-300 transition hover:text-indigo-200">Create an account</Link></>}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {notice && <p role="status" className="rounded-lg border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-2.5 text-sm text-emerald-200">{notice}</p>}
        <div>
          <label htmlFor="login-identifier" className="mb-2 block text-sm font-medium text-slate-200">Email or username</label>
          <input
            id="login-identifier"
            autoComplete="username"
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            aria-invalid={Boolean(identifierError)}
            aria-describedby={identifierError ? 'login-identifier-error' : undefined}
            className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#0b0e17] px-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/10 aria-[invalid=true]:border-rose-400/50"
            placeholder="you@example.com"
          />
          {identifierError && <p id="login-identifier-error" className="mt-1.5 text-xs text-rose-300">{identifierError}</p>}
        </div>
        <div>
          <label htmlFor="login-password" className="mb-2 block text-sm font-medium text-slate-200">Password</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={Boolean(passwordError)}
            aria-describedby={passwordError ? 'login-password-error' : undefined}
            className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#0b0e17] px-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/10 aria-[invalid=true]:border-rose-400/50"
            placeholder="Enter your password"
          />
          {passwordError && <p id="login-password-error" className="mt-1.5 text-xs text-rose-300">{passwordError}</p>}
        </div>
        <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm text-slate-400">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
            className="h-4 w-4 rounded border-white/20 bg-[#0b0e17] accent-indigo-500 focus:ring-indigo-400"
          />
          Remember me
        </label>
        {error && <p role="alert" className="rounded-lg border border-rose-400/15 bg-rose-400/[0.06] px-3 py-2.5 text-sm text-rose-200">{error}</p>}
        <button
          type="submit"
          disabled={!isValid || submitting}
          className="flex h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#7267f0] to-[#5876ed] text-sm font-semibold text-white shadow-[0_6px_24px_rgba(93,100,235,0.2)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>
    </AuthLayout>
  )
}

export default LoginPage
