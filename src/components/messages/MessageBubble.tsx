import type { ChatMessage } from '../../types/chat'

interface MessageBubbleProps {
  message: ChatMessage
  isOwn: boolean
  avatar?: string
}

function MessageBubble({ message, isOwn, avatar }: MessageBubbleProps) {
  const timestamp = new Date(message.sentAt).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <article className={`group flex animate-[message-in_220ms_ease-out_both] gap-2.5 ${isOwn ? 'justify-end' : 'justify-start'}`}>
      {!isOwn && (
        <span className="mt-1 h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 p-[1.5px]">
          <img src={avatar} alt="" className="h-full w-full rounded-full object-cover" />
        </span>
      )}
      <div className={`flex max-w-[82%] flex-col sm:max-w-[72%] ${isOwn ? 'items-end' : 'items-start'}`}>
        <div className={`mb-1 flex items-baseline gap-2 px-1 ${isOwn ? 'flex-row-reverse' : ''}`}>
          <span className="text-[11px] font-medium text-slate-400">{isOwn ? 'You' : message.senderName}</span>
          <time dateTime={message.sentAt} className="text-[10px] text-slate-600">{timestamp}</time>
        </div>
        <p className={`whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-[13px] leading-5 shadow-lg shadow-black/10 transition duration-200 group-hover:shadow-indigo-950/30 sm:px-4 ${isOwn
          ? 'rounded-br-md bg-gradient-to-br from-[#665ce0] to-[#4f70db] text-white'
          : 'rounded-bl-md border border-white/[0.06] bg-[#1a1e2b] text-slate-200'
        }`}>
          {message.text}
        </p>
      </div>
    </article>
  )
}

export default MessageBubble
