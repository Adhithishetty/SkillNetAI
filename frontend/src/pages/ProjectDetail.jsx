import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'

export default function ProjectDetail() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [rated, setRated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")

    if (!token) {
      navigate("/login")
      return
    }

    fetch(`http://localhost:8000/projects/${id}`, {
  headers: {
    Authorization: `Bearer ${token}`
  }
})
  .then(res => {
    if (!res.ok) throw new Error("Failed to fetch project")
    return res.json()
  })
  .then(data => {
    setProject(data)

    if (data.already_rated) {
      setRated(true)
    }
  })
  .catch(err => {
    console.error("Project fetch error:", err)
    navigate("/app/dashboard")
  })
  .finally(() => setLoading(false))

  }, [id, navigate])

  if (loading || !project) {
    return <div className="text-sm text-text-secondary">Loading project...</div>
  }

  return (
    <div>
      <Button
        variant="ghost"
        onClick={() => navigate('/app/dashboard')}
        className="mb-5"
      >
        ← Back to Projects
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">

        {/* Main Section */}
        <div className="bg-white rounded-lg shadow border border-border-light p-8">

          <div className="flex justify-between items-start gap-4 mb-4">
            <h2 className="font-display text-[26px] font-extrabold text-text-primary">
              {project.title}
            </h2>
            <Badge type={project.status}>
              {project.status}
            </Badge>
          </div>

          {/* Owner */}
          <div className="flex items-center gap-3 py-4 border-t border-b border-border-light my-5">
            <div className="w-11 h-11 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold">
              {project.owner?.username?.charAt(0).toUpperCase()}
            </div>

            <div>
              <div className="font-semibold text-[15px]">
                {project.owner?.username}
              </div>
              <div className="text-xs text-text-muted">
                Owner
              </div>
            </div>

            <div className="ml-auto text-right">

  {/* Current Rating */}
  <div className="text-xs text-text-muted mb-1">
    Rating: {project.rating || 0}
  </div>

 {/* ⭐ SHOW STARS FOR COLLABORATOR */}
{project.your_role === "collaborator" && (
  <div className="flex gap-1 justify-end">
    {[1,2,3,4,5].map(star => (
      <button
        key={star}
        className="text-lg hover:scale-110 transition"
        onClick={async () => {
          const token = localStorage.getItem("token")

          const res = await fetch(
            `http://localhost:8000/projects/${project.id}/rate/${star}`,
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          )

          if (!res.ok) {
            alert("Error rating owner")
            return
          }

          alert(`You rated owner ${star}⭐`)

          setProject(prev => ({
            ...prev,
            rating: star
          }))
        }}
      >
        ⭐
      </button>
    ))}
  </div>
)}
</div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h4 className="text-[13px] font-bold text-text-muted uppercase tracking-[0.06em] mb-2.5">
              Description
            </h4>
            <p className="text-sm text-text-secondary leading-[1.8]">
              {project.description}
            </p>
          </div>

          {/* Required Skills */}
          <div className="mb-6">
            <h4 className="text-[13px] font-bold text-text-muted uppercase tracking-[0.06em] mb-2.5">
              Required Skills
            </h4>

            <div className="flex flex-wrap gap-1.5">
              {project.required_skills
                ?.split(",")
                .map(skill => skill.trim())
                .filter(Boolean)
                .map(skill => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-2.5 py-0.5 bg-gradient-soft text-primary border border-indigo-200 rounded text-[11px] font-medium"
                  >
                    {skill}
                  </span>
                ))
              }
            </div>
          </div>

          {/* Role Button */}
         <div className="flex flex-wrap gap-3 mt-7">

  {project.your_role === "owner" && project.status !== "completed" && (
    <Button
      variant="primary"
      size="lg"
      onClick={async () => {
        const token = localStorage.getItem("token")

        await fetch(`http://localhost:8000/projects/${project.id}/complete`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        setProject({ ...project, status: "completed" })
      }}
    >
      ✅ Mark as Completed
    </Button>
  )}

  {project.status === "completed" && (
    <Button variant="secondary" size="lg" disabled>
      🎉 Project Completed
    </Button>
  )}
  <Button
  variant="secondary"
  size="lg"
  onClick={() => navigate(`/app/chat/${project.id}`)}
>
  💬 Open Chat
</Button>
        </div>   {/* CLOSE MAIN CARD */}
    </div>     {/* CLOSE GRID LEFT SIDE */}

    {/* Sidebar */}
        <div className="bg-white rounded shadow border border-border-light p-[22px]">
          <h4 className="text-[14px] font-bold mb-3.5 text-text-primary">
            Team Members
          </h4>

          <div className="flex flex-col gap-3">

            {/* Owner */}
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold text-[13px]">
                {project.owner?.username?.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="text-[13px] font-semibold">
                  {project.owner?.username}
                </div>
                <div className="text-[11px] text-text-muted">
                  Owner
                </div>
              </div>
            </div>

            {/* Collaborators */}
            {project.collaborators?.map(member => (
  <div key={member.id} className="flex flex-col gap-1">

    {/* Collaborator Info */}
    <div className="flex items-center gap-2.5">
      <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-[13px]">
        {member.username.charAt(0).toUpperCase()}
      </div>

      <div>
        <div className="text-[13px] font-semibold">
          {member.username}
        </div>
        <div className="text-[11px] text-text-muted">
          Collaborator
        </div>
      </div>

      {/* 👉 SHOW THEIR RATING */}
      <div className="ml-auto text-[11px] text-text-muted">
        ⭐ {member.rating || 0}
      </div>
    </div>

    {/* ⭐ OWNER CAN RATE COLLABORATOR */}
    {project.your_role === "owner" && project.status === "completed" && (
      <div className="flex gap-1 ml-11">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            className="text-lg hover:scale-110 transition"
            onClick={async () => {
              const token = localStorage.getItem("token")

              const res = await fetch(
                `http://localhost:8000/projects/${project.id}/rate-user/${member.id}/${star}`,
                {
                  method: "POST",
                  headers: {
                    Authorization: `Bearer ${token}`
                  }
                }
              )

              if (!res.ok) {
                alert("Error rating collaborator")
                return
              }

              alert(`You rated ${member.username} ${star}⭐`)

              // 🔥 refresh UI
            window.location.reload()
            }}
          >
            ⭐
          </button>
        ))}
      </div>
    )}

  </div>
))}

          </div>
        </div>

      </div>
    </div>
  )
}