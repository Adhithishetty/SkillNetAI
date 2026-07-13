import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import { filterChips } from '../data.js'

export default function Dashboard() {
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState('All Projects')
  const [user, setUser] = useState(null)
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [sentInvites, setSentInvites] = useState([])

  useEffect(() => {
    const token = localStorage.getItem("token")

    if (!token) {
      navigate("/login")
      return
    }

    const fetchData = async () => {
      try {
        // ---------- FETCH USER ----------
        const userRes = await fetch("http://localhost:8000/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        })

        if (!userRes.ok) {
          throw new Error("User fetch failed")
        }

        const userData = await userRes.json()
        setUser(userData)

        // ---------- FETCH PROJECTS ----------
        const projectRes = await fetch("http://localhost:8000/projects", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        })

        if (!projectRes.ok) {
          setProjects([])
        } else {
          const projectData = await projectRes.json()
          setProjects(Array.isArray(projectData) ? projectData : [])
          // ---------- FETCH SENT INVITES ----------
const sentRes = await fetch("http://localhost:8000/invites/sent", {
  method: "GET",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  }
})

if (sentRes.ok) {
  const sentData = await sentRes.json()
  setSentInvites(Array.isArray(sentData) ? sentData : [])
}
        }

      } catch (err) {
        console.error("Dashboard error:", err)
        setUser(null)
        setProjects([])
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [navigate])

  if (loading) {
    return (
      <div className="text-sm text-text-secondary">
        Loading dashboard...
      </div>
    )
  }

  const safeProjects = Array.isArray(projects) ? projects : []

  const filteredProjects =
    activeFilter === "All Projects"
      ? safeProjects
      : safeProjects.filter(
          p => p.status === activeFilter.toLowerCase()
        )

  const stats = [
    {
      label: 'Active Projects',
      value: (user?.total_projects || 0) - (user?.completed_projects || 0),
      change: `${user?.completed_projects || 0} completed`
    },
    {
      label: 'Collaborations',
      value: filteredProjects.length,
      change: 'Based on filter'
    },
    {
      label: 'Avg. Rating',
      value: user?.rating || 0,
      change: 'Project performance'
    },
    {
      label: 'Connections',
      value: user?.experience || 0,
      change: 'Experience Level'
    },
  ]

  return (
  <div className="min-h-screen bg-transparent">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-7">
        <div>
          <h2 className="font-display text-[26px] font-extrabold mb-1 text-text-primary">
            Good to see you, {user?.username || "User"} 👋
          </h2>
          <p className="text-sm text-text-secondary">
            Here's what's happening with your projects today.
          </p>
        </div>
        <Button variant="primary" onClick={() => navigate('/app/new-project')}>
          + Post New Project
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white/70 backdrop-blur-md rounded border border-border-light shadow-sm p-5">
            <div className="text-[12px] font-semibold text-text-muted tracking-wider uppercase mb-2">
              {s.label}
            </div>
            <div className="font-display text-[28px] font-extrabold text-text-primary leading-none mb-1.5">
              {s.value}
            </div>
            <div className="text-xs text-success font-medium">
              {s.change}
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2.5 mb-6 overflow-x-auto scrollbar-hide flex-nowrap md:flex-wrap pb-1">
        <span className="text-[13px] font-semibold text-text-muted mr-1 flex-shrink-0">
          Filter:
        </span>
        {filterChips.map((chip) => (
          <button
            key={chip}
            onClick={() => setActiveFilter(chip)}
            className={`
              flex-shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 border
              ${activeFilter === chip
                ? 'bg-gradient text-white border-transparent'
                : 'bg-white/70 backdrop-blur-md border-border text-text-secondary hover:border-primary hover:text-primary'
              }
            `}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredProjects.length === 0 && (
          <div className="bg-white/70 backdrop-blur-md rounded border border-border-light shadow p-6 text-center text-sm text-text-secondary col-span-full">
            No projects yet. Start by posting a new one.
          </div>
        )}

        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => navigate(`/app/project/${project.id}`)}
            className="bg-white/70 backdrop-blur-md rounded border border-border-light shadow p-[22px] flex flex-col gap-3 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-hover hover:border-indigo-200"
          >
            <div className="flex justify-between items-start gap-2">

  <div>
    {/* ROLE BADGE */}
    {project.role && (
      <div
        className={`text-[11px] font-semibold px-2 py-1 rounded-full inline-block mb-2
          ${project.role === "owner"
            ? "bg-purple-100 text-purple-600"
            : "bg-blue-100 text-blue-600"
          }`}
      >
        {project.role === "owner" ? "Owner" : "Collaborator"}
      </div>
    )}

    <h3 className="font-display text-[15px] font-bold text-text-primary leading-[1.3]">
      {project.title}
    </h3>
  </div>

  <Badge type={project.status}>
    {project.status}
  </Badge>
</div>

            <p className="text-[13px] text-text-secondary leading-[1.6] line-clamp-2">
              {project.description}
            </p>

            <div className="flex justify-between items-center mt-auto">
              <div className="flex items-center gap-1 text-xs text-text-secondary">
                <span className="text-warning text-[13px] tracking-wide">
                  {project.stars}
                </span>
                <span className="ml-1">
                  {[1,2,3,4,5].map((star) => (
                    <span key={star}>
                    {star <= (project.rating || 0) ? "⭐" : "☆"}
                    </span>
                   ))}
                </span>
              </div>

              <Button
                variant={project.status === 'completed' ? 'secondary' : 'primary'}
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  navigate(`/app/project/${project.id}`)
                }}
              >
                Explore →
              </Button>
            </div>
          </div>
        ))}
      </div>
            {/* Sent Invites Section */}
      {sentInvites.length > 0 && (
        <div className="mt-10">
          <h3 className="text-lg font-bold mb-4">Sent Invites</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sentInvites.map((invite) => (
              <div
                key={invite.invite_id}
                className="bg-white/70 backdrop-blur-md border border-border-light rounded p-4 shadow-sm"
              >
                <div className="font-semibold text-text-primary">
                  {invite.project_title}
                </div>

                <div className="text-sm text-text-secondary">
                  Invited: {invite.invited_user}
                </div>

                <div
                  className={`mt-2 text-xs font-semibold px-2 py-1 inline-block rounded-full
                    ${
                      invite.status === "accepted"
                        ? "bg-green-100 text-green-600"
                        : invite.status === "rejected"
                        ? "bg-red-100 text-red-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                >
                  {invite.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}






// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import Badge from '../components/ui/Badge.jsx'
// import Button from '../components/ui/Button.jsx'
// import { projects, filterChips } from '../data.js'

// const stats = [
//   { label: 'Active Projects', value: '4', change: '↑ 2 this month' },
//   { label: 'Collaborations', value: '12', change: '↑ 3 new requests' },
//   { label: 'Avg. Rating', value: '4.8', change: '⭐ Top 5%' },
//   { label: 'Connections', value: '87', change: '↑ 6 this week' },
// ]

// export default function Dashboard() {
//   const navigate = useNavigate()
//   const [activeFilter, setActiveFilter] = useState('All Projects')

//   return (
//     <div>
//       {/* Page header */}
//       <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-7">
//         <div>
//           <h2 className="font-display text-[26px] font-extrabold mb-1 text-text-primary">Good morning, Alex 👋</h2>
//           <p className="text-sm text-text-secondary">Here's what's happening with your projects today.</p>
//         </div>
//         <Button variant="primary" onClick={() => navigate('/app/new-project')}>
//           + Post New Project
//         </Button>
//       </div>

//       {/* Stats row */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//         {stats.map((s) => (
//           <div key={s.label} className="bg-white rounded border border-border-light shadow-sm p-5">
//             <div className="text-[12px] font-semibold text-text-muted tracking-wider uppercase mb-2">{s.label}</div>
//             <div className="font-display text-[28px] font-extrabold text-text-primary leading-none mb-1.5">{s.value}</div>
//             <div className="text-xs text-success font-medium">{s.change}</div>
//           </div>
//         ))}
//       </div>

//       {/* Filters */}
//       <div className="flex items-center gap-2.5 mb-6 overflow-x-auto scrollbar-hide flex-nowrap md:flex-wrap pb-1">
//         <span className="text-[13px] font-semibold text-text-muted mr-1 flex-shrink-0">Filter:</span>
//         {filterChips.map((chip) => (
//           <button
//             key={chip}
//             onClick={() => setActiveFilter(chip)}
//             className={`
//               flex-shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 border
//               ${activeFilter === chip
//                 ? 'bg-gradient text-white border-transparent'
//                 : 'bg-white border-border text-text-secondary hover:border-primary hover:text-primary'
//               }
//             `}
//           >
//             {chip}
//           </button>
//         ))}
//       </div>

//       {/* Projects grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
//         {projects.map((project) => (
//           <div
//             key={project.id}
//             onClick={() => navigate(`/app/project/${project.id}`)}
//             className="bg-white rounded border border-border-light shadow p-[22px] flex flex-col gap-3 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-hover hover:border-indigo-200"
//           >
//             <div className="flex justify-between items-start gap-2">
//               <h3 className="font-display text-[15px] font-bold text-text-primary leading-[1.3]">{project.title}</h3>
//               <Badge type={project.status}>{project.status === 'ongoing' ? 'Ongoing' : 'Completed'}</Badge>
//             </div>

//             <p className="text-[13px] text-text-secondary leading-[1.6] line-clamp-2">{project.description}</p>

//             <div className="flex flex-wrap gap-1.5">
//               {project.tags.map((tag) => (
//                 <span
//                   key={tag}
//                   className="inline-flex items-center px-2.5 py-0.5 bg-gradient-soft text-primary border border-indigo-200 rounded text-[11px] font-medium"
//                 >
//                   {tag}
//                 </span>
//               ))}
//             </div>

//             <div className="flex justify-between items-center mt-auto">
//               <div className="flex items-center gap-1 text-xs text-text-secondary">
//                 <span className="text-warning text-[13px] tracking-wide">{project.stars}</span>
//                 <span className="ml-1">{project.rating}</span>
//               </div>
//               <Button
//                 variant={project.status === 'completed' ? 'secondary' : 'primary'}
//                 size="sm"
//                 onClick={(e) => {
//                   e.stopPropagation()
//                   navigate(`/app/project/${project.id}`)
//                 }}
//               >
//                 Explore →
//               </Button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }
