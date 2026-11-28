import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'

type DashboardSection = 'messages' | 'friends' | 'settings'

const friends = [
  { name: 'Alex Morgan', status: 'Online', initials: 'AM', color: 'from-violet-500 to-indigo-500', online: true },
  { name: 'Jamie Lee', status: 'Online', initials: 'JL', color: 'from-cyan-500 to-blue-500', online: true },
  { name: 'Taylor Kim', status: 'Away · 12m ago', initials: 'TK', color: 'from-rose-500 to-orange-400', online: false },
  { name: 'Sam Rivera', status: 'Online', initials: 'SR', color: 'from-emerald-500 to-teal-500', online: true },
]

const conversations = [
  { name: 'Alex Morgan', message: 'That sounds like a plan!', time: 'now', initials: 'AM', color: 'from-violet-500 to-indigo-500', online: true, unread: 2 },
  { name: 'Jamie Lee', message: 'Sent you the designs', time: '2m', initials: 'JL', color: 'from-cyan-500 to-blue-500', online: true, unread: 0 },
  { name: 'Design pals', message: 'Sam: love this direction', time: '18m', initials: 'DP', color: 'from-rose-500 to-orange-400', online: false, unread: 0 },
  { name: 'Taylor Kim', message: 'See you this weekend!', time: '1h', initials: 'TK', color: 'from-amber-400 to-rose-400', online: false, unread: 0 },
]

const navigation: { id: DashboardSection; label: string; icon: string }[] = [
  { id: 'messages', label: 'Messages', icon: 'M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v7a2.5 2.5 0 0 1-2.5 2.5h-5l-5 3v-3h-1A2.5 2.5 0 0 1 4 12.5z' },
  { id: 'friends', label: 'Friends', icon: 'M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20m11-15.5a3 3 0 0 1 0 5.8M20 20v-1.5a3.5 3.5 0 0 0-2.5-3.35M10 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z' },
  { id: 'settings', label: 'Settings', icon: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0-5v2m0 13v2m9-8h-2m-14 0H3m15.36-6.36-1.42 1.42M7.06 16.94l-1.42 1.42m12.72 0-1.42-1.42M7.06 7.06 5.64 5.64' },
]

function Avatar({ initials, color, online, size = 'h-10 w-10' }: { initials: string; color: string; online?: boolean; size?: string }) {
  return (
    <span className={`relative flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${color} ${size} text-xs font-semibold text-white`}>
      {initials}
      {online && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#11141f] bg-emerald-400" />}
    </span>
  )
}

function DashboardPage() {
  const { user, logOut } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedSection = searchParams.get('section')
  const section: DashboardSection = requestedSection === 'friends' || requestedSection === 'settings'
    ? requestedSection
    : 'messages'
  const [selectedConversation, setSelectedConversation] = useState(conversations[0])
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)

  function setSection(nextSection: DashboardSection) {
    setSearchParams(nextSection === 'messages' ? {} : { section: nextSection }, { replace: true })
  }

  return (
    <main className="min-h-screen bg-[#080a12] text-[#f5f6ff]">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col lg:flex-row">
        <aside className="flex shrink-0 flex-col border-b border-white/[0.07] bg-[#0d1019] px-4 py-4 lg:min-h-screen lg:w-[250px] lg:border-b-0 lg:border-r lg:px-5 lg:py-6">
          <div className="flex items-center justify-between lg:block">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-indigo-950/50">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5"><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5h-4l-4.5 3v-3h-.5A2.5 2.5 0 0 1 5 13.5z" fill="none" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" /></svg>
              </span>
              <span className="text-lg font-semibold tracking-[-0.04em] text-white">chatty</span>
            </Link>
            <span className="rounded-full border border-emerald-400/15 bg-emerald-400/[0.07] px-2.5 py-1 text-[10px] font-medium text-emerald-300 lg:mt-7 lg:inline-flex">YOUR SPACE</span>
          </div>

          <nav aria-label="Dashboard navigation" className="mt-4 flex gap-2 overflow-x-auto lg:mt-5 lg:flex-col lg:gap-1">
            {navigation.map((item) => {
              const active = section === item.id
              const className = `flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition lg:w-full ${active ? 'bg-indigo-400/[0.12] text-indigo-200' : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'}`
              const icon = <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]"><path d={item.icon} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" /></svg>
              return item.id === 'messages'
                ? <Link key={item.id} to="/messages" aria-current={active ? 'page' : undefined} className={className}>{icon}{item.label}</Link>
                : <button key={item.id} type="button" aria-current={active ? 'page' : undefined} onClick={() => setSection(item.id)} className={className}>{icon}{item.label}</button>
            })}
          </nav>

          <div className="mt-5 hidden border-t border-white/[0.07] pt-5 lg:block">
            <div className="mb-3 flex items-center justify-between px-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Online friends</p>
              <span className="text-[10px] text-slate-600">{friends.filter((friend) => friend.online).length}</span>
            </div>
            <div className="space-y-1">
              {friends.filter((friend) => friend.online).slice(0, 3).map((friend) => (
                <button key={friend.name} type="button" onClick={() => setSection('friends')} className="flex w-full items-center gap-2.5 rounded-lg px-1.5 py-2 text-left transition hover:bg-white/[0.04]">
                  <Avatar initials={friend.initials} color={friend.color} online size="h-8 w-8" />
                  <span className="truncate text-xs text-slate-300">{friend.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3 border-t border-white/[0.07] pt-4 lg:mt-auto">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#9d8aff] to-[#69b9ff] text-xs font-semibold text-white">
              {user?.username.slice(0, 2).toUpperCase()}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-medium text-slate-200">{user?.username}</span>
              <span className="block truncate text-[10px] text-slate-500">Personal account</span>
            </span>
            <button type="button" onClick={logOut} className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-medium text-slate-400 transition hover:bg-white/[0.06] hover:text-white" aria-label="Log out">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]"><path d="M8 3H4.5A1.5 1.5 0 0 0 3 4.5v11A1.5 1.5 0 0 0 4.5 17H8m4-3 4-4-4-4m4 4H7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </aside>

        <section className="min-w-0 flex-1 px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
          <div className="mx-auto max-w-6xl">
            <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm text-indigo-300">Your space, your people</p>
                <h1 className="mt-1 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">Welcome, {user?.username}.</h1>
                <p className="mt-2 text-sm text-slate-400">Good to have you here. What’s on your mind?</p>
              </div>
              <div className="hidden items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-slate-400 sm:flex">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {friends.filter((friend) => friend.online).length} friends online
              </div>
            </header>

            {section === 'messages' && (
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)]">
                <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10131e]">
                  <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
                    <div>
                      <h2 className="text-sm font-semibold text-white">Recent messages</h2>
                      <p className="mt-1 text-xs text-slate-500">Your conversations, all in one place</p>
                    </div>
                    <button type="button" onClick={() => setSection('friends')} className="rounded-lg border border-white/[0.08] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-indigo-400/30 hover:text-white">Find friends</button>
                  </div>
                  <div className="divide-y divide-white/[0.05]">
                    {conversations.map((conversation) => (
                      <button
                        key={conversation.name}
                        type="button"
                        onClick={() => setSelectedConversation(conversation)}
                        className={`flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-white/[0.035] ${selectedConversation.name === conversation.name ? 'bg-indigo-400/[0.06]' : ''}`}
                      >
                        <Avatar initials={conversation.initials} color={conversation.color} online={conversation.online} />
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-3">
                            <span className="truncate text-sm font-medium text-slate-200">{conversation.name}</span>
                            <span className="shrink-0 text-[10px] text-slate-500">{conversation.time}</span>
                          </span>
                          <span className="mt-1 block truncate text-xs text-slate-500">{conversation.message}</span>
                        </span>
                        {conversation.unread > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-500 px-1 text-[10px] font-semibold text-white">{conversation.unread}</span>}
                      </button>
                    ))}
                  </div>
                </section>

                <section className="flex min-h-[300px] flex-col rounded-2xl border border-white/[0.08] bg-[#10131e] p-5">
                  <div className="flex items-center gap-3 border-b border-white/[0.07] pb-4">
                    <Avatar initials={selectedConversation.initials} color={selectedConversation.color} online={selectedConversation.online} size="h-9 w-9" />
                    <div>
                      <h2 className="text-sm font-semibold text-slate-100">{selectedConversation.name}</h2>
                      <p className="mt-0.5 text-[10px] text-slate-500">{selectedConversation.online ? 'Online now' : 'Recent conversation'}</p>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-center gap-3 py-5">
                    <p className="text-center text-[10px] font-medium uppercase tracking-[0.12em] text-slate-600">Today</p>
                    <div className="max-w-[90%] self-start rounded-2xl rounded-bl-md border border-white/[0.06] bg-[#1a1e2b] px-3.5 py-2.5 text-xs leading-5 text-slate-300">
                      Hey! I found that little coffee place we were talking about ☕
                    </div>
                    <div className="max-w-[90%] self-end rounded-2xl rounded-br-md bg-gradient-to-br from-[#645ce0] to-[#506ddd] px-3.5 py-2.5 text-xs leading-5 text-white">
                      That sounds like a plan!
                    </div>
                  </div>
                  <p className="rounded-lg border border-white/[0.06] bg-[#0b0e17] px-3 py-2.5 text-xs text-slate-600">Messaging will be available soon</p>
                </section>

                <section className="rounded-2xl border border-white/[0.08] bg-[#10131e] p-5 xl:col-span-2">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-semibold text-white">Friends</h2>
                      <p className="mt-1 text-xs text-slate-500">A few familiar faces to say hello to</p>
                    </div>
                    <button type="button" onClick={() => setSection('friends')} className="text-xs font-medium text-indigo-300 transition hover:text-indigo-200">See all</button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {friends.map((friend) => (
                      <div key={friend.name} className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] p-3">
                        <Avatar initials={friend.initials} color={friend.color} online={friend.online} size="h-9 w-9" />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-slate-200">{friend.name}</p>
                          <p className={`mt-0.5 text-[10px] ${friend.online ? 'text-emerald-400' : 'text-slate-500'}`}>{friend.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {section === 'friends' && (
              <section className="rounded-2xl border border-white/[0.08] bg-[#10131e]">
                <div className="border-b border-white/[0.07] px-5 py-4">
                  <h2 className="text-sm font-semibold text-white">Your friends</h2>
                  <p className="mt-1 text-xs text-slate-500">Stay close to the people who make your day.</p>
                </div>
                <div className="grid gap-3 p-5 sm:grid-cols-2 xl:grid-cols-3">
                  {friends.map((friend) => (
                    <article key={friend.name} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                      <Avatar initials={friend.initials} color={friend.color} online={friend.online} />
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-medium text-slate-200">{friend.name}</h3>
                        <p className={`mt-1 text-xs ${friend.online ? 'text-emerald-400' : 'text-slate-500'}`}>{friend.status}</p>
                      </div>
                      <button type="button" onClick={() => { setSelectedConversation(conversations.find((conversation) => conversation.name === friend.name) ?? conversations[0]); setSection('messages') }} className="rounded-lg border border-white/[0.08] px-3 py-2 text-xs text-slate-300 transition hover:border-indigo-400/30 hover:text-white">Message</button>
                    </article>
                  ))}
                </div>
                <p className="mx-5 mb-5 rounded-lg border border-dashed border-white/[0.1] px-4 py-3 text-center text-xs text-slate-500">More ways to find and add friends are coming soon.</p>
              </section>
            )}

            {section === 'settings' && (
              <section className="max-w-2xl rounded-2xl border border-white/[0.08] bg-[#10131e]">
                <div className="border-b border-white/[0.07] px-5 py-4">
                  <h2 className="text-sm font-semibold text-white">Settings</h2>
                  <p className="mt-1 text-xs text-slate-500">Manage your profile and preferences.</p>
                </div>
                <div className="space-y-5 p-5">
                  <div>
                    <p className="text-xs font-medium text-slate-300">Username</p>
                    <p className="mt-2 rounded-lg border border-white/[0.07] bg-[#0b0e17] px-3.5 py-3 text-sm text-slate-400">{user?.username}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-300">Email address</p>
                    <p className="mt-2 rounded-lg border border-white/[0.07] bg-[#0b0e17] px-3.5 py-3 text-sm text-slate-400">{user?.email}</p>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                    <div>
                      <p className="text-sm font-medium text-slate-200">Friend activity</p>
                      <p className="mt-1 text-xs text-slate-500">Show when friends come online</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={notificationsEnabled}
                      aria-label="Show friend activity"
                      onClick={() => setNotificationsEnabled((enabled) => !enabled)}
                      className={`relative h-6 w-11 rounded-full transition ${notificationsEnabled ? 'bg-indigo-500' : 'bg-slate-700'}`}
                    >
                      <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${notificationsEnabled ? 'left-6' : 'left-1'}`} />
                    </button>
                  </div>
                  <div className="border-t border-white/[0.07] pt-5">
                    <button type="button" onClick={logOut} className="rounded-lg border border-rose-400/20 px-4 py-2.5 text-sm font-medium text-rose-300 transition hover:bg-rose-400/[0.08]">Log out</button>
                  </div>
                </div>
              </section>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

export default DashboardPage
