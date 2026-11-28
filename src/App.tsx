import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './auth/useAuth'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import MessagesPage from './pages/MessagesPage'
import SignupPage from './pages/SignupPage'

function ProtectedDashboard() {
  const { user } = useAuth()
  return user ? <DashboardPage /> : <Navigate to="/login" replace />
}

function App() {
  const { storageError } = useAuth()
  const { pathname } = useLocation()
  const isWorkspace = pathname === '/dashboard' || pathname === '/messages'

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080a12] text-[#f5f6ff]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(72,73,186,0.2),transparent_65%)]" />
      <div className="relative">
        {!isWorkspace && <Navbar />}
        {storageError && (
          <div role="alert" className="mx-auto max-w-3xl px-5 pb-3 text-center text-sm text-rose-300">
            {storageError}
          </div>
        )}
        <Routes>
          <Route path="/" element={<main><Hero /></main>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/dashboard" element={<ProtectedDashboard />} />
          <Route path="/messages" element={<ProtectedMessages />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        {!isWorkspace && <Footer />}
      </div>
    </div>
  )
}

function ProtectedMessages() {
  const { user } = useAuth()
  return user ? <MessagesPage /> : <Navigate to="/login" replace />
}

export default App
