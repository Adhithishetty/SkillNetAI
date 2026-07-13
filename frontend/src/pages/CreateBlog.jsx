import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function CreateBlog() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    category: "",
    content: "",
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const token = localStorage.getItem("token")

    if (!form.title || !form.content) {
      alert("Title and content are required")
      return
    }
    const wordCount = form.content
  .trim()
  .split(/\s+/)
  .filter(Boolean).length

if (wordCount < 50) {
  alert("Blog content must contain at least 50 words.")
  return
}

    try {
      setLoading(true)

      const res = await fetch("http://localhost:8000/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      })

      const data = await res.json()

if (!res.ok) {
  throw new Error(data.detail || "Failed to create blog")
}

      alert("Blog posted successfully 🚀")
      navigate("/blog")

    } catch (err) {
      console.error(err)
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
   <div className="min-h-screen px-6 py-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">

      <div className="max-w-3xl mx-auto">

        {/* HEADER */}
        <h1 className="text-3xl font-extrabold mb-2">
          Write a Blog
        </h1>
        <p className="text-white/60 mb-8">
          Share your ideas, experiences, or insights.
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          <input
            name="title"
            placeholder="Blog Title"
            value={form.title}
            onChange={handleChange}
            className="p-3 rounded-lg bg-white/20 backdrop-blur-md border border-white/30 outline-none placeholder-white/70 focus:ring-2 focus:ring-white/40"
          />

          <input
            name="excerpt"
            placeholder="Short description"
            value={form.excerpt}
            onChange={handleChange}
            className="p-3 rounded-lg bg-white/20 backdrop-blur-md border border-white/30 outline-none placeholder-white/70 focus:ring-2 focus:ring-white/40"
          />

          <input
            name="category"
            placeholder="Category (AI, Career, Startup...)"
            value={form.category}
            onChange={handleChange}
            className="p-3 rounded-lg bg-white/20 backdrop-blur-md border border-white/30 outline-none placeholder-white/70 focus:ring-2 focus:ring-white/40"
          />

          <textarea
            name="content"
            placeholder="Write your blog content..."
            rows="8"
            value={form.content}
            onChange={handleChange}
            className="p-3 rounded-lg bg-white/20 backdrop-blur-md border border-white/30 outline-none placeholder-white/70 focus:ring-2 focus:ring-white/40"
          />
          <p
            className={`text-sm ${
              form.content.trim().split(/\s+/).filter(Boolean).length < 50
                ? "text-red-300"
                : "text-green-300"
            }`}
          >
          Words: {
            form.content.trim()
              ? form.content.trim().split(/\s+/).filter(Boolean).length
              : 0
            } / 50 minimum
          </p>

          <button
            type="submit"
            disabled={loading}
            className="bg-white text-purple-600 hover:bg-white/90 transition px-6 py-3 rounded-lg font-semibold shadow-md"
          >
            {loading ? "Posting..." : "Publish Blog"}
          </button>

        </form>

      </div>
    </div>
  )
}