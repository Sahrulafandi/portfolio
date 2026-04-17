import React, { useEffect, useState } from 'react';
import { FaInstagram, FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Cloud, Code2, Terminal, Cpu, Database, Menu, X, Code, Layout, Target, Phone, MapPin, GraduationCap, Mail } from 'lucide-react';

/* ================= ANIMATION VARIANTS ================= */
const floatingAnimation = {
  y: [0, -15, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};

const pulseAnimation = {
  scale: [1, 1.05, 1],
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 120, damping: 10 },
  },
};

/* ================= COMPONENT: FLOATING WHATSAPP ================= */
const FloatingWA = () => (
  <motion.a
    href="https://wa.me/62895442527664"
    target="_blank"
    rel="noopener noreferrer"
    animate={pulseAnimation}
    whileHover={{ scale: 1.15 }}
    whileTap={{ scale: 0.9 }}
    className="fixed bottom-6 right-6 z-[999] bg-green-500 text-white p-4 rounded-full shadow-2xl shadow-green-500/40 flex items-center justify-center border-2 border-white/20"
  >
    <FaWhatsapp size={28} />
  </motion.a>
);

/* ================= COMPONENT: NAVBAR ================= */
const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);
  const NavItems = ['home', 'about', 'skil', 'contact'];

  useEffect(() => {
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.6 },
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed w-full flex justify-center top-0 md:top-4 z-50 px-4 py-3 md:py-0">
      <motion.div animate={{ width: isOpen ? '100%' : '90%', maxWidth: '1100px' }} className="relative flex justify-between items-center px-6 py-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl w-full">
        <a href="#home" className="z-50 group inline-block">
          <div className="h-12 w-12 md:h-16 md:w-16 overflow-hidden rounded-full border-2 border-white shadow-lg">
            <img src="/sahrulafandi.jpeg" alt="Logo Sahrul" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110" />
          </div>
        </a>
        <div className="md:hidden z-50">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        <div className="hidden md:flex space-x-2">
          {NavItems.map((item) => (
            <NavLink key={item} item={item} activeSection={activeSection} />
          ))}
        </div>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 mt-2 p-6 bg-slate-900/95 backdrop-blur-3xl rounded-2xl border border-white/10 flex flex-col space-y-4 md:hidden items-center shadow-2xl"
            >
              {NavItems.map((item) => (
                <NavLink key={item} item={item} activeSection={activeSection} onClick={() => setIsOpen(false)} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </nav>
  );
};

const NavLink = ({ item, activeSection, onClick }) => (
  <motion.a
    href={`#${item}`}
    onClick={onClick}
    className={`relative px-5 py-2 rounded-xl capitalize transition-all duration-300 w-full text-center md:w-auto font-medium
      ${activeSection === item ? 'text-white bg-blue-600/20 border border-blue-400/30' : 'text-white/60 border border-transparent hover:text-white'}`}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    {item === 'skil' ? 'Skills' : item}
  </motion.a>
);

/* ================= COMPONENT: HERO ================= */
const Hero = () => {
  const name = 'Sahrul';
  const surname = 'Afandi';

  return (
    <section id="home" className="min-h-screen flex items-center bg-[#050505] text-white px-6 md:px-24 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10 py-20">
        <div className="text-left">
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-[0.85]">
            <div className="flex flex-wrap mb-1 md:mb-0">
              {name.split('').map((char, i) => (
                <motion.span key={i} variants={letterVariants} className="inline-block">
                  {char}
                </motion.span>
              ))}
            </div>
            <div className="flex flex-wrap text-blue-500">
              {surname.split('').map((char, i) => (
                <motion.span key={i} variants={letterVariants} className="inline-block">
                  {char}
                </motion.span>
              ))}
            </div>
          </motion.div>
          <motion.p initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 1, duration: 0.8 }} className="mt-8 text-white/60 max-w-md text-lg md:text-xl border-l-2 border-blue-500 pl-6 font-mono">
            Alumni SMK Negeri 1 Bangsri . Fokus pada pengembangan solusi digital modern dengan Python dan React.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }} className="mt-10 flex gap-4">
            <a href="#contact" className="px-6 py-3 md:px-8 bg-blue-600 rounded-xl font-bold hover:shadow-lg hover:shadow-blue-600/30 transition-all text-sm md:text-base flex items-center gap-2">
              <Phone size={18} />
              Kontak
            </a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 1 }} className="relative hidden lg:block">
          <motion.div animate={floatingAnimation} className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 shadow-3xl">
            <div className="absolute -top-6 -right-6 bg-yellow-400 p-4 rounded-3xl shadow-xl shadow-yellow-400/20 rotate-12">
              <Star className="text-black fill-black" size={28} />
            </div>
            <div className="bg-[#1e293b] rounded-[2rem] p-8 border border-white/5 shadow-inner">
              <div className="flex gap-2 mb-8">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="font-mono text-lg space-y-2">
                <p>
                  <span className="text-pink-400">const</span> <span className="text-yellow-300">stack</span> = {'{'}
                </p>
                <p className="pl-6 text-blue-400">
                  logic: <span className="text-emerald-400">'Python'</span>,
                </p>
                <p className="pl-6 text-blue-400">
                  ui: <span className="text-emerald-400">'React.js'</span>,
                </p>
                <p className="pl-6 text-blue-400">
                  style: <span className="text-emerald-400">'Tailwind'</span>
                </p>
                <p>{'};'}</p>
              </div>
            </div>
            <div className="flex justify-between mt-10 gap-4">
              {[<Code2 />, <Terminal />, <Cpu />, <Database />].map((icon, idx) => (
                <div key={idx} className="p-4 bg-white/5 rounded-2xl border border-white/10 text-blue-400">
                  {React.cloneElement(icon, { size: 28 })}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

/* ================= COMPONENT: ABOUT & EDUCATION (COMBINED) ================= */
const AboutSection = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const eduData = [
    {
      year: "2022 - 2025",
      school: "SMK Negeri 1 Bangsri",
      major: "Pengembangan Perangkat Lunak & GIM",
      desc: "Fokus pada rekayasa perangkat lunak, algoritma, dan framework web modern.",
      icon: <Code2 size={18} />,
    },
    {
      year: "2020 - 2023",
      school: "SMP Negeri 2 Bangsri",
      desc: "Awal mula ketertarikan mendalam pada teknologi dan logika komputer.",
      icon: <GraduationCap size={18} />,
    },
  ];

  return (
    <section id="about" ref={ref} className="py-24 bg-[#0a0a0a] text-white px-8 md:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* LEFT: ABOUT CONTENT */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          animate={inView ? { opacity: 1, x: 0 } : {}} 
          transition={{ duration: 0.8 }} 
          className="lg:col-span-7 relative bg-white/5 backdrop-blur-3xl p-8 md:p-10 rounded-[3rem] border border-white/10 shadow-3xl"
        >
          <div className="absolute -top-6 -left-6 p-4 bg-sky-600 rounded-3xl rotate-12 shadow-2xl shadow-sky-600/30">
            <Code size={28} className="text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6 leading-tight">
            Crafting clean,<span className="text-sky-400 block italic"> creating impact</span>
          </h2>
          <p className="text-white/60 text-lg font-mono mb-8 leading-relaxed">
            Sebagai siswa SMK jurusan Teknik Informatika, saya mendedikasikan waktu saya untuk mempelajari cara membangun sistem yang efisien dan desain antarmuka yang menarik.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { t: 'Keahlian Logika Teruji', c: 'sky' },
              { t: 'React/Tailwind Stack', c: 'emerald' },
              { t: 'Fokus pada Performa', c: 'yellow' },
              { t: 'Solusi Digital Kreatif', c: 'blue' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                <Target className={`text-${item.c}-400`} size={18} />
                <span className="font-medium text-sm text-white/90">{item.t}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT: EDUCATION TIMELINE */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }} 
          animate={inView ? { opacity: 1, x: 0 } : {}} 
          transition={{ duration: 0.8, delay: 0.2 }} 
          className="lg:col-span-5 space-y-6 pt-4 lg:pt-10"
        >
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2"><span className="text-blue-500">Pendidikan</span></h2>
            <div className="h-1 w-12 bg-blue-600 rounded-full" />
          </div>

          <div className="relative border-l-2 border-white/10 pl-6 space-y-8">
            {eduData.map((edu, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[33px] top-0 w-4 h-4 bg-blue-600 rounded-full border-2 border-[#0a0a0a] shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:border-blue-500/30 transition-all group backdrop-blur-sm">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-blue-400 font-mono text-[10px] font-bold bg-blue-500/10 px-3 py-1 rounded-full">
                      {edu.year}
                    </span>
                    <div className="text-white/20 group-hover:text-blue-500 transition-colors">
                      {edu.icon}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                    {edu.school}
                  </h3>
                  <p className="text-blue-400/70 text-xs font-semibold mb-2">{edu.major}</p>
                  <p className="text-white/40 text-xs leading-relaxed italic">
                    "{edu.desc}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

/* ================= COMPONENT: SKILLS ================= */
const Skills = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const skillData = [
    {
      title: 'Pengembangan Web',
      desc: 'Situs web modern dan responsif yang dibangun dengan React.js dan Tailwind CSS.',
      icon: <Layout size={32} />,
      color: 'from-blue-500 to-cyan-500',
      tags: ['React', 'Tailwind', 'Vite'],
    },
    {
      title: 'Backend & Logic',
      desc: 'Membangun API efisien dan logika sistem yang kuat menggunakan Python.',
      icon: <Database size={32} />,
      color: 'from-red-500 to-orange-500',
      tags: ['Python', 'Laravel', 'MySQL'],
    },
    {
      title: 'Solusi Cloud',
      desc: 'Infrastruktur skalabel untuk memastikan performa optimal aplikasi.',
      icon: <Cloud size={32} />,
      color: 'from-purple-500 to-blue-600',
      tags: ['Cloud', 'Vercel', 'Firebase'],
    },
  ];

  return (
    <section id="skil" ref={ref} className="py-24 bg-[#0a0a0a] px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-4xl md:text-5xl font-bold text-white mb-4">
            Creative Web Development
          </motion.h2>
          <div className="h-1 w-20 bg-blue-600 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillData.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:border-blue-500/50"
            >
              <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${skill.color} opacity-10 blur-[50px] group-hover:opacity-20 transition-opacity`} />
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center text-white mb-8 shadow-lg shadow-blue-500/20`}>{skill.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{skill.title}</h3>
              <p className="text-white/50 leading-relaxed mb-8 text-sm italic">{skill.desc}</p>
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag, idx) => (
                  <span key={idx} className="text-[10px] uppercase tracking-widest font-bold text-blue-400 bg-blue-500/10 px-3 py-1 rounded-lg">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ================= COMPONENT: CONTACT ================= */
const Contact = () => {
  const contactDetails = [
    { icon: <Mail className="text-white" size={20} />, bgColor: 'bg-gradient-to-br from-cyan-400 to-cyan-600', title: 'sahrulafandi812@gmail.com', label: 'Email', shadow: 'shadow-cyan-500/20' },
    { icon: <Phone className="text-white" size={20} />, bgColor: 'bg-gradient-to-br from-emerald-400 to-emerald-600', title: '+62 8954 2252 7664', label: 'WhatsApp', shadow: 'shadow-emerald-500/20' },
    { icon: <MapPin className="text-white" size={20} />, bgColor: 'bg-gradient-to-br from-violet-400 to-violet-600', title: 'Bangsri, Jepara', label: 'Location', shadow: 'shadow-violet-500/20' },
  ];

  return (
    <section id="contact" className="py-20 md:py-32 bg-[#050505] px-4 md:px-24 relative overflow-hidden">
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#0f172a]/40 backdrop-blur-2xl border border-white/5 p-8 md:p-14 rounded-[2rem] md:rounded-[3rem] shadow-2xl relative"
        >
          <div className="mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Hubungi <span className="text-blue-500 italic">Saya</span>
            </h2>
            <p className="text-white/40 font-mono text-[10px] tracking-widest uppercase">Let's build something extraordinary</p>
          </div>
          <div className="space-y-5">
            {contactDetails.map((item, i) => (
              <motion.div key={i} whileHover={{ x: 10 }} className="flex items-center gap-5 p-5 bg-white/[0.02] rounded-2xl border border-white/5">
                <div className={`w-12 h-12 ${item.bgColor} rounded-xl flex items-center justify-center shadow-lg ${item.shadow}`}>{item.icon}</div>
                <div>
                  <span className="text-[10px] uppercase text-white/30 font-bold">{item.label}</span>
                  <p className="text-white font-medium text-sm md:text-lg">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ================= MAIN APP ================= */
export default function App() {
  return (
    <div className="bg-[#050505] font-sans antialiased selection:bg-blue-500 selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <Skills />
        <Contact />
      </main>

      <FloatingWA />

      <footer className="py-12 text-center border-t border-white/5">
        <div className="flex justify-center gap-6 text-2xl mb-6">
          <a href="https://instagram.com/4rraabb" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-pink-500 transition duration-300">
            <FaInstagram />
          </a>
          <a href="https://wa.me/62895442527664" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-green-500 transition duration-300">
            <FaWhatsapp />
          </a>
          <a href="https://www.linkedin.com/in/sahrul-afandi-232741311" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-blue-500 transition duration-300">
            <FaLinkedin />
          </a>
          <a href="https://github.com/Sahrulafandi" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-gray-300 transition duration-300">
            <FaGithub />
          </a>
        </div>
        <p className="text-white/20 text-xs font-mono tracking-widest uppercase">© 2026 Portofolio Digital — Sahrul Afandi</p>
      </footer>
    </div>
  );
}