import type { Conversation } from '../../types/chat'

interface ConversationListProps {
  conversations: Conversation[]
  selectedId: string | null
  search: string
  onSearchChange: (value: string) => void
  onSelect: (id: string) => void
  lastMessages: Record<string, string>
  unreadCounts: Record<string, number>
}

function ConversationList({
  conversations,
  selectedId,
  search,
  onSearchChange,
  onSelect,
  lastMessages,
  unreadCounts,
}: ConversationListProps) {
  const filteredConversations = conversations.filter((conversation) => (
    conversation.username.toLowerCase().includes(search.trim().toLowerCase())
  ))

  return (
    <aside className="flex h-[32%] min-h-[190px] max-h-[250px] shrink-0 flex-col border-b border-white/[0.07] bg-[#0e111b]/95 md:h-full md:max-h-none md:min-h-0 md:w-[310px] md:border-b-0 md:border-r">
      <div className="border-b border-white/[0.06] px-4 pb-3 pt-4 sm:px-5 md:pt-5">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h1 className="text-sm font-semibold text-slate-100">Direct messages</h1>
            <p className="mt-0.5 text-[10px] text-slate-500">{conversations.length} conversations</p>
          </div>
          <button type="button" aria-label="New message" title="New message" className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] text-lg leading-none text-slate-400 transition hover:border-indigo-400/30 hover:bg-indigo-400/[0.08] hover:text-white">
            +
          </button>
        </div>
        <label className="flex h-9 items-center gap-2 rounded-lg border border-white/[0.07] bg-[#090c14]/80 px-2.5 text-slate-500 transition focus-within:border-indigo-400/40">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0"><circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.5" /><path d="m13.2 13.2 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" /></svg>
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search conversations"
            aria-label="Search conversations"
            className="min-w-0 flex-1 bg-transparent text-xs text-slate-200 outline-none placeholder:text-slate-600"
          />
          <kbd className="hidden rounded border border-white/[0.07] px-1 py-0.5 text-[9px] text-slate-600 sm:inline">⌘ K</kbd>
        </label>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-2 sm:p-2.5">
        <p className="px-2 pb-1 pt-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-600">Recent</p>
        {filteredConversations.map((conversation) => {
          const active = conversation.id === selectedId
          return (
            <button
              key={conversation.id}
              type="button"
              onClick={() => onSelect(conversation.id)}
              aria-current={active ? 'true' : undefined}
              className={`group mb-1 flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition duration-200 hover:-translate-y-px ${active ? 'bg-indigo-400/[0.12] shadow-inner shadow-indigo-300/[0.03]' : 'hover:bg-white/[0.045]'}`}
            >
                <span className="relative h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 p-[2px] shadow-md shadow-black/20 transition duration-200 group-hover:scale-105">
                  <img src={conversation.avatar} alt="" className="h-full w-full rounded-full object-cover" />
                <span className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#10131d] ${conversation.online ? 'bg-emerald-400' : 'bg-slate-600'}`} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className={`truncate text-xs font-medium ${active ? 'text-white' : 'text-slate-200'}`}>{conversation.username}</span>
                  <span className="flex shrink-0 items-center gap-2">
                    {conversation.online && <span className="hidden text-[9px] text-emerald-400 sm:inline">Online</span>}
                    {(unreadCounts[conversation.id] ?? 0) > 0 && (
                      <span aria-label={`${unreadCounts[conversation.id]} unread messages`} className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 px-1 text-[9px] font-bold text-white shadow-[0_0_12px_rgba(129,110,255,0.3)]">
                        {unreadCounts[conversation.id]}
                      </span>
                    )}
                  </span>
                </span>
                <span className="mt-1 block truncate text-[10px] text-slate-500">{lastMessages[conversation.id] ?? 'Start a conversation'}</span>
              </span>
            </button>
          )
        })}
        {filteredConversations.length === 0 && (
          <p className="px-3 py-8 text-center text-xs text-slate-500">No conversations found.</p>
        )}
      </div>
      <div className="hidden border-t border-white/[0.06] px-4 py-3 md:block">
        <p className="text-center text-[10px] text-slate-600">Your conversations are just getting started.</p>
      </div>
    </aside>
  )
}

export default ConversationList
