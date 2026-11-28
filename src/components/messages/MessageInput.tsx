import { useState, type FormEvent, type KeyboardEvent } from 'react'

interface MessageInputProps {
  onSend: (message: string) => void
  disabled?: boolean
}

const quickEmojis = ['😊', '❤️', '😂', '✨', '👍', '🎉']

function MessageInput({ onSend, disabled = false }: MessageInputProps) {
  const [message, setMessage] = useState('')
  const [emojiPickerOpen, setEmojiPickerOpen] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedMessage = message.trim()
    if (!trimmedMessage || disabled) return
    onSend(trimmedMessage)
    setMessage('')
    setEmojiPickerOpen(false)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      event.currentTarget.form?.requestSubmit()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative border-t border-white/[0.07] bg-[#0e111b]/90 px-3 pb-3 pt-3 sm:px-5 sm:pb-4">
      {emojiPickerOpen && (
        <div role="group" aria-label="Choose an emoji" className="absolute bottom-[calc(100%-8px)] left-4 z-10 flex gap-1 rounded-xl border border-white/10 bg-[#171b29] p-2 shadow-xl shadow-black/40">
          {quickEmojis.map((emoji) => (
            <button key={emoji} type="button" onClick={() => { setMessage((current) => `${current}${emoji}`); setEmojiPickerOpen(false) }} className="rounded-lg p-2 text-lg transition hover:bg-white/10" aria-label={`Add ${emoji}`}>
              {emoji}
            </button>
          ))}
        </div>
      )}
      <div className="flex items-end gap-2 rounded-xl border border-white/[0.08] bg-[#151925] p-2 transition focus-within:border-indigo-400/30 focus-within:shadow-[0_0_0_3px_rgba(99,102,241,0.07)] sm:gap-2.5 sm:p-2.5">
        <button type="button" aria-label="Attachments (coming soon)" title="Attachments coming soon" className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-slate-300">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]"><path d="m7.5 10.8 5-5a2.1 2.1 0 0 1 3 3l-6.7 6.7a3.5 3.5 0 0 1-5-5l6.6-6.6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>
        </button>
        <textarea
          rows={1}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-label="Write a message"
          placeholder="Message..."
          className="max-h-28 min-h-8 flex-1 resize-y bg-transparent py-1.5 text-xs leading-5 text-slate-100 outline-none placeholder:text-slate-600 disabled:opacity-50 sm:text-sm"
        />
        <button
          type="button"
          aria-label="Choose emoji"
          aria-expanded={emojiPickerOpen}
          onClick={() => setEmojiPickerOpen((open) => !open)}
          className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-amber-200"
        >
          ☺
        </button>
        <button
          type="submit"
          disabled={!message.trim() || disabled}
          aria-label="Send message"
          className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#7267f0] to-[#5876ed] text-white shadow-lg shadow-indigo-950/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4"><path d="m17 3-5.1 14-2.7-5.8L3 8.5 17 3Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.4" /><path d="m9.2 11.2 3.6-3.6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.4" /></svg>
        </button>
      </div>
      <p className="mt-2 hidden text-center text-[9px] text-slate-600 sm:block">Enter to send · Shift + Enter for a new line</p>
    </form>
  )
}

export default MessageInput
