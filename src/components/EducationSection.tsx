import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap } from "lucide-react";
import { usePortfolio } from "@/hooks/usePortfolioData.tsx";

const statusLabels: Record<number, string> = {
  0: "Currently in 2nd Year",
  1: "Completed",
};

const EducationSection = () => {
  const { data } = usePortfolio();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="section-container" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        className="text-3xl md:text-4xl font-bold mb-16 text-[#00E5FF]"
      >
        Education
      </motion.h2>

      <div className="relative">
        {/* ── Desktop: center vertical line ── */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

        {/* ── Mobile: left vertical line ── */}
        <div className="block md:hidden absolute left-3 top-0 bottom-0 w-px bg-white/10" />

        <div className="space-y-12 md:space-y-16">
          {data.education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.2, duration: 0.6 }}
              className={`relative flex items-start md:items-center
                /* mobile: always left-aligned */
                flex-col pl-10
                /* desktop: alternating */
                md:pl-0 md:flex-row ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
            >
              {/* ── Mobile dot (left side) ── */}
              <div className="block md:hidden absolute left-1.5 top-6 w-3 h-3 rounded-full bg-[#00E5FF] shadow-[0_0_10px_rgba(0,229,255,0.7)] z-10 -translate-x-1/2" />

              {/* ── Desktop dot (center) ── */}
              <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.6)] z-10" />

              {/* Card side */}
              <div className={`w-full md:flex-1 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"}`}>
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    borderColor: "rgba(0,229,255,0.3)",
                    boxShadow: "0 16px 40px -12px rgba(0,229,255,0.2)"
                  }}
                  className="p-7 rounded-3xl bg-[#0A0A0C] border border-white/10 group cursor-pointer transition-all duration-300"
                >
                  {/* Icon + Period */}
                  <div className={`flex items-center gap-2 mb-3 text-[#00E5FF] text-xs font-bold ${
                    i % 2 === 0 ? "justify-start md:justify-end" : "justify-start"
                  }`}>
                    <GraduationCap size={16} />
                    <span>{edu.duration}</span>
                  </div>

                  <h3 className="text-xl font-extrabold text-white mb-2 group-hover:text-[#00E5FF] transition-colors leading-snug">
                    {edu.degree}
                  </h3>

                  <p className="text-sm text-slate-400 mb-5 group-hover:text-slate-300 transition-colors">
                    {edu.institution}
                  </p>

                  <span className="inline-block px-4 py-1.5 rounded-full bg-[#00E5FF]/10 text-[#00E5FF] text-xs font-bold border border-[#00E5FF]/20">
                    {statusLabels[i] ?? "Completed"}
                  </span>
                </motion.div>
              </div>

              {/* Empty opposite side (desktop only) */}
              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
