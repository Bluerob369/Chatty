const conversations = [
  { initials: 'AM', name: 'Alex Morgan', message: 'That sounds like a plan!', time: 'now', color: 'from-violet-500 to-indigo-500', active: true },
  { initials: 'JL', name: 'Jamie Lee', message: 'Sent you the designs', time: '2m', color: 'from-cyan-500 to-blue-500' },
  { initials: 'DP', name: 'Design pals', message: 'Sam: love this direction', time: '18m', color: 'from-rose-500 to-orange-400', group: true },
]

function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 sm:pt-20 lg:px-10 lg:pt-24">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-indigo-200">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-300 shadow-[0_0_10px_2px_rgba(129,140,248,0.6)]" />
          A little more human, a lot more connected
        </div>
        <h1 className="text-balance text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-white sm:text-6xl lg:text-[76px]">
          Good conversations
          <br className="hidden sm:block" /> start with <span className="bg-gradient-to-r from-[#9d8aff] via-[#798bff] to-[#69b9ff] bg-clip-text text-transparent">Chatty.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
          The thoughtful messaging space for your favorite people. Share a moment, start a conversation, and feel a little closer.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#get-started" className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7267f0] to-[#5876ed] px-6 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(93,100,235,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(93,100,235,0.4)] sm:w-auto">
            Find your people
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4 transition group-hover:translate-x-0.5">
              <path d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
            </svg>
          </a>
          <a href="https://github.com/Bluerob369" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-6 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/[0.07] sm:w-auto">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.16 1.71 1.16 1 .1.76 2.22 3.06 1.7.1-.72.39-1.2.7-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
            Explore on GitHub
          </a>
        </div>
        <p className="mt-5 text-xs text-slate-500">Free to join · Made for meaningful conversations</p>
      </div>

      <div className="relative mx-auto mt-16 max-w-5xl sm:mt-20">
        <div aria-hidden="true" className="absolute -inset-x-10 top-12 -z-10 h-3/4 rounded-full bg-[radial-gradient(ellipse,rgba(84,89,220,0.18),transparent_68%)] blur-2xl" />
        <div className="overflow-hidden rounded-2xl border border-white/[0.11] bg-[#10131e] shadow-[0_32px_100px_rgba(0,0,0,0.55)] sm:rounded-[22px]">
          <div className="flex h-11 items-center gap-2 border-b border-white/[0.07] bg-white/[0.025] px-4 sm:h-12 sm:px-5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f07178]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#eabf6a]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#65c58b]/80" />
            <div className="ml-auto hidden rounded-md border border-white/[0.06] bg-black/10 px-3 py-1 text-[10px] text-slate-500 sm:block">chatty.app</div>
          </div>

          <div className="grid min-h-[380px] grid-cols-[64px_1fr] sm:min-h-[440px] sm:grid-cols-[76px_230px_1fr] lg:grid-cols-[82px_260px_1fr]">
            <aside aria-label="Workspace shortcuts" className="flex flex-col items-center gap-4 border-r border-white/[0.06] bg-[#0d1019] py-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-indigo-950/60 sm:h-10 sm:w-10">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-white"><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5h-4l-4.5 3v-3h-.5A2.5 2.5 0 0 1 5 13.5z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" /></svg>
              </div>
              <div className="h-px w-7 bg-white/10" />
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.04] text-xs font-semibold text-slate-300 sm:h-10 sm:w-10">D</div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.04] text-xs font-semibold text-slate-300 sm:h-10 sm:w-10">✦</div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-dashed border-white/15 text-slate-500 sm:h-10 sm:w-10">+</div>
              <div className="mt-auto h-8 w-8 rounded-full bg-gradient-to-br from-amber-200 to-rose-400 ring-2 ring-[#0d1019] sm:h-9 sm:w-9" />
            </aside>

            <aside aria-label="Recent conversations" className="hidden border-r border-white/[0.06] bg-[#11141f] sm:block">
              <div className="flex items-center justify-between px-4 pb-4 pt-5">
                <h2 className="text-sm font-semibold text-slate-100">Messages</h2>
                <button aria-label="New message" className="flex h-6 w-6 items-center justify-center rounded-md text-lg leading-none text-slate-400 transition hover:bg-white/10 hover:text-white">+</button>
              </div>
              <div className="px-3">
                <div className="mb-3 flex items-center gap-2 rounded-lg border border-white/[0.06] bg-black/15 px-2.5 py-2 text-[11px] text-slate-500">
                  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5"><circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.4" /><path d="m10.2 10.2 3 3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.4" /></svg>
                  Search messages
                </div>
                <p className="mb-2 px-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-600">Recent</p>
                {conversations.map((conversation) => (
                  <div key={conversation.name} className={`mb-1 flex items-center gap-2.5 rounded-lg px-2 py-2.5 ${conversation.active ? 'bg-indigo-400/[0.11]' : ''}`}>
                    <div className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${conversation.color} text-[9px] font-semibold text-white`}>
                      {conversation.initials}
                      {!conversation.group && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#11141f] bg-emerald-400" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-1">
                        <p className={`truncate text-[11px] font-medium ${conversation.active ? 'text-white' : 'text-slate-300'}`}>{conversation.name}</p>
                        <span className="text-[9px] text-slate-600">{conversation.time}</span>
                      </div>
                      <p className="mt-0.5 truncate text-[10px] text-slate-500">{conversation.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            <section aria-label="Conversation preview" className="flex min-w-0 flex-col">
              <div className="flex h-[61px] items-center justify-between border-b border-white/[0.06] px-4 sm:px-5">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-[9px] font-semibold text-white sm:hidden">AM</div>
                  <div>
                    <p className="text-xs font-semibold text-slate-100 sm:text-sm">Alex Morgan</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[9px] text-slate-500 sm:text-[10px]"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Online now</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-slate-500">
                  <svg aria-label="Voice call" viewBox="0 0 20 20" fill="none" className="h-4 w-4"><path d="M6.2 3.5h2.1l1 3.2-1.5 1.4a12 12 0 0 0 5 5l1.4-1.5 3.2 1v2.1c0 1-.8 1.8-1.8 1.8A12.6 12.6 0 0 1 4.4 5.3c0-1 .8-1.8 1.8-1.8Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" /></svg>
                  <svg aria-label="More options" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><circle cx="4" cy="10" r="1.25" /><circle cx="10" cy="10" r="1.25" /><circle cx="16" cy="10" r="1.25" /></svg>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-end gap-4 px-4 py-5 sm:px-6 sm:py-6 lg:px-9">
                <p className="mb-1 text-center text-[9px] font-medium uppercase tracking-[0.12em] text-slate-600">Today · 10:42 AM</p>
                <div className="flex items-end gap-2.5">
                  <div className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-[8px] font-semibold text-white sm:flex">AM</div>
                  <div className="max-w-[84%] rounded-2xl rounded-bl-md border border-white/[0.06] bg-[#1a1e2b] px-3.5 py-2.5 text-[11px] leading-5 text-slate-300 sm:max-w-[75%] sm:px-4 sm:text-xs">
                    Hey! I found that little coffee place we were talking about ☕
                  </div>
                </div>
                <div className="flex items-end justify-end gap-2.5">
                  <div className="max-w-[82%] rounded-2xl rounded-br-md bg-gradient-to-br from-[#645ce0] to-[#506ddd] px-3.5 py-2.5 text-[11px] leading-5 text-white shadow-lg shadow-indigo-950/20 sm:max-w-[70%] sm:px-4 sm:text-xs">
                    Oh, the one with the tiny garden? I’ve been wanting to go!
                  </div>
                  <div className="hidden h-7 w-7 shrink-0 rounded-full bg-gradient-to-br from-amber-200 to-rose-400 sm:block" />
                </div>
                <div className="flex items-end gap-2.5">
                  <div className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-[8px] font-semibold text-white sm:flex">AM</div>
                  <div className="max-w-[84%] rounded-2xl rounded-bl-md border border-white/[0.06] bg-[#1a1e2b] px-3.5 py-2.5 text-[11px] leading-5 text-slate-300 sm:max-w-[75%] sm:px-4 sm:text-xs">
                    That’s the one! Saturday morning? I’ll bring my camera.
                  </div>
                </div>
                <div className="flex items-center gap-2 pl-1 text-[10px] text-slate-500">
                  <span className="flex gap-0.5"><i className="h-1 w-1 animate-bounce rounded-full bg-indigo-300 [animation-delay:-0.2s]" /><i className="h-1 w-1 animate-bounce rounded-full bg-indigo-300 [animation-delay:-0.1s]" /><i className="h-1 w-1 animate-bounce rounded-full bg-indigo-300" /></span>
                  Alex is typing
                </div>
              </div>

              <div className="px-3 pb-3 sm:px-5 sm:pb-5">
                <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#151925] px-3 py-2.5 sm:px-4 sm:py-3">
                  <span className="hidden text-lg leading-none text-slate-500 sm:inline">+</span>
                  <span className="min-w-0 flex-1 truncate text-[10px] text-slate-600 sm:text-xs">Write a message...</span>
                  <span className="text-sm text-slate-500">☺</span>
                  <button aria-label="Send message" className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500 text-white shadow-md shadow-indigo-950/40 sm:h-8 sm:w-8">
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5"><path d="m17 3-5.1 14-2.7-5.8L3 8.5 17 3Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.4" /><path d="m9.2 11.2 3.6-3.6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.4" /></svg>
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
        <div className="mx-auto mt-5 flex max-w-3xl flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[10px] font-medium tracking-wide text-slate-500 sm:text-xs">
          <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Your people, always close</span>
          <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-indigo-400" /> Private by design</span>
          <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-sky-400" /> Works wherever you are</span>
        </div>
      </div>

      <div id="features" className="mx-auto mt-24 grid max-w-5xl gap-10 border-t border-white/[0.07] pt-10 sm:grid-cols-3 sm:gap-8 lg:mt-28">
        <div>
          <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-400/[0.08] text-violet-300">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]"><path d="M10 17s-6.5-3.7-6.5-8.5A3.5 3.5 0 0 1 10 6.6a3.5 3.5 0 0 1 6.5 1.9C16.5 13.3 10 17 10 17Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.4" /></svg>
          </div>
          <h2 className="text-sm font-semibold text-slate-100">Made for your inner circle</h2>
          <p className="mt-2 text-xs leading-5 text-slate-500">Keep up with the people who make every day a little brighter.</p>
        </div>
        <div>
          <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-400/[0.08] text-blue-300">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]"><path d="M10 2.5 16 5v4.2c0 3.7-2.6 6.6-6 8.3-3.4-1.7-6-4.6-6-8.3V5l6-2.5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.4" /><path d="m7.5 10 1.7 1.7 3.5-3.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" /></svg>
          </div>
          <h2 className="text-sm font-semibold text-slate-100">A little more peace of mind</h2>
          <p className="mt-2 text-xs leading-5 text-slate-500">Your conversations are yours. Feel at home, and feel secure.</p>
        </div>
        <div id="get-started">
          <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/15 bg-sky-400/[0.08] text-sky-300">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]"><path d="M3 10h14M10 3v14" stroke="currentColor" strokeLinecap="round" strokeWidth="1.4" /><circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.4" /></svg>
          </div>
          <h2 className="text-sm font-semibold text-slate-100">Room for everyone</h2>
          <p className="mt-2 text-xs leading-5 text-slate-500">One-on-one chats, group plans, and all the little things in between.</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
