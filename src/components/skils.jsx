import React from 'react';
// Import icon sesuai dengan skill kamu
import { FaReact, FaLaravel, FaPython } from 'react-icons/fa';
import { SiTailwindcss, SiFramer, SiMysql } from 'react-icons/si';

// 1. Komponen Kecil untuk Kartu (Card)
const SkillCard = ({ icon: Icon, title, description, skills, colorClass }) => {
  return (
    <div className="bg-white/80 backdrop-blur-md p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col items-start transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 group">
      {/* Icon Box */}
      <div className={`p-4 rounded-2xl mb-6 text-white text-3xl shadow-lg transition-transform duration-300 group-hover:rotate-6 ${colorClass}`}>
        <Icon />
      </div>

      {/* Title & Description */}
      <h3 className="text-2xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed mb-6 text-sm">
        {description}
      </p>

      {/* Skill Tags (Tech Stack) */}
      <div className="flex flex-wrap gap-2 mb-8">
        {skills.map((skill, index) => (
          <span 
            key={index} 
            className="px-3 py-1 bg-gray-100 text-gray-500 text-[10px] font-bold uppercase tracking-widest rounded-lg border border-gray-200"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Button Style Link */}
      <button className="text-blue-600 font-bold flex items-center gap-2 group/btn">
        Pelajari Selengkapnya 
        <span className="transition-all duration-300 group-hover/btn:ml-2">→</span>
      </button>
    </div>
  );
};

// 2. Komponen Utama Section
const SkillsSection = () => {
  const myData = [
    {
      title: "Pengembangan Web",
      description: "Membangun website modern yang responsif dan interaktif dengan optimasi performa tinggi.",
      skills: ["React.js", "Tailwind CSS", "Framer Motion"],
      icon: FaReact,
      colorClass: "bg-gradient-to-br from-blue-400 to-blue-600"
    },
    {
      title: "Backend & Database",
      description: "Pembuatan sistem API yang aman dan manajemen database yang terstruktur untuk aplikasi skala besar.",
      skills: ["Laravel", "MySQL", "PHP"],
      icon: FaLaravel,
      colorClass: "bg-gradient-to-br from-red-500 to-red-600"
    },
    {
      title: "Python & Automation",
      description: "Otomasi tugas, pengolahan data, dan pembuatan aplikasi cerdas menggunakan ekosistem Python.",
      skills: ["Python", "Streamlit", "Numpy"],
      icon: FaPython,
      colorClass: "bg-gradient-to-br from-yellow-400 to-yellow-600"
    }
  ];

  return (
    <section className="min-h-screen bg-[#f1f5f9] py-20 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-16 text-center lg:text-left">
          <h4 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2">My Expertise</h4>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">Layanan & Skill Saya</h2>
          <div className="h-1.5 w-20 bg-blue-600 rounded-full hidden lg:block"></div>
        </div>

        {/* Grid Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {myData.map((item, index) => (
            <SkillCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

/* ================= COMPONENT: CONTACT (DIRECT TO WA) ================= */
const Contact = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const handleWhatsApp = () => {
    const phoneNumber = "+62 8954 2252 7664"; // GANTI dengan nomor WA kamu (awali dengan 62)
    const message = encodeURIComponent("Halo Sahrul, saya tertarik untuk bekerja sama dengan Anda.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section id="contact" ref={ref} className="py-32 bg-[#050505] px-8 md:px-24 relative overflow-hidden">
      {/* Dekorasi Background */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px]" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-12 md:p-20 text-center shadow-3xl"
        >
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-blue-600/40"
          >
            <Send className="text-white" size={36} />
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
            Punya Proyek <span className="text-blue-500 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Hebat?</span>
          </h2>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
            Saya selalu terbuka untuk diskusi mengenai pengembangan web, otomasi Python, atau peluang kolaborasi lainnya. Mari bangun sesuatu yang luar biasa bersama!
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            {/* Tombol WhatsApp Utama */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleWhatsApp}
              className="group relative px-10 py-5 bg-blue-600 rounded-2xl font-black text-white flex items-center gap-4 overflow-hidden shadow-2xl shadow-blue-600/30 transition-all hover:bg-blue-500"
            >
              <Zap size={20} className="fill-white" />
              <span>HUBUNGI VIA WHATSAPP</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.button>

            {/* Tombol Email (Opsional) */}
            <button className="px-10 py-5 bg-white/5 border border-white/10 rounded-2xl font-bold text-white hover:bg-white/10 transition-all flex items-center gap-3">
              <span>Copy Email</span>
            </button>
          </div>

          <div className="mt-16 flex justify-center gap-10 text-white/30 font-mono text-sm tracking-widest uppercase">
            <span>Fast Response</span>
            <span className="text-blue-600">•</span>
            <span>Worldwide Work</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};