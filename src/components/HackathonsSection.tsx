import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Users, Calendar, Layout } from "lucide-react";
import { usePortfolio } from "@/hooks/usePortfolioData.tsx";

const HackathonsSection = () => {
  const { data } = usePortfolio();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const getIcon = (type: string = "") => {
    switch (type.toLowerCase()) {
      case 'hackathon': return Trophy;
      case 'conference': return Users;
      case 'organiser': return Layout;
      default: return Calendar;
    }
  };

  return (
    <section id="hackathons" className="section-container" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        className="text-3xl md:text-4xl font-bold mb-12 text-[#00E5FF]"
      >
        Hackathons & Events
      </motion.h2>

      <div className="grid sm:grid-cols-2 gap-8">
        {data.hackathons.map((event, i) => {
          const Icon = getIcon(event.role);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i }}
              whileHover={{ 
                scale: 1.02, 
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                boxShadow: "0 20px 40px -15px rgba(0, 229, 255, 0.15)"
              }}
              className="p-8 rounded-[2rem] bg-[#0A0A0C] border border-white/5 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#121E24] text-[#00E5FF] flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                  <Icon size={26} />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#9D4EDD] font-black">{event.role}</span>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#00E5FF] transition-colors">{event.name}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed line-clamp-3 group-hover:text-slate-300 transition-colors">
                    {event.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default HackathonsSection;
