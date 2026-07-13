import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

export default function BlogDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [blog, setBlog] = useState(null)

  useEffect(() => {
    fetch("http://localhost:8000/blogs")
      .then(res => res.json())
      .then(data => {
        const found = data.find(
          (item) => item.id === parseInt(id)
        )
        setBlog(found)
      })
  }, [id])

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
        Loading...
      </div>
    )
  }

  return (
    <div className="min-h-screen px-6 py-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">

      <div className="max-w-4xl mx-auto">

        <button
          onClick={() => navigate("/blog")}
          className="mb-6 bg-white/20 px-4 py-2 rounded-lg"
        >
          ← Back
        </button>

        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8">

          <p className="text-sm text-white/70 uppercase">
            {blog.category}
          </p>

          <h1 className="text-4xl font-bold mt-3 mb-4">
            {blog.title}
          </h1>

          <div className="flex justify-between text-sm text-white/60 mb-8">
            <span>
              {blog.created_at
                ? new Date(blog.created_at).toDateString()
                : "Recently"}
            </span>

            <span>
              By {blog.author}
            </span>
          </div>

          <div className="text-white/90 leading-8 whitespace-pre-wrap">
            {blog.content}
          </div>

        </div>
      </div>
    </div>
  )
}