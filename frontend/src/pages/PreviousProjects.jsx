import { useEffect, useState } from "react"
import axios from "axios"
import Badge from "../components/ui/Badge.jsx"

export default function PreviousProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPreviousProjects = async () => {
      try {
        const token = localStorage.getItem("token")

        const res = await axios.get(
          "http://localhost:8000/projects/previous",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        setProjects(res.data)
      } catch (error) {
        console.error("Error fetching previous projects:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPreviousProjects()
  }, [])

  return (
    <div>
      {/* Page header */}
      <div className="mb-7">
        <h2 className="font-display text-[26px] font-extrabold mb-1 text-text-primary">
          Previous Projects
        </h2>
        <p className="text-sm text-text-secondary">
          Your collaboration history and completed work.
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-text-muted text-sm">Loading projects...</p>
      )}

      {/* Empty */}
      {!loading && projects.length === 0 && (
        <div className="p-6 text-text-secondary">
         No completed projects yet.
        </div>
      )}

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white/80 backdrop-blur-md rounded-xl border border-border-light shadow-sm p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
          >
            {/* Title */}
            <div className="text-lg font-semibold text-text-primary mb-1">
              {project.title}
            </div>

            {/* Role */}
            <div className="text-xs text-text-muted mb-3">
              Role: {project.role}
            </div>

            {/* Status + Rating */}
            <div className="flex items-center justify-between mb-3">
              <Badge type="completed">Completed</Badge>

              {project.rating > 0 ? (
                <span className="text-sm font-medium text-purple-600">
                  ⭐ {project.rating}
                </span>
              ) : (
                <span className="text-xs text-text-muted">
                  Not rated yet
                </span>
              )}
            </div>

            {/* Description */}
            <div className="text-sm text-text-secondary line-clamp-3">
              {project.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}