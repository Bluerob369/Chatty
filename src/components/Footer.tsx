import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer id="community" className="border-t border-white/[0.07]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:flex-row sm:px-8 sm:text-left lg:px-10">
        <Link to="/" className="flex items-center gap-2 text-sm font-semibold tracking-[-0.03em] text-slate-300">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-500">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4"><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5h-4l-4.5 3v-3h-.5A2.5 2.5 0 0 1 5 13.5z" fill="none" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" /></svg>
          </span>
          chatty
        </Link>
        <p className="text-xs text-slate-600">© {new Date().getFullYear()} Chatty. Here for the good conversations.</p>
        <div className="flex items-center gap-5 text-xs text-slate-500">
          <Link id="about" to="/#about" className="transition hover:text-slate-300">About</Link>
          <a href="https://github.com/Bluerob369" target="_blank" rel="noopener noreferrer" className="transition hover:text-slate-300">GitHub</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
