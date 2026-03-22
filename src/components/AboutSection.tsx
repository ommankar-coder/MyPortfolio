import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Code, Cpu, Zap } from "lucide-react";

const CountUp = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = target / (duration / 16);
    const interval = setInterval(() => {
      start += step;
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

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { value: 50, suffix: "+", label: "Problems Solved" },
    { value: 5, suffix: "+", label: "Projects Built" },
    { value: 3, suffix: "+", label: "Hackathons" },
  ];

  return (
    <section id="about" className="section-container" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="section-title"
      >
        About Me
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="md:col-span-2 glass-card p-6 sm:p-8"
        >
          <p className="text-secondary-foreground leading-relaxed text-base sm:text-lg">
            I am a passionate Computer Science student currently in my 2nd year of B.Tech CSE at{" "}
            <span className="text-primary font-medium">
              Tulsiramji Gaikwad-Patil College of Engineering, Nagpur
            </span>
            . I enjoy coding, solving DSA problems, and participating in hackathons. I actively take
            part in technical events and often work as an event coordinator. I also attended a
            conference at{" "}
            <span className="text-primary font-medium">IIT Guwahati</span>. I regularly
            solve DSA and coding challenges and love exploring new technologies.
          </p>

          {/* Animated stats */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border/50">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="text-center"
              >
                <p className="text-2xl sm:text-3xl font-bold gradient-text">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="flex flex-col gap-6">
          {[
            { icon: Code, label: "Coder", desc: "DSA & competitive programming" },
            { icon: Cpu, label: "Builder", desc: "Hackathon projects & apps" },
            { icon: Zap, label: "Leader", desc: "Event coordination" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 100 }}
              whileHover={{ x: -5, transition: { duration: 0.2 } }}
              className="glass-card-hover p-5 flex items-center gap-4 cursor-pointer"
            >
              <motion.div
                className="p-2.5 rounded-lg bg-primary/10 text-primary"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <item.icon size={20} />
              </motion.div>
              <div>
                <p className="font-semibold text-foreground">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
