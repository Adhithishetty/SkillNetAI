export default function PageWrapper({ children, gradient }) {
  return (
    <div className={`min-h-screen flex items-center justify-center bg-gradient-to-br ${gradient} relative overflow-hidden`}>

      {/* subtle grid */}
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:50px_50px]" />

      {children}
    </div>
  )
}