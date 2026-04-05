import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { usePortfolio } from "@/hooks/usePortfolioData.tsx";

const SkillsSection = () => {
  const { data } = usePortfolio();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const skills = data.skills.map(skill => ({
    name: skill,
    level: 80 // Default level for now
  }));

  return (
    <section id="skills" className="section-container" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        className="section-title"
      >
        Skills
      </motion.h2>

      <div className="grid sm:grid-cols-2 gap-6">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="glass-card p-5"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="font-medium text-foreground text-sm">{skill.name}</span>
              <span className="mono text-xs text-primary">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <motion.div
                className="skill-bar-fill"
                initial={{ width: 0 }}
                animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                transition={{ duration: 1, delay: 0.3 + i * 0.05, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
