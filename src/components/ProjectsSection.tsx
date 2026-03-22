import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
  {
    title: "Portfolio Website",
    description: "A modern, animated portfolio built with React, Tailwind CSS, and Framer Motion.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    github: "#",
    live: "#",
  },
  {
    title: "SEVA SATU",
    description: "Seva Satu (Healthcare) is a platform that connects patients with doctors, online consultations, and medical resources, ensuring timely and accessible healthcare support for everyone.",
    tech: ["Tailwind CSS", "React", "MongoDB","Node.js"],
    github: "#",
    live: "#",
  },
  {
    title: "AI-Powered Secure File Encryption Decryption System",
    description: "An advanced system that uses AI-driven algorithms to securely encrypt and decrypt files, ensuring data confidentiality, integrity, and protection against unauthorized access.",
    tech: ["Python", "Flask", "HTML/CSS"],
    github: "#",
  },
  {
    title: "IoT-Based Smart Notice Board",
    description: "An IoT-enabled smart notice board that displays real-time updates, notices, and announcements digitally, replacing traditional paper boards for efficient communication.",
    tech: ["C++", "Raspberry Pi", "LED/LCD Display","HTML/CSS"],
    github: "#",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-container" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        className="section-title"
      >
        Projects
      </motion.h2>

      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30, rotateX: 10 }}
            animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ delay: 0.15 * i, type: "spring", stiffness: 100 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="glass-card-hover p-6 flex flex-col group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <motion.div whileHover={{ rotate: 15 }} transition={{ type: "spring" }}>
                <Folder size={28} className="text-primary" />
              </motion.div>
              <div className="flex gap-3">
                {project.github && (
                  <motion.a
                    href={project.github}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    whileHover={{ scale: 1.2, y: -2 }}
                  >
                    <Github size={18} />
                  </motion.a>
                )}
                {project.live && (
                  <motion.a
                    href={project.live}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    whileHover={{ scale: 1.2, y: -2 }}
                  >
                    <ExternalLink size={18} />
                  </motion.a>
                )}
              </div>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-4 flex-1">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, ti) => (
                <motion.span
                  key={t}
                  className="mono text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 + ti * 0.05 }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
