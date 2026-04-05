import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Star, Medal, Code, Users, Bookmark } from "lucide-react";
import { usePortfolio } from "@/hooks/usePortfolioData.tsx";

const AchievementsSection = () => {
  const { data } = usePortfolio();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const getIcon = (iconName: string) => {
    if (!iconName) return Medal;
    switch (iconName.toLowerCase()) {
      case 'users': return Users;
      case 'code': return Code;
      case 'ribbon': return Bookmark;
      case 'medal': return Award;
      case 'star': return Star;
      default: return Medal;
    }
  };

  return (
    <section id="achievements" className="section-container" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        className="text-3xl md:text-4xl font-bold mb-12 text-[#00E5FF]"
      >
        Achievements
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8">
        {data.achievements.map((a, i) => {
          const Icon = getIcon(a.icon);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.15 * i, type: "spring", stiffness: 80 }}
              whileHover={{ 
                scale: 1.03, 
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                boxShadow: "0 20px 50px -20px rgba(0, 229, 255, 0.15)"
              }}
              className="p-10 rounded-[2.5rem] bg-[#0A0A0C] border border-white/5 text-center group cursor-pointer transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-3xl bg-[#121E24] text-[#00E5FF] flex items-center justify-center mx-auto mb-8 shadow-xl transition-all duration-500 group-hover:scale-110">
                <Icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 leading-tight group-hover:text-[#00E5FF] transition-colors">
                {a.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                {a.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default AchievementsSection;