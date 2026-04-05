import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { usePortfolio } from "@/hooks/usePortfolioData.tsx";

const skillColors: Record<string, string> = {
  "C++":         "#00B4D8",
  "Python":      "#FFD166",
  "JAVA":        "#EF476F",
  "HTML":        "#F4845F",
  "CSS":         "#4CC9F0",
  "JAVASCRIPT":  "#F7B731",
  "REACT JS":    "#61DAFB",
  "TAILWIND CSS":"#38BDF8",
  "MYSQL":       "#00758F",
};

const getColor = (name: string) => skillColors[name] ?? "#00E5FF";

const SkillsSection = () => {
  const { data } = usePortfolio();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="section-container" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        className="text-3xl md:text-4xl font-bold mb-12 text-[#00E5FF]"
      >
        Skills
      </motion.h2>

      <div className="grid sm:grid-cols-2 gap-5">
        {data.skills.map((skill, i) => {
          const color = getColor(skill);
          const isHovered = hoveredSkill === skill;

          return (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.06 * i, duration: 0.5 }}
              onMouseEnter={() => setHoveredSkill(skill)}
              onMouseLeave={() => setHoveredSkill(null)}
              style={{
                borderColor: isHovered ? `${color}33` : "rgba(255,255,255,0.05)",
                boxShadow: isHovered ? `0 12px 36px -10px ${color}30` : "none",
              }}
              className="p-6 rounded-3xl bg-[#0A0A0C] border cursor-pointer transition-all duration-300 group"
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  {/* Color dot */}
                  <span
                    className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: color,
                      boxShadow: isHovered ? `0 0 8px ${color}` : "none",
                    }}
                  />
                  <span
                    className="font-bold text-sm transition-colors duration-200"
                    style={{ color: isHovered ? color : "#e2e8f0" }}
                  >
                    {skill}
                  </span>
                </div>
                <span
                  className="text-xs font-black font-mono transition-colors duration-200"
                  style={{ color: isHovered ? color : "#64748b" }}
                >
                  80%
                </span>
              </div>

              {/* Skill bar */}
              <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: "80%" } : { width: 0 }}
                  transition={{ duration: 1.2, delay: 0.2 + i * 0.06, ease: "easeOut" }}
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    background: isHovered
                      ? `linear-gradient(90deg, ${color}, ${color}bb)`
                      : `linear-gradient(90deg, #00E5FF44, #9D4EDD44)`,
                    boxShadow: isHovered ? `0 0 10px ${color}88` : "none",
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsSection;
