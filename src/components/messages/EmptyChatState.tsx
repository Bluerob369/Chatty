import type { Conversation } from '../../types/chat'

interface EmptyChatStateProps {
  conversations: Conversation[]
  username: string
  onSelect: (id: string) => void
}

function EmptyChatState({ conversations, username, onSelect }: EmptyChatStateProps) {
  return (
    <section className="relative flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_42%,rgba(83,77,205,0.12),transparent_58%)] px-5 py-10 sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(78,115,235,0.08),transparent_68%)]" />
      <div className="relative w-full max-w-md animate-[auth-enter_450ms_ease-out_both] text-center">
        <div className="relative mx-auto mb-8 flex h-36 w-36 items-center justify-center">
          <div className="absolute inset-2 rounded-full border border-indigo-300/[0.09] bg-indigo-400/[0.025] shadow-[0_0_70px_rgba(89,86,220,0.14)]" />
          <div className="absolute inset-7 rounded-full border border-indigo-300/[0.12] bg-gradient-to-br from-indigo-400/[0.08] to-violet-400/[0.03]" />
          <div className="absolute left-0 top-7 h-2 w-2 rounded-full bg-indigo-300/50 shadow-[0_0_14px_rgba(165,156,255,0.8)]" />
          <div className="absolute right-2 top-14 h-1.5 w-1.5 rounded-full bg-sky-300/60 shadow-[0_0_12px_rgba(125,211,252,0.8)]" />
          <div className="absolute bottom-5 left-7 h-1.5 w-1.5 rounded-full bg-violet-300/50 shadow-[0_0_12px_rgba(196,181,253,0.8)]" />
          <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-[24px] border border-white/15 bg-gradient-to-br from-[#786cf1] via-[#665de2] to-[#4e78e8] shadow-[0_16px_50px_rgba(88,91,224,0.35)]">
            <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="h-9 w-9">
              <path d="M5 8.5A3.5 3.5 0 0 1 8.5 5h15A3.5 3.5 0 0 1 27 8.5v9a3.5 3.5 0 0 1-3.5 3.5H16l-7 5v-5h-.5A3.5 3.5 0 0 1 5 17.5z" stroke="white" strokeLinejoin="round" strokeWidth="1.8" />
              <circle cx="12" cy="13" r="1.4" fill="white" />
              <circle cx="16" cy="13" r="1.4" fill="white" />
              <circle cx="20" cy="13" r="1.4" fill="white" />
            </svg>
          </div>
          <div className="absolute -bottom-1 right-0 flex -space-x-2">
            {conversations.slice(0, 3).map((conversation) => (
              <img key={conversation.id} src={conversation.avatar} alt="" className="h-8 w-8 rounded-full border-2 border-[#111522] object-cover shadow-md" />
            ))}
          </div>
        </div>
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-300/80">Your space, your people</p>
        <h1 className="text-balance text-2xl font-semibold tracking-[-0.045em] text-white sm:text-3xl">A good chat starts with hello, {username}.</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-400">Choose a conversation to catch up, share a thought, or make someone’s day.</p>
        <button
          type="button"
          onClick={() => onSelect(conversations[0].id)}
          className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7267f0] to-[#5876ed] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(93,100,235,0.28)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(93,100,235,0.4)]"
        >
          Start a conversation
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4 transition-transform group-hover:translate-x-0.5"><path d="M4.5 10h11m0 0L11 5.5m4.5 4.5L11 14.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>
        </button>
        <div className="mx-auto mt-9 flex max-w-[330px] items-center justify-center gap-2.5">
          {conversations.slice(0, 3).map((conversation) => (
            <button key={conversation.id} type="button" onClick={() => onSelect(conversation.id)} className="group flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] py-1.5 pl-1.5 pr-3 transition hover:-translate-y-0.5 hover:border-indigo-300/20 hover:bg-indigo-300/[0.06]">
              <img src={conversation.avatar} alt="" className="h-6 w-6 rounded-full object-cover transition group-hover:scale-105" />
              <span className="text-[11px] text-slate-400 transition group-hover:text-slate-200">{conversation.username}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EmptyChatState
