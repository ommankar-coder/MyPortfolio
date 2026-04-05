import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Code, Cpu, Zap } from "lucide-react";
import { usePortfolio } from "@/hooks/usePortfolioData.tsx";

const CountUp = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const totalSteps = duration / 16;
    const stepValue = target / totalSteps;
    
    const interval = setInterval(() => {
      start += stepValue;
      if (start >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(interval);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const HighlightedBio = ({ text }: { text: string }) => {
  // Simple highlighter for the specific institutions mentioned in the image
  const highlights = [
    "Tulsiramji Gaikwad-Patil College of Engineering, Nagpur",
    "IIT Guwahati"
  ];
  
  let parts = [text];
  highlights.forEach(h => {
    const newParts: string[] = [];
    parts.forEach(p => {
      if (typeof p === 'string') {
        const split = p.split(h);
        for (let i = 0; i < split.length; i++) {
          newParts.push(split[i]);
          if (i < split.length - 1) {
            newParts.push(h as any);
          }
        }
      } else {
        newParts.push(p);
      }
    });
    parts = newParts;
  });

  return (
    <p className="text-slate-300 leading-relaxed text-lg sm:text-xl font-medium">
      {parts.map((p, i) => (
        highlights.includes(p as string) ? (
          <span key={i} className="text-[#00BFFF] cursor-pointer hover:underline">{p}</span>
        ) : p
      ))}
    </p>
  );
};

const AboutSection = () => {
  const { data } = usePortfolio();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stats = data.about.stats;

  return (
    <section id="about" className="section-container" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        className="text-3xl md:text-4xl font-bold mb-12 text-[#00E5FF]"
      >
        About Me
      </motion.h2>

      <div className="grid md:grid-cols-12 gap-8 items-stretch">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="md:col-span-8 p-8 sm:p-12 rounded-[2.5rem] bg-[#0A0A0C] border border-white/5 relative overflow-hidden"
        >
          <div className="space-y-12">
            <HighlightedBio text={data.about.bio} />

            {/* Premium Stats Grid */}
            <div className="grid grid-cols-3 gap-8 pt-10 border-t border-white/5">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="text-center group"
                >
                  <div className="text-3xl sm:text-5xl font-black text-[#00E5FF] mb-2 group-hover:scale-110 transition-transform">
                    <CountUp target={Number(stat.value)} suffix={stat.suffix} />
                  </div>
                  <div className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-slate-500 group-hover:text-slate-300 transition-colors">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="md:col-span-4 flex flex-col gap-6 justify-between">
          {[
            { icon: Code, label: "Coder", desc: "DSA & competitive programming" },
            { icon: Cpu, label: "Builder", desc: "Hackathon projects & apps" },
            { icon: Zap, label: "Leader", desc: "Event coordination" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 80 }}
              whileHover={{ 
                x: -12, 
                backgroundColor: "rgba(0, 229, 255, 0.03)",
                borderColor: "rgba(0, 229, 255, 0.2)"
              }}
              className="flex-1 p-8 rounded-[2rem] bg-[#0A0A0C] border border-white/5 flex items-center gap-6 cursor-pointer group transition-all duration-300"
            >
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#121E24] text-[#00E5FF] flex items-center justify-center shadow-lg transition-transform duration-700">
                <item.icon size={26} />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-bold text-white group-hover:text-[#00E5FF] transition-colors">{item.label}</h4>
                <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
