import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx' 
import Sidebar from './Sidebar.jsx'

export default function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen font-body bg-gradient-to-br from-indigo-400 via-purple-300 to-pink-300">
      <Navbar onToggleSidebar={() => setSidebarOpen((o) => !o)} />

      <div className="flex pt-16 min-h-screen">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main content */}
        <main className="flex-1 lg:ml-60 px-4 md:px-8 py-7 max-w-full overflow-x-hidden bg-transparent">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
