import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { useAuth } from '../auth/useAuth'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function SignupPage() {
  const { user, signUp } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const usernameError = username.trim() ? '' : 'Choose a username.'
  const emailError = !email.trim() ? 'Enter your email address.' : EMAIL_PATTERN.test(email.trim()) ? '' : 'Enter a valid email address.'
  const passwordError = password ? '' : 'Choose a password.'
  const confirmPasswordError = !confirmPassword ? 'Confirm your password.' : confirmPassword === password ? '' : 'Passwords do not match.'
  const termsError = acceptedTerms ? '' : 'Accept the terms to create an account.'
  const isValid = !usernameError && !emailError && !passwordError && !confirmPasswordError && !termsError

  if (user) return <Navigate to="/dashboard" replace />

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValid || submitting) return

    setError('')
    setSubmitting(true)
    try {
      await signUp(username, email, password)
      navigate('/login', { replace: true, state: { message: 'Your account is ready. Log in to continue.' } })
    } catch (signupError) {
      setError(signupError instanceof Error ? signupError.message : 'Unable to create your account. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="A better conversation is just around the corner."
      footer={<>Already have an account? <Link to="/login" className="font-medium text-indigo-300 transition hover:text-indigo-200">Log in</Link></>}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="signup-username" className="mb-2 block text-sm font-medium text-slate-200">Username</label>
          <input
            id="signup-username"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            aria-invalid={Boolean(usernameError)}
            aria-describedby={usernameError ? 'signup-username-error' : undefined}
            className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#0b0e17] px-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/10 aria-[invalid=true]:border-rose-400/50"
            placeholder="How should we call you?"
          />
          {usernameError && <p id="signup-username-error" className="mt-1.5 text-xs text-rose-300">{usernameError}</p>}
        </div>
        <div>
          <label htmlFor="signup-email" className="mb-2 block text-sm font-medium text-slate-200">Email</label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? 'signup-email-error' : undefined}
            className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#0b0e17] px-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/10 aria-[invalid=true]:border-rose-400/50"
            placeholder="you@example.com"
          />
          {emailError && <p id="signup-email-error" className="mt-1.5 text-xs text-rose-300">{emailError}</p>}
        </div>
        <div>
          <label htmlFor="signup-password" className="mb-2 block text-sm font-medium text-slate-200">Password</label>
          <input
            id="signup-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={Boolean(passwordError)}
            aria-describedby={passwordError ? 'signup-password-error' : undefined}
            className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#0b0e17] px-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/10 aria-[invalid=true]:border-rose-400/50"
            placeholder="Create a password"
          />
          {passwordError && <p id="signup-password-error" className="mt-1.5 text-xs text-rose-300">{passwordError}</p>}
        </div>
        <div>
          <label htmlFor="signup-confirm-password" className="mb-2 block text-sm font-medium text-slate-200">Confirm password</label>
          <input
            id="signup-confirm-password"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            aria-invalid={Boolean(confirmPasswordError)}
            aria-describedby={confirmPasswordError ? 'signup-confirm-password-error' : undefined}
            className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#0b0e17] px-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/10 aria-[invalid=true]:border-rose-400/50"
            placeholder="Type your password again"
          />
          {confirmPasswordError && <p id="signup-confirm-password-error" className="mt-1.5 text-xs text-rose-300">{confirmPasswordError}</p>}
        </div>
        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-slate-400">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              aria-invalid={Boolean(termsError)}
              aria-describedby={termsError ? 'signup-terms-error' : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-[#0b0e17] accent-indigo-500 focus:ring-indigo-400"
            />
            <span>I agree to the Terms of Service and Privacy Policy.</span>
          </label>
          {termsError && <p id="signup-terms-error" className="mt-1.5 text-xs text-rose-300">{termsError}</p>}
        </div>
        {error && <p role="alert" className="rounded-lg border border-rose-400/15 bg-rose-400/[0.06] px-3 py-2.5 text-sm text-rose-200">{error}</p>}
        <button
          type="submit"
          disabled={!isValid || submitting}
          className="flex h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#7267f0] to-[#5876ed] text-sm font-semibold text-white shadow-[0_6px_24px_rgba(93,100,235,0.2)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthLayout>
  )
}

export default SignupPage
