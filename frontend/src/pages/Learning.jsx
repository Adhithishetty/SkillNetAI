import { useState, useEffect } from "react"
import Button from "../components/ui/Button.jsx"
import Badge from "../components/ui/Badge.jsx"

export default function Learning() {
  const [posts, setPosts] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [videoUrl, setVideoUrl] = useState("")
  const [skill, setSkill] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return

    fetch("http://localhost:8000/learning", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setPosts(Array.isArray(data) ? data : []))
  }, [])

  const handlePost = async () => {
    const token = localStorage.getItem("token")

    await fetch("http://localhost:8000/learning", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        title,
        description,
        video_url: videoUrl,
        skill_tag: skill
      })
    })

    setModalOpen(false)
    setTitle("")
    setDescription("")
    setVideoUrl("")
    setSkill("")

    window.location.reload()
  }

  // ✅ FIXED YouTube Embed Converter
  const getEmbedUrl = (url) => {
    if (!url) return ""

    try {
      const parsed = new URL(url)

      // youtube.com/watch?v=
      if (parsed.hostname.includes("youtube.com")) {
        const videoId = parsed.searchParams.get("v")
        if (videoId) {
          return `https://www.youtube.com/embed/${videoId}`
        }

        // youtube.com/shorts/
        if (parsed.pathname.includes("/shorts/")) {
          const id = parsed.pathname.split("/shorts/")[1]
          return `https://www.youtube.com/embed/${id}`
        }
      }

      // youtu.be/
      if (parsed.hostname.includes("youtu.be")) {
        const id = parsed.pathname.replace("/", "")
        return `https://www.youtube.com/embed/${id}`
      }

      return ""
    } catch {
      return ""
    }
  }

  return (
    <div>

      {/* Header */}
      <div className="flex justify-between items-start gap-4 mb-7">
        <div>
          <h2 className="font-display text-[26px] font-extrabold mb-1 text-text-primary">
            Learning Feed
          </h2>
          <p className="text-sm text-text-secondary">
            Share what you’ve learned. Help others grow.
          </p>
        </div>

        <Button variant="primary" onClick={() => setModalOpen(true)}>
          + Share Learning
        </Button>
      </div>

      {/* Feed */}
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        {posts.length === 0 && (
          <div className="bg-white/70 backdrop-blur-md rounded border border-white/30 shadow p-6 text-center text-sm text-text-secondary">
            No learning posts yet. Be the first to share 🚀
          </div>
        )}

        {posts.map(post => (
          <div
            key={post.id}
            className="bg-white/70 backdrop-blur-md rounded-2xl border border-white/30 shadow-md hover:shadow-lg transition-all duration-300 p-7"
          >

            {/* Top Row */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-sm font-semibold text-text-primary">
                  {post.username || "Anonymous"}
                </div>
              </div>

              <span className="px-3 py-1 text-xs font-semibold bg-white/60 text-primary border border-white/30 backdrop-blur-sm rounded-full">
                {post.skill_tag?.toUpperCase()}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-display text-xl font-extrabold text-text-primary mb-3">
              {post.title}
            </h3>

            {/* Description */}
            <p className="text-sm text-text-secondary leading-[1.8] mb-4">
              {post.description}
            </p>

            {/* Video */}
            {post.video_url && getEmbedUrl(post.video_url) && (
              <div className="rounded-lg overflow-hidden border border-border-light">
                <iframe
                  src={getEmbedUrl(post.video_url)}
                  className="w-full aspect-video"
                  allowFullScreen
                />
              </div>
            )}

          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999]">
          <div className="bg-white rounded-lg p-6 w-full max-w-md flex flex-col gap-4">

            <h3 className="font-display text-lg font-bold">
              Share Your Learning
            </h3>

            <input
              type="text"
              placeholder="Title"
              className="border px-3 py-2 rounded text-sm"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Description"
              className="border px-3 py-2 rounded text-sm resize-none"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <input
              type="text"
              placeholder="YouTube Video URL"
              className="border px-3 py-2 rounded text-sm"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
            />

            <input
              type="text"
              placeholder="Skill Tag (e.g. React)"
              className="border px-3 py-2 rounded text-sm"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
            />

            <div className="flex justify-end gap-2 mt-2">
              <Button variant="secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handlePost}>
                Post
              </Button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}








// import { useState, useEffect } from "react"
// import Button from "../components/ui/Button.jsx"
// import Badge from "../components/ui/Badge.jsx"

// export default function Learning() {
//   const [posts, setPosts] = useState([])
//   const [modalOpen, setModalOpen] = useState(false)
//   const [title, setTitle] = useState("")
//   const [description, setDescription] = useState("")
//   const [videoUrl, setVideoUrl] = useState("")
//   const [skill, setSkill] = useState("")

//   useEffect(() => {
//     const token = localStorage.getItem("token")
//     if (!token) return

//     fetch("http://localhost:8000/learning", {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//       .then(res => res.json())
//       .then(data => setPosts(Array.isArray(data) ? data : []))
//   }, [])

//   const handlePost = async () => {
//     const token = localStorage.getItem("token")

//     await fetch("http://localhost:8000/learning", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`
//       },
//       body: JSON.stringify({
//         title,
//         description,
//         video_url: videoUrl,
//         skill_tag: skill
//       })
//     })

//     setModalOpen(false)
//     setTitle("")
//     setDescription("")
//     setVideoUrl("")
//     setSkill("")

//     // Refresh feed
//     window.location.reload()
//   }

//   const getEmbedUrl = (url) => {
//     if (!url) return ""
//     if (url.includes("youtube.com/watch?v=")) {
//       return url.replace("watch?v=", "embed/")
//     }
//     if (url.includes("youtu.be/")) {
//       return url.replace("youtu.be/", "youtube.com/embed/")
//     }
//     return url
//   }

//   return (
//     <div>

//       {/* Header */}
//       <div className="flex justify-between items-start gap-4 mb-7">
//         <div>
//           <h2 className="font-display text-[26px] font-extrabold mb-1 text-text-primary">
//             Learning Feed
//           </h2>
//           <p className="text-sm text-text-secondary">
//             Share what you’ve learned. Help others grow.
//           </p>
//         </div>

//         <Button variant="primary" onClick={() => setModalOpen(true)}>
//           + Share Learning
//         </Button>
//       </div>

//       {/* Feed */}
//       <div className="flex flex-col gap-5">
//         {posts.length === 0 && (
//           <div className="bg-white rounded border border-border-light shadow p-6 text-center text-sm text-text-secondary">
//             No learning posts yet. Be the first to share 🚀
//           </div>
//         )}

//         {posts.map(post => (
//   <div
//     key={post.id}
//     className="bg-white rounded-xl border border-border-light shadow-sm hover:shadow-md transition-all duration-300 p-6"
//   >

//     {/* Top Row */}
//     <div className="flex justify-between items-start mb-4">
//       <div>
//         <div className="text-sm font-semibold text-text-primary">
//           {post.username || "Anonymous"}
//         </div>
//       </div>

//       <span className="px-3 py-1 text-xs font-semibold bg-gradient-soft text-primary border border-indigo-200 rounded-full">
//         {post.skill_tag?.toUpperCase()}
//       </span>
//     </div>

//     {/* Title */}
//     <h3 className="font-display text-xl font-extrabold text-text-primary mb-3">
//       {post.title}
//     </h3>

//     {/* Description */}
//     <p className="text-sm text-text-secondary leading-[1.8] mb-4">
//       {post.description}
//     </p>

//     {/* Video */}
//     {post.video_url && (
//       <div className="rounded-lg overflow-hidden border border-border-light">
//         <iframe
//           src={getEmbedUrl(post.video_url)}
//           className="w-full aspect-video"
//           allowFullScreen
//         />
//       </div>
//     )}

//   </div>
// ))}
//       </div>

//       {/* Modal */}
//       {modalOpen && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999]">
//           <div className="bg-white rounded-lg p-6 w-full max-w-md flex flex-col gap-4">

//             <h3 className="font-display text-lg font-bold">
//               Share Your Learning
//             </h3>

//             <input
//               type="text"
//               placeholder="Title"
//               className="border px-3 py-2 rounded text-sm"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//             />

//             <textarea
//               placeholder="Description"
//               className="border px-3 py-2 rounded text-sm resize-none"
//               rows={3}
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//             />

//             <input
//               type="text"
//               placeholder="YouTube Video URL"
//               className="border px-3 py-2 rounded text-sm"
//               value={videoUrl}
//               onChange={(e) => setVideoUrl(e.target.value)}
//             />

//             <input
//               type="text"
//               placeholder="Skill Tag (e.g. React)"
//               className="border px-3 py-2 rounded text-sm"
//               value={skill}
//               onChange={(e) => setSkill(e.target.value)}
//             />

//             <div className="flex justify-end gap-2 mt-2">
//               <Button variant="secondary" onClick={() => setModalOpen(false)}>
//                 Cancel
//               </Button>
//               <Button variant="primary" onClick={handlePost}>
//                 Post
//               </Button>
//             </div>

//           </div>
//         </div>
//       )}

//     </div>
//   )
// }