 import { useEffect, useState } from "react"

export default function Notifications() {
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    const token = localStorage.getItem("token")

    fetch("http://localhost:8000/notifications/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(data => setNotifications(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Notifications</h2>

      {notifications.length === 0 && (
        <p>No notifications yet</p>
      )}

      <div className="flex flex-col gap-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className="bg-white/70 backdrop-blur-md p-4 rounded-lg border"
          >
            {n.message}
          </div>
        ))}
      </div>
    </div>
  )
} 