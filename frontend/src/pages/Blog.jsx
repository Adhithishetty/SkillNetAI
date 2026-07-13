import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import Button from "../components/ui/Button.jsx"

export default function Blog() {
  const navigate = useNavigate()
  const [blogs, setBlogs] = useState([])

  useEffect(() => {
    fetch("http://localhost:8000/blogs")
      .then(res => res.json())
      .then(data => setBlogs(data))
      .catch(err => console.error("Error fetching blogs:", err))
  }, [])

  return (
    <div className="min-h-screen px-6 py-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">

      {/* HERO */}
      <div className="max-w-5xl mx-auto mb-12 text-center">
        <h1 className="text-4x1 font-extrabold mb-4">Blog</h1>

        <h7 className="text-4xl font-bold mb-4">
          Insights on collaboration, startups, and building real things in college.
        </h7>

        

      </div>

      {/* BLOG GRID */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* EMPTY STATE */}
        {blogs.length === 0 && (
          <p className="text-white/70 text-center col-span-full">
            No blogs yet. Be the first to write one ✨
          </p>
        )}

        {/* BLOG CARDS */}
        {blogs.map((post, i) => (
          <div
            key={i}
            onClick={() => navigate(`/blog/${post.id}`)}
            className="
              bg-white/10 
              backdrop-blur-lg 
              border border-white/20 
              rounded-2xl 
              p-6 
              shadow-lg 
              hover:shadow-xl 
              hover:-translate-y-1 
              transition-all
              cursor-pointer
            "
          >
            <span className="text-xs text-white/70 uppercase tracking-wider">
              {post.category}
            </span>

            <h3 className="text-lg font-semibold mt-2 mb-2">
              {post.title}
            </h3>

            

            <p className="text-sm text-white/80 mb-5">
              {post.excerpt}
            </p>

            <div className="flex justify-between text-xs text-white/60">
              <span>
                {post.created_at
                  ? new Date(post.created_at).toDateString()
                  : "Recently"}
              </span>

              <span>
                By {post.author || "Anonymous"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto mt-16 text-center">
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-lg">

          <h2 className="text-xl font-bold mb-3">
            Don’t just read. Build.
          </h2>

          <p className="text-white/80 mb-5">
            Find collaborators and start something real today.
          </p>

          <Button onClick={() => navigate("/register")}>
            Start Building →
          </Button>
        </div>
      </div>

    </div>
  )
}


