import { useEffect, useRef } from 'react'
import type { ChatMessage, Conversation } from '../../types/chat'
import MessageBubble from './MessageBubble'
import MessageInput from './MessageInput'

interface ChatWindowProps {
  conversation: Conversation
  messages: ChatMessage[]
  currentUserId: string
  onSend: (text: string) => void
  isTyping: boolean
}

function ChatWindow({ conversation, messages, currentUserId, onSend, isTyping }: ChatWindowProps) {
  const historyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const history = historyRef.current
    if (history) history.scrollTo({ top: history.scrollHeight, behavior: 'smooth' })
  }, [conversation.id, messages.length])

  return (
    <section aria-label={`Conversation with ${conversation.username}`} className="flex min-h-0 min-w-0 flex-1 flex-col bg-[radial-gradient(ellipse_at_50%_0%,rgba(72,73,186,0.07),transparent_58%)]">
      <header className="flex h-[66px] shrink-0 items-center justify-between border-b border-white/[0.07] px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="relative h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 p-[1.5px]">
            <img src={conversation.avatar} alt="" className="h-full w-full rounded-full object-cover" />
            <span className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#11141e] ${conversation.online ? 'bg-emerald-400' : 'bg-slate-600'}`} />
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-white">{conversation.username}</h2>
            <p className={`mt-0.5 flex items-center gap-1.5 text-[10px] ${conversation.online ? 'text-emerald-400' : 'text-slate-500'}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${conversation.online ? 'bg-emerald-400' : 'bg-slate-600'}`} />
              {conversation.online ? 'Online' : 'Offline'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-slate-500">
          <button type="button" title="Voice call coming soon" aria-label="Start voice call" className="flex h-9 w-9 items-center justify-center rounded-lg transition hover:bg-white/[0.06] hover:text-slate-200">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]"><path d="M6.2 3.5h2.1l1 3.2-1.5 1.4a12 12 0 0 0 5 5l1.4-1.5 3.2 1v2.1c0 1-.8 1.8-1.8 1.8A12.6 12.6 0 0 1 4.4 5.3c0-1 .8-1.8 1.8-1.8Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" /></svg>
          </button>
          <button type="button" title="Conversation details" aria-label="Conversation details" className="flex h-9 w-9 items-center justify-center rounded-lg transition hover:bg-white/[0.06] hover:text-slate-200">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-[18px] w-[18px]"><circle cx="4" cy="10" r="1.25" /><circle cx="10" cy="10" r="1.25" /><circle cx="16" cy="10" r="1.25" /></svg>
          </button>
        </div>
      </header>

      <div ref={historyRef} aria-live="polite" className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-3 py-5 sm:gap-6 sm:px-6 sm:py-7">
        <div className="flex items-center gap-3 py-1">
          <span className="h-px flex-1 bg-white/[0.06]" />
          <span className="text-[9px] font-medium uppercase tracking-[0.13em] text-slate-600">Today</span>
          <span className="h-px flex-1 bg-white/[0.06]" />
        </div>
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} isOwn={message.senderId === currentUserId} avatar={conversation.avatar} />
        ))}
        {isTyping && conversation.online && (
          <div role="status" aria-label={`${conversation.username} is typing`} className="flex items-center gap-2.5 animate-[message-in_220ms_ease-out_both]">
            <img src={conversation.avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
            <div className="flex h-9 items-center gap-1 rounded-2xl rounded-bl-md border border-white/[0.06] bg-[#1a1e2b] px-3.5">
              {[0, 1, 2].map((dot) => <span key={dot} className="h-1.5 w-1.5 animate-[typing-dot_1s_ease-in-out_infinite] rounded-full bg-indigo-300" style={{ animationDelay: `${dot * 140}ms` }} />)}
            </div>
            <span className="text-[10px] text-slate-500">{conversation.username} is typing</span>
          </div>
        )}
        {messages.length === 0 && (
          <p className="my-auto text-center text-xs text-slate-500">Say hello to {conversation.username} and start the conversation.</p>
        )}
      </div>

      <MessageInput key={conversation.id} onSend={onSend} />
    </section>
  )
}

export default ChatWindow
