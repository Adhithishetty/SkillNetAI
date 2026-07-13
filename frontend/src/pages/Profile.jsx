import { useState, useEffect } from "react"
import Badge from "../components/ui/Badge.jsx"
import Button from "../components/ui/Button.jsx"

export default function Profile() {
  const [user, setUser] = useState(null)
  const [projects, setProjects] = useState([])
  const [editMode, setEditMode] = useState(false)

  const [form, setForm] = useState({
    username: "",
    experience: 0,
    skills: "",
    about: ""
  })

  const fetchProfile = async () => {
    const token = localStorage.getItem("token")
    if (!token) return

    const res = await fetch("http://localhost:8000/me", {
      headers: { Authorization: `Bearer ${token}` }
    })

    const data = await res.json()
    setUser(data)

    setForm({
      username: data.username || "",
      experience: data.experience || 0,
      skills: data.skills || "",
      about: data.about || ""
    })
  }
  const handleImageUpload = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append("file", file);

  const token = localStorage.getItem("token");

  await fetch("http://127.0.0.1:8000/me/profile-image", {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  fetchProfile();
};

  const fetchProjects = async () => {
    const token = localStorage.getItem("token")
    if (!token) return

    const res = await fetch("http://localhost:8000/projects", {
      headers: { Authorization: `Bearer ${token}` }
    })

    const data = await res.json()
    setProjects(Array.isArray(data) ? data : [])
  }

  useEffect(() => {
    fetchProfile()
    fetchProjects()
  }, [])

  const handleSave = async () => {
    const token = localStorage.getItem("token")

    const res = await fetch("http://localhost:8000/me", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    })

    if (res.ok) {
      setEditMode(false)
      fetchProfile()
    }
  }

  if (!user) {
    return <div className="text-sm text-text-secondary">Loading profile...</div>
  }

  const activeProjects = projects.filter(p => p.status !== "completed")
  const skillList = form.skills
    ? form.skills.split(",").map(s => s.trim()).filter(Boolean)
    : []

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-start gap-4 mb-7">
        <div>
          <h2 className="font-display text-[26px] font-extrabold mb-1 text-text-primary">
            My Profile
          </h2>
          <p className="text-sm text-text-secondary">
            Manage your profile information.
          </p>
        </div>

        {editMode ? (
          <Button variant="primary" onClick={handleSave}>
            ✓ Save Changes
          </Button>
        ) : (
          <Button variant="secondary" onClick={() => setEditMode(true)}>
            ✏️ Edit Profile
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6 items-start">

        {/* LEFT CARD */}
        <div className="bg-white rounded-lg border border-border-light shadow p-8 text-center">

          <div className="flex flex-col items-center gap-4">

  {/* Profile Image */}
  <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-purple-400 shadow-md">
    {user.profile_image ? (
      <img
        src={`http://127.0.0.1:8000/${user.profile_image}`}
        alt="Profile"
        className="w-full h-full object-cover"
      />
    ) : (
      <div className="w-full h-full bg-purple-500 flex items-center justify-center text-white text-3xl font-bold">
        {user.username?.charAt(0).toUpperCase()}
      </div>
    )}
  </div>

</div>

          {editMode ? (
            <input
              type="text"
              value={form.username}
              onChange={(e) =>
                setForm({ ...form, username: e.target.value })
              }
              className="border rounded px-2 py-1 text-center font-bold mb-2"
            />
          ) : (
            <div className="font-display text-xl font-extrabold mb-1">
              {user.username}
            </div>
          )}

          <div className="text-[13px] text-text-muted mb-4">
            🎓 {user.college}
          </div>

          <div className="flex justify-center gap-6 py-4 border-t border-b border-border-light mb-5">
            <div className="text-center">
              <span className="font-display text-xl font-extrabold block">
                {user.rating?.toFixed(1) || 0}
              </span>
              <span className="text-[11px] text-text-muted">Rating</span>
            </div>

            <div className="text-center">
              <span className="font-display text-xl font-extrabold block">
                {projects.length}
              </span>
              <span className="text-[11px] text-text-muted">Projects</span>
            </div>

            <div className="text-center">
              {editMode ? (
                <input
                  type="number"
                  value={form.experience}
                  onChange={(e) =>
                    setForm({ ...form, experience: e.target.value })
                  }
                  className="border rounded px-2 py-1 text-center w-16"
                />
              ) : (
                <span className="font-display text-xl font-extrabold block">
                  {user.experience || 0}
                </span>
              )}
              <span className="text-[11px] text-text-muted">Experience</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-5">

          
          {/* Skills */}
          <div className="bg-white rounded border border-border-light shadow-sm p-6">
            <h4 className="text-[15px] font-bold font-display mb-4">
              Skills & Expertise
            </h4>

            <div className="flex flex-wrap gap-1.5">
              {skillList.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-0.5 bg-gradient-soft text-primary border border-indigo-200 rounded text-[11px] font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>

            {editMode && (
              <input
                type="text"
                value={form.skills}
                onChange={(e) =>
                  setForm({ ...form, skills: e.target.value })
                }
                placeholder="Comma separated skills"
                className="mt-3 border rounded px-3 py-1 text-sm w-full"
              />
            )}
          </div>

          {/* Active Projects */}
          <div className="bg-white rounded border border-border-light shadow-sm p-6">
            <h4 className="text-[15px] font-bold font-display mb-4">
              Active Projects
            </h4>

            {activeProjects.length === 0 && (
              <div className="text-sm text-text-muted">
                No active projects.
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              {activeProjects.map(project => (
                <div
                  key={project.id}
                  className="flex items-center justify-between p-2.5 bg-bg rounded-sm border border-border-light"
                >
                  <div>
                    <div className="text-[14px] font-semibold"> 
                      {project.title}
                    </div>
                    <div className="text-xs text-text-muted">
                      {project.role}
                    </div>
                  </div>
                  <Badge type="ongoing">Active</Badge>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}