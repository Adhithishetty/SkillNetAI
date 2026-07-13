import { Mail, Phone } from "lucide-react";

export default function Contact() {
  const team = [
    {
      name: "Gayatri Shewale",
      role: "Student",
      email: "gayatri@email.com",
      phone: "+91 8625881256",
    },
    {
      name: "Adhithi Shetty",
      role: "Student",
      email: "adhithi@email.com",
      phone: "+91 9096366433",
    },
  ];

  return (
    <div className="min-h-screen px-6 py-14 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center">
  
  {/* HEADER */}
  <div className="mb-12 text-center max-w-2xl">
    <h2 className="font-display text-[34px] font-extrabold text-white mb-2">
      Contact Us
    </h2>
    <p className="text-white/80">
      Have questions, ideas, or collaboration plans? Reach out to us.
    </p>
  </div>

  {/* CARDS */}
 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-4xl">
    {team.map((member, index) => (
      <div
        key={index}
        className="
          bg-white/20 backdrop-blur-xl
          border border-white/20
          rounded-2xl p-6
          shadow-lg
          hover:shadow-xl hover:-translate-y-1
          transition-all duration-300
        "
      >
        {/* AVATAR */}
        <div className="w-12 h-12 rounded-full bg-white/30 flex items-center justify-center text-white font-bold mb-4">
          {member.name.charAt(0)}
        </div>

        {/* NAME */}
        <div className="text-lg font-semibold text-white">
          {member.name}
        </div>

        {/* ROLE */}
        <div className="text-sm text-white/70 mb-4">
          {member.role}
        </div>

        {/* EMAIL */}
        <a
          href={`mailto:${member.email}`}
          className="flex items-center gap-2 text-sm text-white hover:underline mb-2"
        >
          <Mail size={16} />
          {member.email}
        </a>

        {/* PHONE */}
        <div className="flex items-center gap-2 text-sm text-white/80">
          <Phone size={16} />
          {member.phone}
        </div>
      </div>
    ))}
  </div>

  {/* NOTE */}
  <div className="mt-12 w-full max-w-2xl">
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-6 py-4 text-white/80 text-sm text-center">
      💡 For project-related queries, please include your project name while contacting.
    </div>
  </div>

</div>
  );
}