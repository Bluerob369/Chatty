import { Link } from 'react-router-dom'

function BrandMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" className="h-9 w-9">
      <defs>
        <linearGradient id="chatty-mark" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#8b7bff" />
          <stop offset="100%" stopColor="#4a8dff" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="12" fill="url(#chatty-mark)" />
      <path d="M10 12.5a2.5 2.5 0 0 1 2.5-2.5h11a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-5.8l-4.9 3v-3H12.5a2.5 2.5 0 0 1-2.5-2.5z" fill="none" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      <circle cx="15" cy="16" r="1" fill="white" />
      <circle cx="18" cy="16" r="1" fill="white" />
      <circle cx="21" cy="16" r="1" fill="white" />
    </svg>
  )
}

function Navbar() {
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
      <Link to="/" aria-label="Chatty home" className="flex items-center gap-2.5">
        <BrandMark />
        <span className="text-[19px] font-semibold tracking-[-0.04em] text-white">chatty</span>
      </Link>

      <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
        <Link to="/#features" className="text-sm text-slate-400 transition hover:text-white">Features</Link>
        <Link to="/#community" className="text-sm text-slate-400 transition hover:text-white">Community</Link>
        <Link to="/#about" className="text-sm text-slate-400 transition hover:text-white">About</Link>
      </nav>

      <div className="flex items-center gap-3">
        <Link to="/login" className="inline-flex rounded-lg border border-white/10 px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.05] hover:text-white">
          Log in
        </Link>
        <Link to="/signup" className="inline-flex rounded-lg bg-gradient-to-r from-[#7267f0] to-[#5876ed] px-3.5 py-2 text-sm font-semibold text-white shadow-[0_4px_18px_rgba(93,100,235,0.2)] transition hover:brightness-110">
          Sign up
        </Link>
        <a
          href="https://github.com/Bluerob369"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/[0.08]"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.16 1.71 1.16 1 .1.76 2.22 3.06 1.7.1-.72.39-1.2.7-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
          </svg>
          <span className="hidden sm:inline">GitHub</span>
        </a>
      </div>
    </header>
  )
}

export default Navbar
