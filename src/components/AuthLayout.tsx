import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface AuthLayoutProps {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}

function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <main className="relative flex min-h-[calc(100vh-76px)] items-center justify-center overflow-hidden px-5 py-12 sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(86,83,220,0.16),transparent_68%)]" />
      <div className="relative w-full max-w-[440px] animate-[auth-enter_450ms_ease-out_both]">
        <Link to="/" className="mb-7 flex items-center justify-center gap-2 text-sm font-semibold tracking-[-0.03em] text-slate-300 transition hover:text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-[10px] bg-gradient-to-br from-violet-500 to-blue-500">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]"><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5h-4l-4.5 3v-3h-.5A2.5 2.5 0 0 1 5 13.5z" fill="none" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" /></svg>
          </span>
          chatty
        </Link>
        <section className="rounded-2xl border border-white/[0.09] bg-[#10131e]/95 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:p-9">
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-semibold tracking-[-0.04em] text-white sm:text-[28px]">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-slate-400">{subtitle}</p>
          </div>
          {children}
          <div className="mt-6 border-t border-white/[0.07] pt-5 text-center text-sm text-slate-400">{footer}</div>
        </section>
        <p className="mt-5 text-center text-[11px] leading-5 text-slate-600">Chatty demo accounts are stored in this browser only. Don’t use a password you use elsewhere.</p>
      </div>
    </main>
  )
}

export default AuthLayout
