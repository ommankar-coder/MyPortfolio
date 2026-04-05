import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const links = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Achievements", href: "#achievements" },
  { label: "Photographs", href: "#media" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const navigate = useNavigate();

  // Secret: click logo 5× within 3s → /admin
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    clickCount.current += 1;
    if (clickTimer.current) clearTimeout(clickTimer.current);
    if (clickCount.current >= 5) {
      clickCount.current = 0;
      navigate("/admin");
      return;
    }
    clickTimer.current = setTimeout(() => { clickCount.current = 0; }, 3000);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#020205]/80 backdrop-blur-2xl border-b border-white/5 shadow-[0_4px_40px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">

        {/* Logo — click 5× secretly to open admin */}
        <button
          onClick={handleLogoClick}
          className="relative text-xl font-black select-none cursor-pointer bg-transparent border-none p-0 group"
        >
          <span className="relative z-10 bg-gradient-to-r from-[#00E5FF] to-[#9D4EDD] bg-clip-text text-transparent transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(0,229,255,0.8)]">
            OM.
          </span>
          {/* Glow pulse on hover */}
          <span className="absolute inset-0 rounded-lg bg-[#00E5FF]/10 scale-0 group-hover:scale-100 transition-transform duration-300 blur-sm -z-10" />
        </button>

        {/* Desktop Links */}
        <div
          className="hidden md:flex items-center gap-1"
          onMouseLeave={() => setHovered(null)}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onMouseEnter={() => setHovered(l.href)}
              className="relative px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-lg group"
            >
              {/* Text color */}
              <span
                className={`relative z-10 transition-colors duration-200 ${
                  hovered === l.href ? "text-[#00E5FF]" : "text-slate-400"
                }`}
              >
                {l.label}
              </span>

              {/* Animated background pill on hover */}
              {hovered === l.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-lg bg-[#00E5FF]/8 border border-[#00E5FF]/15"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}

              {/* Cyan bottom line */}
              <span
                className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-gradient-to-r from-[#00E5FF] to-[#9D4EDD] transition-all duration-300 ${
                  hovered === l.href ? "w-4/5 opacity-100" : "w-0 opacity-0"
                }`}
              />
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-slate-400 hover:text-[#00E5FF] transition-colors duration-200 p-2 rounded-lg hover:bg-white/5"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-[#020205]/95 backdrop-blur-2xl border-b border-white/5 overflow-hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center px-4 py-3 rounded-xl text-slate-400 font-medium text-sm hover:text-[#00E5FF] hover:bg-[#00E5FF]/8 hover:border hover:border-[#00E5FF]/15 border border-transparent transition-all duration-200 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9D4EDD] mr-3 group-hover:bg-[#00E5FF] transition-colors duration-200 shrink-0" />
                  {l.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;