import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

export default function HowItWorks() {
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const [dragX, setDragX] = useState(0)

  const slides = [
    {
      title: "Create your vibe 👤",
      desc: "Add your skills, interests, and what you actually enjoy building.",
      color: "from-pink-500 via-purple-500 to-indigo-500",
    },
    {
      title: "We find your people 🤖",
      desc: "Matching you with developers who match your energy.",
      color: "from-indigo-500 via-blue-500 to-cyan-500",
    },
    {
      title: "Join cool projects 🚀",
      desc: "No boring stuff. Only things you actually wanna build.",
      color: "from-emerald-500 via-teal-500 to-green-500",
    },
    {
      title: "Build & vibe 💬",
      desc: "Chat, code, struggle, fix bugs at 2am together.",
      color: "from-orange-500 via-pink-500 to-red-500",
    },
    {
      title: "Get the credit ⭐",
      desc: "Your work gets seen. Your profile levels up.",
      color: "from-yellow-400 via-orange-500 to-red-500",
    },
  ]

  // 🔊 SOUND EFFECT
  const playClick = () => {
    const audio = new Audio(
      "https://www.soundjay.com/buttons/sounds/button-16.mp3"
    )
    audio.play()
  }

  // 👉 NEXT / PREV
  const next = () => {
    playClick()
    if (index < slides.length - 1) setIndex(index + 1)
  }

  const prev = () => {
    playClick()
    if (index > 0) setIndex(index - 1)
  }

  // 👉 DRAG HANDLERS
  const handleDrag = (e) => {
    setDragX(e.clientX)
  }

  const handleDrop = (e) => {
    const diff = e.clientX - dragX

    if (diff > 100) prev()
    else if (diff < -100) next()

    setDragX(0)
  }

  // 👉 KEYBOARD CONTROL
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") next()
      if (e.key === "ArrowLeft") prev()
    }

    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [index])

  return (
    <div
      className={`h-screen w-full flex items-center justify-center bg-gradient-to-br ${slides[index].color} transition-all duration-700 relative overflow-hidden`}
    >
      {/* 🔥 GRID BACKGROUND */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:40px_40px]" />

      

      {/* 🔥 MAIN CARD */}
      <div
        draggable
        onDragStart={handleDrag}
        onDragEnd={handleDrop}
        className="relative bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/20 max-w-lg w-full text-center cursor-grab active:cursor-grabbing hover:scale-105 transition-all duration-300"
      >
        {/* glow */}
        <div className="absolute inset-0 bg-white/20 blur-3xl rounded-3xl -z-10"></div>

        <h1 className="text-4xl font-extrabold text-white mb-6">
          {slides[index].title}
        </h1>

        <p className="text-white/80 text-lg mb-10">
          {slides[index].desc}
        </p>

        {/* 🔥 PROGRESS */}
        <div className="h-2 bg-white/20 rounded-full mb-8 overflow-hidden">
          <div
            className="h-full bg-white transition-all duration-500"
            style={{
              width: `${((index + 1) / slides.length) * 100}%`,
            }}
          />
        </div>

        {/* 🔥 CONTROLS */}
        <div className="flex justify-center gap-4">
          <button
            onClick={prev}
            className="px-4 py-2 bg-white/20 text-white rounded-md hover:bg-white/30 transition"
          >
            ⬅
          </button>

          {index === slides.length - 1 ? (
            <button
              onClick={() => navigate("/app/dashboard")}
              className="px-6 py-2 bg-white text-black rounded-md font-semibold hover:scale-110 hover:shadow-xl transition-all"
            >
              🚀 Start
            </button>
          ) : (
            <button
              onClick={next}
              className="px-6 py-2 bg-white text-black rounded-md font-semibold hover:scale-110 hover:shadow-xl transition-all"
            >
              Next →
            </button>
          )}
        </div>

        {/* 🔥 DOTS */}
        <div className="flex justify-center gap-2 mt-6">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full ${
                i === index ? "bg-white scale-125" : "bg-white/40"
              }`}
            />
          ))}
        </div>

        <p className="text-white/60 text-xs mt-4">
          drag → or use ← →
        </p>
      </div>
    </div>
  )
}