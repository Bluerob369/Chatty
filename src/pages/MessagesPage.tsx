import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import ChatWindow from '../components/messages/ChatWindow'
import ConversationList from '../components/messages/ConversationList'
import EmptyChatState from '../components/messages/EmptyChatState'
import type { ChatMessage, Conversation } from '../types/chat'

const conversations: Conversation[] = [
  { id: 'alex', username: 'Alex', initials: 'A', avatar: `${import.meta.env.BASE_URL}avatars/alex.svg`, online: true },
  { id: 'sarah', username: 'Sarah', initials: 'S', avatar: `${import.meta.env.BASE_URL}avatars/sarah.svg`, online: true },
  { id: 'ethan', username: 'Ethan', initials: 'E', avatar: `${import.meta.env.BASE_URL}avatars/ethan.svg`, online: false },
  { id: 'jordan', username: 'Jordan', initials: 'J', avatar: `${import.meta.env.BASE_URL}avatars/jordan.svg`, online: false },
]

const initialUnreadCounts: Record<string, number> = {
  alex: 2,
  sarah: 1,
  ethan: 0,
  jordan: 0,
}

const initialMessages: Record<string, ChatMessage[]> = {
  alex: [
    { id: 'alex-1', senderId: 'alex', senderName: 'Alex', text: 'Hey! I found that little coffee place we were talking about ☕', sentAt: '2026-11-28T10:42:00' },
    { id: 'alex-2', senderId: 'me', senderName: 'You', text: 'Oh, the one with the tiny garden? I’ve been wanting to go!', sentAt: '2026-11-28T10:44:00' },
    { id: 'alex-3', senderId: 'alex', senderName: 'Alex', text: 'That’s the one! Saturday morning? I’ll bring my camera.', sentAt: '2026-11-28T10:46:00' },
    { id: 'alex-4', senderId: 'me', senderName: 'You', text: 'That sounds like a plan! 😊', sentAt: '2026-11-28T10:48:00' },
  ],
  sarah: [
    { id: 'sarah-1', senderId: 'sarah', senderName: 'Sarah', text: 'Just shared the playlist with you!', sentAt: '2026-11-28T09:32:00' },
    { id: 'sarah-2', senderId: 'me', senderName: 'You', text: 'Already listening — these are perfect for the trip ✨', sentAt: '2026-11-28T09:35:00' },
    { id: 'sarah-3', senderId: 'sarah', senderName: 'Sarah', text: 'Knew you’d like them! Let me know your favorite.', sentAt: '2026-11-28T09:38:00' },
  ],
  ethan: [
    { id: 'ethan-1', senderId: 'me', senderName: 'You', text: 'How did the new project go?', sentAt: '2026-11-27T16:10:00' },
    { id: 'ethan-2', senderId: 'ethan', senderName: 'Ethan', text: 'Pretty well! We finally got the prototype working.', sentAt: '2026-11-27T16:15:00' },
    { id: 'ethan-3', senderId: 'me', senderName: 'You', text: 'That’s awesome, congrats! 🎉', sentAt: '2026-11-27T16:17:00' },
  ],
  jordan: [
    { id: 'jordan-1', senderId: 'jordan', senderName: 'Jordan', text: 'Welcome to Chatty! This is your space to try out messaging.', sentAt: '2026-11-28T08:30:00' },
    { id: 'jordan-2', senderId: 'me', senderName: 'You', text: 'Thanks! Looking good so far.', sentAt: '2026-11-28T08:32:00' },
  ],
}

function MessagesPage() {
  const { user, logOut } = useAuth()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [messagesByConversation, setMessagesByConversation] = useState(initialMessages)
  const [unreadCounts, setUnreadCounts] = useState(initialUnreadCounts)
  const [typingConversationId, setTypingConversationId] = useState<string | null>(null)

  const selectedConversation = conversations.find((conversation) => conversation.id === selectedId)
  const selectedMessages = selectedId ? messagesByConversation[selectedId] ?? [] : []
  const lastMessages = useMemo(() => Object.fromEntries(
    conversations.map((conversation) => {
      const lastMessage = messagesByConversation[conversation.id]?.at(-1)
      return [conversation.id, lastMessage?.text ?? 'Start a conversation']
    }),
  ), [messagesByConversation])

  useEffect(() => {
    if (typingConversationId === null) return
    const timeout = window.setTimeout(() => setTypingConversationId(null), 1800)
    return () => window.clearTimeout(timeout)
  }, [typingConversationId])

  function selectConversation(id: string) {
    setSelectedId(id)
    setUnreadCounts((current) => ({ ...current, [id]: 0 }))
    setTypingConversationId(null)
  }

  function sendMessage(text: string) {
    if (!selectedId) return
    const message: ChatMessage = {
      id: `${selectedId}-${Date.now()}`,
      senderId: 'me',
      senderName: user?.username ?? 'You',
      text,
      sentAt: new Date().toISOString(),
    }
    setMessagesByConversation((current) => ({
      ...current,
      [selectedId]: [...(current[selectedId] ?? []), message],
    }))
    if (selectedConversation?.online) setTypingConversationId(selectedId)
  }

  return (
    <main className="flex h-[100dvh] min-h-[500px] flex-col overflow-hidden bg-[#080a12] text-[#f5f6ff]">
      <div className="flex h-[58px] shrink-0 items-center justify-between border-b border-white/[0.07] bg-[#0b0e17] px-4 md:hidden">
        <Link to="/dashboard" aria-label="Chatty home" className="flex items-center gap-2 text-sm font-semibold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]"><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5h-4l-4.5 3v-3h-.5A2.5 2.5 0 0 1 5 13.5z" fill="none" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" /></svg>
          </span>
          chatty
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-1">
          <Link to="/dashboard" title="Home" aria-label="Home" className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-white">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]"><path d="m3 9 7-6 7 6v7a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1V9Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" /></svg>
          </Link>
          <Link to="/dashboard?section=friends" title="Friends" aria-label="Friends" className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-white">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]"><path d="M15 17v-1.5a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3V17m10-11.5a2.5 2.5 0 0 1 0 4.9M17 17v-1.5a3 3 0 0 0-2-2.84M9.5 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" /></svg>
          </Link>
          <Link to="/messages" title="Direct messages" aria-label="Direct messages" aria-current="page" className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-400/[0.14] text-indigo-200">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h9A2.5 2.5 0 0 1 17 5.5v6a2.5 2.5 0 0 1-2.5 2.5h-4l-4 2.5v-2.5h-1A2.5 2.5 0 0 1 3 11.5z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.4" /></svg>
          </Link>
          <Link to="/dashboard?section=settings" title="Settings" aria-label="Settings" className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-white">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]"><path d="M10 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm0-4v1.5m0 11V17m7-7h-1.5m-11 0H3m12-5-1.1 1.1m-7.8 7.8L5 15m10 0-1.1-1.1M7.1 6.1 6 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" /></svg>
          </Link>
          <button type="button" onClick={logOut} title="Log out" aria-label={`Log out ${user?.username ?? ''}`} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-rose-400/[0.08] hover:text-rose-300">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]"><path d="M8 3H4.5A1.5 1.5 0 0 0 3 4.5v11A1.5 1.5 0 0 0 4.5 17H8m4-3 4-4-4-4m4 4H7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>
          </button>
        </nav>
      </div>
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-[76px] shrink-0 flex-col items-center border-r border-white/[0.07] bg-[#0b0e17] py-5 md:flex">
          <Link to="/dashboard" aria-label="Chatty home" className="mb-8 flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-indigo-950/50 transition hover:rounded-xl">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5"><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5h-4l-4.5 3v-3h-.5A2.5 2.5 0 0 1 5 13.5z" fill="none" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" /></svg>
          </Link>
          <nav aria-label="Main navigation" className="flex flex-col items-center gap-3">
            <Link to="/dashboard" title="Home" aria-label="Home" className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-white/[0.06] hover:text-white">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5"><path d="m3 9 7-6 7 6v7a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1V9Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" /></svg>
            </Link>
            <Link to="/dashboard?section=friends" title="Friends" aria-label="Friends" className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-white/[0.06] hover:text-white">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5"><path d="M15 17v-1.5a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3V17m10-11.5a2.5 2.5 0 0 1 0 4.9M17 17v-1.5a3 3 0 0 0-2-2.84M9.5 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" /></svg>
            </Link>
            <Link to="/messages" title="Direct messages" aria-label="Direct messages" aria-current="page" className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-400/[0.14] text-indigo-200 shadow-inner shadow-indigo-200/[0.03]">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h9A2.5 2.5 0 0 1 17 5.5v6a2.5 2.5 0 0 1-2.5 2.5h-4l-4 2.5v-2.5h-1A2.5 2.5 0 0 1 3 11.5z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.4" /><path d="M6.5 8h7" stroke="currentColor" strokeLinecap="round" strokeWidth="1.4" /></svg>
            </Link>
            <Link to="/dashboard?section=settings" title="Settings" aria-label="Settings" className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-white/[0.06] hover:text-white">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5"><path d="M10 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm0-4v1.5m0 11V17m7-7h-1.5m-11 0H3m12-5-1.1 1.1m-7.8 7.8L5 15m10 0-1.1-1.1M7.1 6.1 6 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" /></svg>
            </Link>
          </nav>
          <button type="button" onClick={logOut} title="Log out" aria-label="Log out" className="mt-auto flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-rose-400/[0.08] hover:text-rose-300">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]"><path d="M8 3H4.5A1.5 1.5 0 0 0 3 4.5v11A1.5 1.5 0 0 0 4.5 17H8m4-3 4-4-4-4m4 4H7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>
          </button>
        </aside>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col md:flex-row">
          <ConversationList
            conversations={conversations}
            selectedId={selectedId}
            search={search}
            onSearchChange={setSearch}
            onSelect={selectConversation}
            lastMessages={lastMessages}
            unreadCounts={unreadCounts}
          />
          {selectedConversation
            ? <ChatWindow
              key={selectedConversation.id}
              conversation={selectedConversation}
              messages={selectedMessages}
              currentUserId="me"
              onSend={sendMessage}
              isTyping={typingConversationId === selectedConversation.id}
            />
            : <EmptyChatState conversations={conversations} username={user?.username ?? 'there'} onSelect={selectConversation} />}
        </div>
      </div>
    </main>
  )
}

export default MessagesPage
