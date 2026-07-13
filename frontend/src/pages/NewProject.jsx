import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'

export default function NewProject() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    description: '',
    stack: '',
    duration: '',
    teamSize: '',
    difficulty: '',
    github: '',
  })

  const [skills, setSkills] = useState([])
  const [skillInput, setSkillInput] = useState('')
  const [loading, setLoading] = useState(false)
const skillOptions = [
  'React',
  'JavaScript',
  'Python',
  'FastAPI',
  'Java',
  'C++',
  'Node.js',
  'MongoDB',
  'SQL',
  'Machine Learning',
  'UI/UX',
  'Flutter',
  'Android',
  'AWS',
  'DevOps'
]
  const handleChange = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value })

  const addSkill = (e) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault()
      if (!skills.includes(skillInput.trim())) {
        setSkills([...skills, skillInput.trim()])
      }
      setSkillInput('')
    }
  }

  const removeSkill = (skill) =>
    setSkills(skills.filter((s) => s !== skill))

  const handleSubmit = async (e) => {
  e.preventDefault()

  const wordCount = form.description
    .trim()
    .split(/\s+/)
    .filter(Boolean).length

  if (wordCount < 20) {
    alert('Project description must contain at least 20 words.')
    return
  }

  const token = localStorage.getItem('token')
  if (!token) {
    navigate('/login')
    return
  }
    setLoading(true)

    try {
      const response = await fetch('http://localhost:8000/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          required_skills: skills.join(','),
          stack: form.stack,
          duration: form.duration,
          team_size: form.teamSize,
          difficulty: form.difficulty,
          github: form.github,
        }),
      })

      if (!response.ok) throw new Error('Failed')

      const data = await response.json()
      navigate(`/app/recommendations/${data.id}`)
    } catch (err) {
      alert('Project creation failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-start gap-4 mb-7">
        <div>
          <h2 className="font-display text-[26px] font-extrabold mb-1.5 text-text-primary">
            Post a New Project
          </h2>
          <p className="text-sm text-text-secondary">
            Share your idea and find the perfect collaborators.
          </p>
        </div>
      </div>
      <div className="flex justify-center"></div>
        <div className="bg-white/40 backdrop-blur-xl rounded-2xl shadow-lg border border-white/30 p-10 w-full">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div className="md:col-span-2">
                <Input
                  label="Project Title"
                  type="text"
                  value={form.title}
                  onChange={handleChange('title')}
                />
              </div>

              <div className="md:col-span-2">
              <Input
  as="textarea"
  label="Description"
  rows={5}
  value={form.description}
  onChange={handleChange('description')}
/>

<p
  className={`text-xs mt-1 ${
    form.description.trim().split(/\s+/).filter(Boolean).length < 20
      ? 'text-red-500'
      : 'text-green-600'
  }`}
>
  Words: {
    form.description.trim()
      ? form.description.trim().split(/\s+/).filter(Boolean).length
      : 0
  } / 20 minimum
</p>
            </div>

           {/* Skills */}
<div className="md:col-span-2 flex flex-col gap-3">
  <label className="text-[13px] font-medium text-text-secondary">
    
  </label>

  {/* Selected Skills */}
  <div className="flex flex-wrap gap-2">
    {skills.map((skill) => (
      <button
        key={skill}
        type="button"
        onClick={() => removeSkill(skill)}
        className="px-3 py-2 border border-indigo-300 bg-indigo-50 text-indigo-700 rounded-md text-sm"
      >
        {skill} ×
      </button>
    ))}
  </div>

  {/* Skills */}
<div className="md:col-span-2 flex flex-col gap-3">
  <label className="text-[13px] font-medium text-text-secondary">
    Required Skills
  </label>

  {/* Selected Skills */}
  <div className="flex flex-wrap gap-2">
    {skills.map((skill) => (
      <button
        key={skill}
        type="button"
        onClick={() => removeSkill(skill)}
        className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-md text-sm"
      >
        {skill} ×
      </button>
    ))}
  </div>

  {/* Quick Select Skills */}
  <div className="flex flex-wrap gap-2">
    {skillOptions.map((skill) => (
      <button
        key={skill}
        type="button"
        onClick={() => {
          if (!skills.includes(skill)) {
            setSkills([...skills, skill])
          }
        }}
        className="px-3 py-2 border border-gray-300 rounded-md bg-white hover:bg-indigo-50"
      >
        {skill}
      </button>
    ))}
  </div>

  {/* Custom Skill */}
  <input
    value={skillInput}
    onChange={(e) => setSkillInput(e.target.value)}
    onKeyDown={addSkill}
    className="border border-gray-300 rounded-md px-3 py-2"
    placeholder="Type custom skill and press Enter"
  />
</div>
</div>

            {/* 🔽 DROPDOWNS REMOVED */}
            <Input
              label="Primary Tech Stack"
              type="text"
              placeholder="e.g. React + FastAPI"
              value={form.stack}
              onChange={handleChange('stack')}
            />

            <Input
              label="Duration"
              type="text"
              placeholder="e.g. 3 months"
              value={form.duration}
              onChange={handleChange('duration')}
            />

            <Input
              label="Team Size Needed"
              type="text"
              placeholder="e.g. 4 members"
              value={form.teamSize}
              onChange={handleChange('teamSize')}
            />

            <Input
              label="Difficulty Level"
              type="text"
              placeholder="Beginner / Intermediate / Advanced"
              value={form.difficulty}
              onChange={handleChange('difficulty')}
            />

            <div className="md:col-span-2">
              <Input
                label="GitHub Repo (optional)"
                type="text"
                value={form.github}
                onChange={handleChange('github')}
              />
            </div>
          </div>

          <div className="flex gap-3 mt-7">
            <Button type="submit" variant="primary" size="lg" disabled={loading}>
              {loading ? 'Posting...' : '🚀 Post & Find Collaborators'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={() => navigate('/app/dashboard')}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}