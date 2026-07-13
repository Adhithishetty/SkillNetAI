import { useNavigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [pendingCount, setPendingCount] = useState(0)

  const navItems = [
    { icon: '🏠', label: 'Dashboard', path: '/app/dashboard' },
    { icon: '👤', label: 'Profile', path: '/app/profile' },
    { icon: '📁', label: 'Previous Projects', path: '/app/previous-projects' },
    { icon: '🎓', label: 'Learning', path: '/app/learning' },
    { icon: '📨', label: 'Invites', path: '/app/invites' }, // NEW
  ]

  const actionItems = [
    { icon: '➕', label: 'Post New Project', path: '/app/new-project' },
    { icon: '📝', label: 'Write Blog', path: '/create-blog' },
    { icon: '🎨', label: 'Design System', path: '/app/design-system' },
  ]

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return

    fetch("http://localhost:8000/invites/me", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        const pending = data.filter(inv => inv.status === "pending").length
        setPendingCount(pending)
      })
      .catch(() => {})
  }, [])

  const handleNav = (path) => {
    navigate(path)
    onClose()
  }

  const handleSignOut = () => {
    localStorage.removeItem("token")
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  const linkBase =
    'flex items-center justify-between gap-3 px-3 py-2.5 rounded-sm text-sm font-medium cursor-pointer transition-all duration-200 border-none bg-none w-full text-left'
  const linkActive = 'bg-white/60 text-primary font-semibold shadow-sm'
  const linkInactive = 'text-text-secondary hover:bg-white/30 hover:text-primary'

  return (
    <>
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-900/40 z-[90]"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-16 bottom-0 left-0 w-60 bg-transparent border-r border-white/20 
          px-3 py-5 flex flex-col gap-1 overflow-y-auto z-[95] transition-transform duration-300
          lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => handleNav(item.path)}
            className={`${linkBase} ${isActive(item.path) ? linkActive : linkInactive}`}
          >
            <div className="flex items-center gap-3">
              <span className="w-5 text-base flex-shrink-0">{item.icon}</span>
              {item.label}
            </div>

            {/* Invite Badge */}
            {item.label === "Invites" && pendingCount > 0 && (
              <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {pendingCount}
              </span>
            )}
          </button>
        ))}

        <div className="h-px bg-white/30 my-2" />
        <p className="text-[10px] font-bold tracking-widest uppercase text-text-muted px-3 mt-1 mb-1">
          Actions
        </p>

        {actionItems.map((item) => (
          <button
            key={item.path}
            onClick={() => handleNav(item.path)}
            className={`${linkBase} ${isActive(item.path) ? linkActive : linkInactive}`}
          >
            <div className="flex items-center gap-3">
              <span className="w-5 text-base flex-shrink-0">{item.icon}</span>
              {item.label}
            </div>
          </button>
        ))}

        <div className="flex-1" />

        <div className="px-3 pb-2">
          <button
            onClick={handleSignOut}
            className={`${linkBase} text-danger hover:bg-red-50 hover:text-danger`}
          >
            <div className="flex items-center gap-3">
              <span className="w-5 text-base flex-shrink-0">⏎</span>
              Sign Out
            </div>
          </button>
        </div>
      </aside>
    </>
  )
}