import { useNavigate } from "react-router-dom"
import Button from "../components/ui/Button.jsx"

const values = [
  {
    title: "Student First",
    desc: "Every decision is made with students in mind — their growth, time, and ambition.",
  },
  {
    title: "Open Collaboration",
    desc: "Great things happen when talent flows freely across campuses.",
  },
  {
    title: "Move Fast",
    desc: "Shipping is learning. Build, iterate, repeat.",
  },
  {
    title: "Real Growth",
    desc: "Every collaboration is an opportunity to level up.",
  },
]

const team = [
  {
    initials: "GS",
    name: "Gayatri Shewale",
    role: "Student",
    college: "MET",
  },
  {
    initials: "AS",
    name: "Adhithi Shetty",
    role: "Student",
    college: "MET",
  },
]

export default function About() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white relative overflow-hidden">

      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div
            className="font-bold text-lg cursor-pointer"
            onClick={() => navigate("/")}
          >
            SkillNetAI
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => navigate("/")}>Home</button>
            <Button variant="ghost" onClick={() => navigate("/login")}>
              Log In
            </Button>
            <Button variant="primary" onClick={() => navigate("/register")}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-32 px-6 max-w-5xl mx-auto">
        <p className="text-white/60 text-sm mb-4">About</p>

        <h1 className="text-5xl font-extrabold leading-tight mb-6">
          Built for people who <br />
          actually want to build.
        </h1>

        <p className="text-white/80 text-lg max-w-xl leading-relaxed">
          SkillNetAI helps students find the right collaborators based on
          skills, intent, and ambition — not luck or random connections.
        </p>
      </section>

      {/* WHAT WE DO */}
      <section className="mt-24 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

        <div>
          <h2 className="text-2xl font-bold mb-4">
            The collaboration layer missing from campus life
          </h2>

          <p className="text-white/80 leading-relaxed mb-4">
            Finding good teammates shouldn’t depend on chance. We remove the
            randomness from collaboration.
          </p>

          <p className="text-white/60 leading-relaxed">
            Whether it's hackathons, startups, or side projects — we help you
            find the right people instantly.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          {[
            { label: "Founded", value: "2025" },
            { label: "Match Accuracy", value: "94%" },
            { label: "Students", value: "Growing" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex justify-between py-3 border-b border-white/10 last:border-0"
            >
              <span className="text-white/60">{item.label}</span>
              <span className="font-semibold">{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="mt-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-10">Core Values</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-white/10 backdrop-blur-xl p-6 rounded-xl border border-white/20 hover:scale-[1.03] transition"
            >
              <h3 className="font-semibold mb-2">{v.title}</h3>
              <p className="text-white/70 text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section className="mt-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-10">Team</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {team.map((m) => (
            <div
              key={m.name}
              className="bg-white/10 backdrop-blur-xl p-6 rounded-xl border border-white/20 flex items-center gap-4 hover:scale-[1.02] transition"
            >
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold">
                {m.initials}
              </div>

              <div>
                <div className="font-semibold">{m.name}</div>
                <div className="text-white/60 text-sm">
                  {m.role} · {m.college}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-24 text-center px-6 pb-20">
        <h2 className="text-3xl font-bold mb-4">
          Ready to start building?
        </h2>

        <p className="text-white/70 mb-6">
          Find your people. Build something real.
        </p>

        <Button onClick={() => navigate("/register")}>
          Get Started
        </Button>
      </section>
    </div>
  )
}