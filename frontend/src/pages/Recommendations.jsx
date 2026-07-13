import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'

export default function Recommendations() {
  const navigate = useNavigate()
  const { projectId } = useParams()

  const [invited, setInvited] = useState({})
  const [toastMsg, setToastMsg] = useState('')
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchMatches = async () => {
    try {
      setLoading(true)

      const token = localStorage.getItem("token")
      if (!token) {
        navigate("/login")
        return
      }

      const response = await fetch(
        `http://localhost:8000/match/project/${projectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!response.ok) {
        throw new Error("Failed to fetch matches")
      }

      const data = await response.json()

      const formatted = (data.matches || []).map(user => ({
        id: user.user_id,
        name: user.username,
        initials: user.username
          .split(" ")
          .map(n => n[0])
          .join(""),
        match: `${user.match_score}% Match`,
        score: user.match_score,
        tags: user.matched_skills || [],
        experience: user.experience,
        rating: user.rating,
        gradient: "linear-gradient(135deg, #6366F1, #8B5CF6)",
        availLabel:
          user.match_score >= 85
            ? "Excellent Fit"
            : user.match_score >= 70
            ? "Highly Recommended"
            : "Recommended"
      }))

      setRecommendations(formatted)

    } catch (error) {
      console.error("Error fetching matches:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (projectId) {
      fetchMatches()
    }
  }, [projectId])

 const handleInvite = async (userId, name) => {
  try {
    const token = localStorage.getItem("token")
    if (!token) {
      navigate("/login")
      return
    }

    const response = await fetch(
      `http://localhost:8000/projects/${projectId}/invite/${userId}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.detail || "Invite failed")
    }

    setInvited(prev => ({ ...prev, [userId]: true }))
    setToastMsg(`✓ Invite sent to ${name}!`)
    setTimeout(() => setToastMsg(""), 3000)

  } catch (error) {
    console.error("Invite error:", error)
    setToastMsg("❌ Invite failed")
    setTimeout(() => setToastMsg(""), 3000)
  }
}

  return (
    <div>
      <div className="flex justify-between items-start gap-4 mb-7">
        <div>
          <h2 className="font-display text-[26px] font-extrabold mb-1 text-text-primary">
            🤖 AI Recommendations
          </h2>
          <p className="text-sm text-text-secondary">
            Smart matches based on skill overlap with your project.
          </p>
        </div>
      </div>

      <div className="bg-gradient-soft border border-indigo-200 rounded p-4 mb-6 flex items-center gap-3.5">
        <div className="text-[32px]">🎯</div>
        <div>
          <div className="font-bold text-[15px] text-primary">
            Smart Matching Complete
          </div>
          <div className="text-[13px] text-text-secondary mt-0.5">
            Found {recommendations.length} compatible collaborators.
          </div>
        </div>
      </div>

      {loading && (
        <p className="text-center text-sm text-gray-500 mb-4">
          Loading AI matches...
        </p>
      )}

      {!loading && recommendations.length === 0 && (
        <p className="text-center text-sm text-gray-500 mb-4">
          No suitable collaborators found yet.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {recommendations.map((rec, index) => (
          <div
            key={rec.id}
            className="bg-white rounded border border-border-light shadow p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-hover hover:border-indigo-200"
          >
            {/* Ranking Badge */}
            {index === 0 && (
              <div className="text-[11px] font-bold text-yellow-600 mb-1">
                🏆 Best Match
              </div>
            )}
            {index === 1 && (
              <div className="text-[11px] font-bold text-orange-500 mb-1">
                🔥 Strong Match
              </div>
            )}

            <div className="relative inline-block mb-3.5">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-[22px]"
                style={{ background: rec.gradient }}
              >
                {rec.initials}
              </div>

              <span className="absolute -top-1 -right-3 bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                {rec.match}
              </span>
            </div>

            <div className="text-[16px] font-bold mb-0.5 text-text-primary">
              {rec.name}
            </div>

            <div className="text-xs text-text-muted mb-2">
              {rec.availLabel}
            </div>

            <div className="text-xs text-gray-500 mb-3">
              {rec.experience} yrs experience
            </div>

            {/* Matched Skills Section */}
            <div className="mb-4">
              {rec.tags.length > 0 ? (
                <>
                  <div className="text-xs text-gray-500 mb-1">
                    Matched Skills
                  </div>
                  <div className="flex flex-wrap gap-1.5 justify-center">
                    {rec.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2.5 py-0.5 bg-green-100 text-green-700 rounded text-[11px] font-semibold"
                      >
                        ✓ {tag}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-xs text-gray-400">
                  No direct skill match
                </div>
              )}
            </div>

            <Button
              variant={invited[rec.id] ? 'secondary' : 'primary'}
              fullWidth
              disabled={invited[rec.id]}
              onClick={() =>
                !invited[rec.id] && handleInvite(rec.id, rec.name)
              }
            >
              {invited[rec.id] ? '✓ Invited' : 'Send Invite'}
            </Button>
          </div>
        ))}
      </div>

      <div className="text-center mt-7">
        <Button variant="ghost" onClick={() => navigate('/app/dashboard')}>
          ← Back to Dashboard
        </Button>
      </div>

      {toastMsg && (
        <div className="fixed bottom-7 right-7 bg-indigo-600 text-white px-5 py-3.5 rounded-xl text-sm font-semibold shadow-lg z-[999]">
          {toastMsg}
        </div>
      )}
    </div>
  )
}

















// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import Button from '../components/ui/Button.jsx'
// import { useEffect } from 'react'

// import { recommendations } from '../data.js'


// const [recommendations, setRecommendations] = useState([])
// const [loading, setLoading] = useState(false)


// export default function Recommendations() {
//   const navigate = useNavigate()
//   const [invited, setInvited] = useState({})
//   const [toastMsg, setToastMsg] = useState('')

//   const handleInvite = (id, name) => {
//     setInvited({ ...invited, [id]: true })
//     setToastMsg(`✓ Invite sent to ${name}!`)
//     setTimeout(() => setToastMsg(''), 3000)
//   }

//   return (
//     <div>
//       {/* Page header */}
//       <div className="flex justify-between items-start gap-4 mb-7">
//         <div>
//           <h2 className="font-display text-[26px] font-extrabold mb-1 text-text-primary">🤖 AI Recommendations</h2>
//           <p className="text-sm text-text-secondary">Based on your project "AI Resume Analyzer" — here are your best matches.</p>
//         </div>
//       </div>

//       {/* Smart matching banner */}
//       <div className="bg-gradient-soft border border-indigo-200 rounded p-4 md:px-[22px] mb-6 flex items-center gap-3.5">
//         <div className="text-[32px]">🎯</div>
//         <div>
//           <div className="font-bold text-[15px] text-primary">Smart Matching Complete</div>
//           <div className="text-[13px] text-text-secondary mt-0.5">
//             Found 6 highly compatible collaborators for your React + Python + ML project. Invites are ranked by skill overlap and availability.
//           </div>
//         </div>
//       </div>

//       {/* Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
//         {recommendations.map((rec) => (
//           <div
//             key={rec.id}
//             className="bg-white rounded border border-border-light shadow p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-hover hover:border-indigo-200"
//           >
//             {/* Avatar with match badge */}
//             <div className="relative inline-block mb-3.5">
//               <div
//                 className="w-16 h-16 rounded-full flex items-center justify-center text-white font-display font-bold text-[22px] shadow-[0_6px_20px_rgba(79,70,229,0.3)]"
//                 style={{ background: rec.gradient }}
//               >
//                 {rec.initials}
//               </div>
//               <span className="absolute -top-1 -right-3 bg-gradient text-white text-[10px] font-bold px-1.5 py-0.5 rounded-[10px] whitespace-nowrap shadow-[0_3px_8px_rgba(79,70,229,0.3)]">
//                 {rec.match}
//               </span>
//             </div>

//             <div className="text-[16px] font-bold mb-0.5 text-text-primary">{rec.name}</div>
//             <div className="text-xs text-text-muted mb-3">{rec.college}</div>

//             {/* Availability */}
//             <div
//               className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border mb-3.5"
//               style={rec.availStyle || { background: '#ECFDF5', color: '#10B981', borderColor: '#A7F3D0' }}
//             >
//               {rec.availLabel}
//             </div>

//             {/* Skills */}
//             <div className="flex flex-wrap gap-1.5 justify-center mb-3.5">
//               {rec.tags.map((tag) => (
//                 <span key={tag} className="inline-flex items-center px-2.5 py-0.5 bg-gradient-soft text-primary border border-indigo-200 rounded text-[11px] font-medium">
//                   {tag}
//                 </span>
//               ))}
//             </div>

//             {/* Rating */}
//             <div className="mb-3.5">
//               <span className="text-warning text-[13px] tracking-wide">{rec.rating}</span>
//               {' '}
//               <span className="text-xs text-text-muted">{rec.ratingNum} · {rec.projects}</span>
//             </div>

//             {/* Invite button */}
//             <Button
//               variant={invited[rec.id] ? 'secondary' : rec.variant}
//               fullWidth
//               disabled={invited[rec.id]}
//               onClick={() => !invited[rec.id] && handleInvite(rec.id, rec.name)}
//             >
//               {invited[rec.id] ? '✓ Invited' : 'Send Invite'}
//             </Button>
//           </div>
//         ))}
//       </div>

//       <div className="text-center mt-7">
//         <Button variant="ghost" onClick={() => navigate('/app/dashboard')}>
//           ← Skip &amp; Go to Dashboard
//         </Button>
//       </div>

//       {/* Toast */}
//       {toastMsg && (
//         <div className="fixed bottom-7 right-7 bg-gradient text-white px-5 py-3.5 rounded-xl text-sm font-semibold shadow-lg z-[999] animate-toast-in">
//           {toastMsg}
//         </div>
//       )}
//     </div>
//   )
// }
