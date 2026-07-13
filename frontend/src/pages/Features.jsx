
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'

const coreFeatures = [
  {
    icon: '🤖',
    title: 'AI-Powered Matching',
    desc: 'Our proprietary algorithm analyzes your skill tags, past project history, and tech stack preferences to rank potential collaborators by compatibility score.',
    badge: 'Core AI',
    highlight: true,
  },
  {
    icon: '🎯',
    title: 'Skill-Based Discovery',
    desc: 'Search and filter projects by any technology, framework, or domain.',
    badge: 'Discovery',
  },
  {
    icon: '📄',
    title: 'Smart Resume Analyzer',
    desc: 'Upload your resume and let AI auto-extract your technical stack.',
    badge: 'AI Tools',
  },
  {
    icon: '💬',
    title: 'Built-in Messaging',
    desc: 'Real-time chat connected directly to your project context.',
    badge: 'Communication',
  },
  {
    icon: '📊',
    title: 'Reputation System',
    desc: 'Verified peer reviews and endorsements after every collaboration.',
    badge: 'Trust',
  },
  {
    icon: '🏫',
    title: 'Campus Networks',
    desc: 'Find collaborators inside or outside your institution.',
    badge: 'Network',
  },
  {
    icon: '🔒',
    title: 'Verified Profiles',
    desc: 'Institutional email verification ensures trusted collaboration.',
    badge: 'Safety',
  },
  {
    icon: '📁',
    title: 'Project Portfolio',
    desc: 'Every shipped project gets archived with links and ratings.',
    badge: 'Portfolio',
  },
  {
    icon: '⚡',
    title: 'Real-time Collaboration',
    desc: 'Status boards, task tracking, and team updates in one place.',
    badge: 'Productivity',
  },
]

const comparisonRows = [
  { feature: 'AI Skill Matching', skillnet: true, linkedin: false, discord: false },
  { feature: 'Student Verification', skillnet: true, linkedin: false, discord: false },
  { feature: 'Built-in Project Chat', skillnet: true, linkedin: false, discord: true },
  { feature: 'Peer Ratings & Reviews', skillnet: true, linkedin: true, discord: false },
  { feature: 'Resume Auto-fill from AI', skillnet: true, linkedin: false, discord: false },
  { feature: 'Project Portfolio Archive', skillnet: true, linkedin: true, discord: false },
  { feature: 'Campus-aware Discovery', skillnet: true, linkedin: false, discord: false },
]

export default function Features() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen font-body text-white bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="cursor-pointer font-bold text-lg" onClick={() => navigate('/')}>
            SkillNetAI
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/')} className="text-sm hover:opacity-80">Home</button>
            <Button variant="ghost" onClick={() => navigate('/login')}>Log In</Button>
            <Button variant="primary" onClick={() => navigate('/register')}>Get Started</Button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-36 pb-24 px-6 text-center max-w-3xl mx-auto">
        <h1 className="text-[clamp(40px,5vw,64px)] font-extrabold leading-tight mb-6">
          Powerful features for<br />serious builders
        </h1>
        <p className="text-lg opacity-90 mb-10">
          Everything you need to build, collaborate, and ship real projects.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => {
              sessionStorage.setItem('skillnet_auth', 'true')
              navigate('/app/dashboard')
            }}
          >
            🚀 Try It Free
          </Button>
          <Button variant="ghost" size="lg" onClick={() => navigate('/about')}>
            Learn More
          </Button>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {coreFeatures.map((f) => (
            <div
              key={f.title}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:scale-[1.03] transition-all"
            >
              <div className="text-3xl mb-4">{f.icon}</div>

              <h3 className="text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-sm opacity-80 mb-4">{f.desc}</p>

              <span className="text-xs px-3 py-1 rounded-full bg-white/20">
                {f.badge}
              </span>
            </div>
          ))}

        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why SkillNetAI?
        </h2>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden">
          <div className="grid grid-cols-4 text-sm font-semibold border-b border-white/20">
            <div className="p-4 text-left">Feature</div>
            <div className="p-4 text-center">SkillNetAI</div>
            <div className="p-4 text-center">LinkedIn</div>
            <div className="p-4 text-center">Discord</div>
          </div>

          {comparisonRows.map((row, i) => (
            <div key={row.feature} className="grid grid-cols-4 border-b border-white/10">
              <div className="p-4 text-sm">{row.feature}</div>

              {[row.skillnet, row.linkedin, row.discord].map((val, j) => (
                <div key={j} className="p-4 flex justify-center">
                  {val ? '✓' : '—'}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Start building today
        </h2>
        <p className="opacity-80 mb-8">
          Join students already collaborating smarter.
        </p>

        <Button
          variant="secondary"
          size="lg"
          onClick={() => {
            sessionStorage.setItem('skillnet_auth', 'true')
            navigate('/app/dashboard')
          }}
        >
          🚀 Get Started
        </Button>
      </section>

    </div>
  )
}









// import { useNavigate } from 'react-router-dom'
// import Button from '../components/ui/Button.jsx'


// const coreFeatures = [
//   {
//     icon: '🤖',
//     title: 'AI-Powered Matching',
//     desc: 'Our proprietary algorithm analyzes your skill tags, past project history, and tech stack preferences to rank potential collaborators by compatibility score.',
//     badge: 'Core AI',
//     highlight: true,
//   },
//   {
//     icon: '🎯',
//     title: 'Skill-Based Discovery',
//     desc: 'Search and filter projects by any technology, framework, or domain. Find exactly what fits your current skill set or what you want to learn next.',
//     badge: 'Discovery',
//     highlight: false,
//   },
//   {
//     icon: '📄',
//     title: 'Smart Resume Analyzer',
//     desc: 'Upload your resume and let AI extract your technical skills, project history, and expertise level to auto-populate your profile and improve match quality.',
//     badge: 'AI Tools',
//     highlight: false,
//   },
//   {
//     icon: '💬',
//     title: 'Built-in Messaging',
//     desc: 'Real-time chat directly connected to your project context. No need to switch to WhatsApp or Discord — your conversations live next to your work.',
//     badge: 'Communication',
//     highlight: false,
//   },
//   {
//     icon: '📊',
//     title: 'Reputation System',
//     desc: 'Every collaboration ends with a verified peer review. Build a track record of stars, ratings, and skill endorsements that speak louder than a resume.',
//     badge: 'Trust',
//     highlight: false,
//   },
//   {
//     icon: '🏫',
//     title: 'Campus Networks',
//     desc: 'Find collaborators at your institution for in-person teamwork, or go cross-campus to access skills your college community might not have.',
//     badge: 'Network',
//     highlight: false,
//   },
//   {
//     icon: '🔒',
//     title: 'Verified Profiles',
//     desc: 'Every account is verified through institutional email addresses, ensuring you\'re collaborating with real, accountable students.',
//     badge: 'Safety',
//     highlight: false,
//   },
//   {
//     icon: '📁',
//     title: 'Project Portfolio',
//     desc: 'Every project you ship gets archived in your profile — visible with GitHub links, live demos, ratings, and tech stack proof for future employers.',
//     badge: 'Portfolio',
//     highlight: false,
//   },
//   {
//     icon: '⚡',
//     title: 'Real-time Collaboration',
//     desc: 'Project status boards, task tracking, and team updates keep everyone aligned from kickoff to deployment — inside the same platform.',
//     badge: 'Productivity',
//     highlight: false,
//   },
// ]

// const comparisonRows = [
//   { feature: 'AI Skill Matching', skillnet: true, linkedin: false, discord: false },
//   { feature: 'Student Verification', skillnet: true, linkedin: false, discord: false },
//   { feature: 'Built-in Project Chat', skillnet: true, linkedin: false, discord: true },
//   { feature: 'Peer Ratings & Reviews', skillnet: true, linkedin: true, discord: false },
//   { feature: 'Resume Auto-fill from AI', skillnet: true, linkedin: false, discord: false },
//   { feature: 'Project Portfolio Archive', skillnet: true, linkedin: true, discord: false },
//   { feature: 'Campus-aware Discovery', skillnet: true, linkedin: false, discord: false },
// ]

// export default function Features() {
//   const navigate = useNavigate()

// return (
//   <div className="bg-bg min-h-screen font-body">

//       {/* ── PAGE HERO ── */}
//       <section className="pt-32 pb-16 px-6 md:px-[max(24px,calc(50%-560px))] relative overflow-hidden">
//         <div className="absolute inset-0 pointer-events-none">
//           <div className="absolute w-[500px] h-[500px] bg-primary rounded-full blur-[100px] opacity-[0.07] -top-24 -right-24" />
//           <div className="absolute w-[350px] h-[350px] bg-secondary rounded-full blur-[100px] opacity-[0.07] bottom-0 -left-16" />
//         </div>
//         <div className="relative z-10 text-center max-w-2xl mx-auto">
//           <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-indigo-200 rounded-full text-xs font-semibold text-primary mb-6 shadow-sm">
//             <span className="w-1.5 h-1.5 bg-success rounded-full animate-pulse2" />
//             Everything you need to ship
//           </div>
//           <h1 className="font-display text-[clamp(36px,5vw,58px)] font-extrabold leading-[1.1] mb-5 text-text-primary">
//             Powerful features for{' '}
//             <span className="text-gradient">serious builders</span>
//           </h1>
//           <p className="text-[17px] text-text-secondary leading-[1.7] font-light mb-8 max-w-xl mx-auto">
//             From AI matching to real-time chat and verified portfolios — every feature is designed around how student teams actually work.
//           </p>
//           <div className="flex gap-3 justify-center flex-wrap">
//             <Button variant="primary" size="lg" onClick={() => { sessionStorage.setItem('skillnet_auth', 'true'); navigate('/app/dashboard') }}>
//               🚀 Try It Free
//             </Button>
//             <Button variant="secondary" size="lg" onClick={() => navigate('/about')}>
//               Learn About Us
//             </Button>
//           </div>
//         </div>
//       </section>

//       {/* ── HIGHLIGHT: AI MATCHING ── */}
//       <section className="py-20 bg-white px-6 md:px-[max(24px,calc(50%-560px))]">
//         <div className="max-w-5xl mx-auto">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//             <div>
//               <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-200 rounded-full text-xs font-semibold text-primary mb-5">
//                 ✨ Flagship Feature
//               </div>
//               <h2 className="font-display text-[clamp(24px,3vw,38px)] font-extrabold mb-5 text-text-primary">
//                 AI that understands<br />
//                 <span className="text-gradient">what you actually need</span>
//               </h2>
//               <p className="text-[15px] text-text-secondary leading-[1.9] mb-5">
//                 Most platforms let you search. Ours thinks. Our matching engine scores collaborators across three dimensions simultaneously:
//               </p>
//               <div className="space-y-3">
//                 {[
//                   { icon: '🧠', label: 'Skill Overlap Score', desc: 'How well their stack complements yours' },
//                   { icon: '📈', label: 'Collaboration History', desc: 'Past ratings and completed projects' },
//                   { icon: '🕐', label: 'Availability Signal', desc: 'Real-time availability & bandwidth' },
//                 ].map((item) => (
//                   <div key={item.label} className="flex items-start gap-3 p-3.5 bg-bg rounded-sm border border-border-light">
//                     <span className="text-xl mt-0.5">{item.icon}</span>
//                     <div>
//                       <div className="text-sm font-semibold text-text-primary">{item.label}</div>
//                       <div className="text-xs text-text-muted mt-0.5">{item.desc}</div>
//                     </div>
//                     <div className="ml-auto">
//                       <div className="w-2 h-2 rounded-full bg-success mt-1.5" />
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//             {/* Visual score card */}
//             <div className="bg-bg rounded-xl border border-border-light p-6 shadow">
//               <div className="text-[13px] font-bold text-text-muted uppercase tracking-wider mb-5">Match Results — Your Project</div>
//               {[
//                 { initials: 'AM', name: 'Arjun Mehta', college: 'IIT Kharagpur', score: 94, gradient: 'linear-gradient(135deg,#4F46E5,#7C3AED)' },
//                 { initials: 'NK', name: 'Nisha Kumar', college: 'BITS Goa', score: 91, gradient: 'linear-gradient(135deg,#0891B2,#06B6D4)' },
//                 { initials: 'VS', name: 'Vikram Singh', college: 'NIT Warangal', score: 87, gradient: 'linear-gradient(135deg,#059669,#10B981)' },
//                 { initials: 'DP', name: 'Divya Patel', college: 'VIT Vellore', score: 83, gradient: 'linear-gradient(135deg,#7C3AED,#A855F7)' },
//               ].map((m) => (
//                 <div key={m.name} className="flex items-center gap-3 mb-3 last:mb-0">
//                   <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-display font-bold text-xs flex-shrink-0" style={{ background: m.gradient }}>
//                     {m.initials}
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <div className="flex justify-between items-center mb-1">
//                       <span className="text-sm font-semibold text-text-primary">{m.name}</span>
//                       <span className="text-xs font-bold text-primary">{m.score}%</span>
//                     </div>
//                     <div className="w-full bg-indigo-100 rounded-full h-1.5">
//                       <div className="bg-gradient h-1.5 rounded-full transition-all" style={{ width: `${m.score}%` }} />
//                     </div>
//                     <div className="text-[10px] text-text-muted mt-0.5">{m.college}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ── ALL FEATURES GRID ── */}
//       <section className="py-20 bg-bg px-6 md:px-[max(24px,calc(50%-560px))]">
//         <div className="text-center mb-14">
//           <p className="text-xs font-bold tracking-[0.1em] uppercase text-primary mb-3">Full Feature Set</p>
//           <h2 className="font-display text-[clamp(26px,3.5vw,40px)] font-extrabold text-text-primary mb-3.5">
//             Everything in one place
//           </h2>
//           <p className="text-text-secondary text-base max-w-[460px] mx-auto leading-[1.7]">
//             No more juggling LinkedIn, Discord, Notion, and GitHub. SkillNetAI brings your entire collaboration workflow under one roof.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
//           {coreFeatures.map((f) => (
//             <div
//               key={f.title}
//               className={`relative p-7 rounded-lg border overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg
//                 ${f.highlight
//                   ? 'bg-gradient border-transparent'
//                   : 'bg-white border-border-light hover:border-indigo-200'
//                 }`}
//             >
//               {!f.highlight && (
//                 <div className="absolute inset-0 bg-gradient opacity-0 group-hover:opacity-[0.03] transition-opacity rounded-lg" />
//               )}
//               <div className="flex items-start justify-between mb-5">
//                 <div className={`w-12 h-12 rounded-sm flex items-center justify-center text-2xl border
//                   ${f.highlight ? 'bg-white/20 border-white/30' : 'bg-gradient-soft border-indigo-200'}`}>
//                   {f.icon}
//                 </div>
//                 <span className={`text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full
//                   ${f.highlight ? 'bg-white/20 text-white' : 'bg-indigo-50 text-primary border border-indigo-200'}`}>
//                   {f.badge}
//                 </span>
//               </div>
//               <h3 className={`font-display text-[17px] font-bold mb-2 ${f.highlight ? 'text-white' : 'text-text-primary'}`}>
//                 {f.title}
//               </h3>
//               <p className={`text-sm leading-[1.7] ${f.highlight ? 'text-indigo-200' : 'text-text-secondary'}`}>
//                 {f.desc}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ── COMPARISON TABLE ── */}
//       <section className="py-20 bg-white px-6 md:px-[max(24px,calc(50%-560px))]">
//         <div className="max-w-3xl mx-auto">
//           <div className="text-center mb-12">
//             <p className="text-xs font-bold tracking-[0.1em] uppercase text-primary mb-3">Comparison</p>
//             <h2 className="font-display text-[clamp(26px,3.5vw,40px)] font-extrabold text-text-primary">
//               Why not just use LinkedIn?
//             </h2>
//           </div>

//           <div className="bg-bg rounded-xl border border-border-light overflow-hidden shadow-sm">
//             {/* Header */}
//             <div className="grid grid-cols-4 bg-white border-b border-border-light">
//               <div className="p-4 text-[13px] font-bold text-text-muted">Feature</div>
//               <div className="p-4 text-center">
//                 <div className="font-display text-sm font-bold text-gradient">SkillNetAI</div>
//               </div>
//               <div className="p-4 text-center">
//                 <div className="text-sm font-semibold text-text-muted">LinkedIn</div>
//               </div>
//               <div className="p-4 text-center">
//                 <div className="text-sm font-semibold text-text-muted">Discord</div>
//               </div>
//             </div>
//             {/* Rows */}
//             {comparisonRows.map((row, i) => (
//               <div key={row.feature} className={`grid grid-cols-4 border-b border-border-light last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-bg'}`}>
//                 <div className="p-4 text-sm text-text-secondary font-medium">{row.feature}</div>
//                 {[row.skillnet, row.linkedin, row.discord].map((val, j) => (
//                   <div key={j} className="p-4 flex justify-center items-center">
//                     {val
//                       ? <span className="w-6 h-6 rounded-full bg-emerald-50 border border-green-200 flex items-center justify-center text-success text-xs font-bold">✓</span>
//                       : <span className="w-6 h-6 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-text-muted text-xs">—</span>
//                     }
//                   </div>
//                 ))}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── CTA ── */}
//       <section className="py-20 bg-bg px-6 md:px-[max(24px,calc(50%-560px))]">
//         <div className="bg-gradient rounded-xl p-12 text-center max-w-3xl mx-auto relative overflow-hidden">
//           <div className="absolute w-64 h-64 bg-white rounded-full blur-[100px] opacity-10 -top-16 -right-16 pointer-events-none" />
//           <div className="relative z-10">
//             <h2 className="font-display text-[clamp(22px,3vw,34px)] font-extrabold text-white mb-4">
//               All features. Zero cost for students.
//             </h2>
//             <p className="text-indigo-200 mb-7 max-w-sm mx-auto leading-[1.7]">
//               SkillNetAI is free for all students. No credit card required.
//             </p>
//             <Button variant="secondary" size="lg" onClick={() => { sessionStorage.setItem('skillnet_auth', 'true'); navigate('/app/dashboard') }}>
//               🚀 Start Building Free
//             </Button>
//           </div>
//         </div>
//       </section>

//     </div>
//   )
// }
