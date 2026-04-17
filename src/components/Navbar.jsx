import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const NavItems = ["home", "about", "skil", "contact"];

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        window.scrollTo({
          top: elementRect - bodyRect - offset,
          behavior: "smooth"
        });
      }
    }, 300);
  };

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed w-full flex justify-center top-0 md:top-4 z-[999] px-4 py-3 md:py-0">
      <motion.div
        animate={{ width: isOpen ? "100%" : "90%", maxWidth: "1100px" }}
        className="relative flex justify-between items-center px-6 py-3 bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl w-full"
      >
        <a href="#home" onClick={(e) => scrollToSection(e, "home")} className="font-bold text-white text-xl z-50">
          Sahrul<span className="text-blue-400">.</span>
        </a>
        
        <div className="md:hidden z-50">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2 outline-none">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <div className="hidden md:flex space-x-2">
          {NavItems.map((item) => (
            <NavLink key={item} item={item} activeSection={activeSection} onClick={scrollToSection} />
          ))}
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 right-0 mt-2 p-6 bg-slate-900/95 backdrop-blur-3xl rounded-2xl border border-white/10 flex flex-col space-y-4 md:hidden items-center shadow-2xl overflow-hidden"
            >
              {NavItems.map((item) => (
                <NavLink key={item} item={item} activeSection={activeSection} onClick={scrollToSection} />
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
    onClick={(e) => onClick(e, item)}
    className={`relative px-5 py-3 rounded-xl capitalize transition-all duration-300 w-full text-center md:w-auto font-medium text-sm md:text-base
      ${activeSection === item ? "text-white bg-blue-600/20 border border-blue-400/30" : "text-white/60 border border-transparent hover:text-white"}`}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    {item}
  </motion.a>
);

export default Navbar;