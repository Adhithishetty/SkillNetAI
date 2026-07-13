import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'


export default function Navbar({ onToggleSidebar }) {
  const navigate = useNavigate()
  const [initials, setInitials] = useState('U')
  const [notificationCount, setNotificationCount] = useState(0)

  useEffect(() => {
  const authData = sessionStorage.getItem("skillnet_auth");

  if (!authData) return;

  try {
    const parsed = JSON.parse(authData);

    // Set profile initial
    if (parsed?.username) {
      const firstLetter = parsed.username.trim().charAt(0).toUpperCase();
      setInitials(firstLetter);
    }

    const token = localStorage.getItem("token");

    // 🔔 Fetch all notifications
fetch("http://localhost:8000/notifications/me", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
})
  .then((res) => res.json())
  .then((data) => {
    if (!Array.isArray(data)) return;

    const unread = data.filter((n) => n.is_read === false);

    setNotificationCount(unread.length);
  })
  .catch((err) => console.error("Notification fetch error:", err));

    
  } catch (err) {
    console.error("Error parsing user data:", err);
  }
}, []);

  const handleSignOut = () => {
    sessionStorage.removeItem('skillnet_auth')
    localStorage.removeItem('token')
    navigate('/')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-border-light flex items-center px-5 gap-4 z-[100] shadow-sm">

      {/* Mobile menu toggle */}
      <button
        onClick={onToggleSidebar}
        className="lg:hidden flex items-center justify-center w-[38px] h-[38px] rounded-sm bg-surface-2 border border-border text-text-secondary text-lg hover:bg-gradient-soft hover:text-primary transition-all flex-shrink-0"
        aria-label="Toggle menu"
      >
        ☰
      </button>

      {/* Logo */}
      <div
        onClick={() => navigate('/app/dashboard')}
        className="font-display text-[18px] font-extrabold text-gradient flex-shrink-0 cursor-pointer"
      >
        SkillNetAI
      </div>

     

      {/* Right actions */}
      <div className="flex items-center gap-2.5 ml-auto mr-2">

        {/* 🔔 Notification Bell */}
        <button
          onClick={async () => {
  const token = localStorage.getItem("token")

  try {
    await fetch("http://localhost:8000/notifications/read-all", {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    setNotificationCount(0)
    navigate('/app/notifications')

  } catch (err) {
    console.error("Mark read error:", err)
  }
}}
          className="relative w-[38px] h-[38px] rounded-sm bg-surface-2 border border-border flex items-center justify-center text-text-secondary hover:bg-gradient-soft hover:text-primary transition-all cursor-pointer"
        >
          🔔

          {notificationCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 shadow">
              {notificationCount > 9 ? "9+" : notificationCount}
            </span>
          )}
        </button>

        {/* 👤 Dynamic Profile Circle */}
        <div
          onClick={() => navigate('/app/profile')}
          className="w-9 h-9 rounded-full bg-gradient flex items-center justify-center text-white text-[13px] font-bold cursor-pointer border-2 border-white shadow font-display hover:opacity-90 transition-opacity"
        >
          {initials}
        </div>
      </div>
    </nav>
  )
}