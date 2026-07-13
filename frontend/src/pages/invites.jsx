import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'

export default function Invites() {
  const navigate = useNavigate()
  const [invites, setInvites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")

    if (!token) {
      navigate("/login")
      return
    }

    fetch("http://localhost:8000/invites/me", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (res.status === 401) {
          localStorage.removeItem("token")
          navigate("/login")
        }
        return res.json()
      })
      .then(data => setInvites(data))
      .finally(() => setLoading(false))

  }, [])

  const handleAction = async (inviteId, action) => {
    const token = localStorage.getItem("token")

    await fetch(`http://localhost:8000/invites/${inviteId}/${action}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` }
    })

    // Refresh invites
    setInvites(prev =>
      prev.map(inv =>
        inv.invite_id === inviteId
          ? { ...inv, status: action === "accept" ? "accepted" : "rejected" }
          : inv
      )
    )
  }

  if (loading) {
    return (
      <p className="text-sm text-text-secondary">
        Loading your invites...
      </p>
    )
  }

  return (
    <div>

      {/* Header */}
      <div className="flex justify-between items-start gap-4 mb-7">
        <div>
          <h2 className="font-display text-[26px] font-extrabold mb-1 text-text-primary">
            Project Invites
          </h2>
          <p className="text-sm text-text-secondary">
            Manage invitations to collaborate on projects.
          </p>
        </div>
      </div>

      {invites.length === 0 && (
        <div className="bg-white rounded border border-border-light shadow p-6 text-center text-sm text-text-secondary">
          No invites yet.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {invites.map((invite) => (
          <div
            key={invite.invite_id}
            className="bg-white rounded border border-border-light shadow p-[22px] flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-hover hover:border-indigo-200"
          >
            <div className="flex justify-between items-start gap-2">
              <h3 className="font-display text-[15px] font-bold text-text-primary leading-[1.3]">
                {invite.project_title}
              </h3>

              <Badge type={invite.status}>
                {invite.status}
              </Badge>
            </div>

            <div className="flex gap-3 mt-auto">
              {invite.status === "pending" && (
                <>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleAction(invite.invite_id, "accept")}
                  >
                    Accept
                  </Button>
                 
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleAction(invite.invite_id, "reject")}
                  >
                    Reject
                  </Button>
                </>
              )}

              {invite.status !== "pending" && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate(`/app/project/${invite.project_id}`)}
                >
                  View Project →
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}