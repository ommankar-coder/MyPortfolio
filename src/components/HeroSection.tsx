import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { usePortfolio } from "@/hooks/usePortfolioData.tsx";

const roles = [
  "B.Tech CSE Student",
  "Full Stack Developer",
  "DSA Problem Solver",
  "Hackathon Enthusiast",
  "Tech Event Coordinator",
];

const useTypingEffect = (
  texts: string[],
  typingSpeed = 80,
  deletingSpeed = 50,
  pauseDuration = 1500,
) => {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText(
            isDeleting
              ? current.slice(0, displayText.length - 1)
              : current.slice(0, displayText.length + 1),
          );
        },
        isDeleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex, texts]);

  return displayText;
};

const Particle = ({ index }: { index: number }) => {
  const size = Math.random() * 3 + 1;
  const x = Math.random() * 100;
  const y = Math.random() * 100;
  const duration = Math.random() * 4 + 3;
  const delay = Math.random() * 3;

  return (
    <motion.div
      className="absolute rounded-full bg-primary/20"
      style={{ width: size, height: size, left: `${x}%`, top: `${y}%` }}
      animate={{
        y: [0, -30, 0],
        opacity: [0, 1, 0],
        scale: [0.5, 1, 0.5],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

const HeroSection = () => {
  const { data } = usePortfolio();
  const typedText = useTypingEffect(roles);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gradient orbs */}
      <motion.div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-[120px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-[120px]"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* Particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <Particle key={i} index={i} />
      ))}

      {/* Main Content */}
      <div className="section-container grid md:grid-cols-2 gap-10 items-center relative z-10">
        {/* LEFT TEXT */}
        <div className="text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mono text-primary text-sm mb-4 tracking-wider"
          >
            🚀 Building Digital Solutions
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6"
          >
            <span className="gradient-text">{data.hero.name}</span>
          </motion.h1>

          {/* Typing */}
          <div className="h-8 mb-8 flex items-center justify-center md:justify-start">
            <span className="text-lg text-muted-foreground">{data.hero.title || typedText}</span>

            <motion.span
              className="inline-block w-0.5 h-5 bg-primary ml-1"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 justify-center md:justify-start mb-10">
            <motion.a
              href="#contact"
              className="px-6 py-3 rounded-lg bg-primary text-primary-foreground"
              whileHover={{ scale: 1.05 }}
            >
              Get In Touch
            </motion.a>

            <motion.a
  href="/OM%20MANKAR%20resume.pdf"
  download="Om_Mankar_Resume.pdf"
  className="px-6 py-3 rounded-lg border border-border flex items-center gap-2 text-muted-foreground transition-all duration-300"
  whileHover={{
    scale: 1.08,
    boxShadow: "0px 0px 25px rgba(99,102,241,0.5)",
  }}
  whileTap={{ scale: 0.95 }}
>
  <Download size={16} />
  Download CV
</motion.a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 justify-center md:justify-start">

  <a
    href="https://github.com/ommankar-coder"
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 border border-border rounded-full text-muted-foreground transition-all duration-300 hover:scale-110 hover:text-primary hover:border-primary hover:shadow-lg hover:shadow-primary/40"
  >
    <Github size={20} />
  </a>

  <a
    href="https://www.linkedin.com/in/om-mankar-098a47347"
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 border border-border rounded-full text-muted-foreground transition-all duration-300 hover:scale-110 hover:text-primary hover:border-primary hover:shadow-lg hover:shadow-primary/40"
  >
    <Linkedin size={20} />
  </a>

  <a
    href="mailto:mankarom74@gmail.com"
    className="p-3 border border-border rounded-full text-muted-foreground transition-all duration-300 hover:scale-110 hover:text-primary hover:border-primary hover:shadow-lg hover:shadow-primary/40"
  >
    <Mail size={20} />
  </a>

</div>

        </div>

        
        {/* RIGHT PHOTO */}
        <div className="flex justify-center">
          <motion.div
            className="relative group cursor-pointer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.08 }}
          >
            {/* Glow Background */}
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl group-hover:bg-primary/40 transition-all duration-500"></div>

            {/* Image */}
            <motion.img
              src={data.hero.image || "/om.jpeg"}
              alt={data.hero.name}
              className="relative w-72 h-72 md:w-80 md:h-80 object-cover rounded-full border-4 border-primary/40 shadow-xl transition-all duration-500"
              whileHover={{
                rotate: 3,
                boxShadow: "0px 0px 60px rgba(99,102,241,0.6)",
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Icon */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
