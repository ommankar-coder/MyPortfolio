import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Star, Medal, Code, Users } from "lucide-react"; // Added Users icon for ISTE role

const achievements = [
  {
    title: "ISTE Vice President – Agnihotri School of Technology, Wardha",
    description:
      "Served as Vice President of the ISTE student chapter, leading initiatives, organizing workshops, and promoting technical activities among students.",
    icon: Users,
  },
  {
    title: "Front-End Internship – WideshofTech, Nagpur",
    description:
      "Completed a front-end development internship at WideshofTech, Nagpur, working on React projects, enhancing UI/UX skills, and contributing to real-world applications.",
    icon: Code,
  },
  {
    title: "NCE Conference – IIT Guwahati",
    description:
      "Participated in the National Conference on Entrepreneurship organized by E-Cell, IIT Guwahati, gaining insights into innovation, startups, and networking with industry leaders.",
    icon: Award,
  },
  {
    title: "Hackathon Participations",
    description:
      "Actively took part in multiple hackathons, building innovative solutions, collaborating with diverse teams, and enhancing technical and problem-solving skills.",
    icon: Medal,
  },
  {
    title: "Campus Ambassador – EDC IIT Delhi",
    description:
      "Recognized with a certificate for representing the Entrepreneurship Development Cell (EDC) of IIT Delhi, promoting initiatives, and engaging peers in innovation and entrepreneurship activities.",
    icon: Star,
  },
];

const AchievementsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="section-container" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        className="section-title"
      >
        Achievements
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-6">
        {achievements.map((a, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 * i, type: "spring", stiffness: 100 }}
            className="glass-card-hover p-6 text-center group"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors animate-pulse-glow">
              <a.icon size={24} />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-3">{a.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{a.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AchievementsSection;