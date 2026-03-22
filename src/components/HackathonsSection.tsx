import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Users, Calendar } from "lucide-react";

const events = [
  {
    title: "Enkryptia",
    type: "Hackathon",
    description: "Participated in Enkryptia Hackathon at Government Polytechnic Nagpur, a competitive event focused on building innovative and secure tech solutions using encryption, cybersecurity principles, and modern development tools.",
    icon: Trophy,
  },
  {
    title: "TechAlfa",
    type: "Hackathon",
    description: "TechAlfa Hackathon at Priyadarshni Nagpur – Participated in this competitive hackathon, developing innovative tech solutions and gaining hands-on experience in modern technologies and problem-solving.",
    icon: Calendar,
  },
  {
    title: "NEC Conference",
    type: "Conference",
    description: "NEC Conference at IIT Guwahati – Participated in the National Conference on Entrepreneurship, gaining insights into innovation, startups, and entrepreneurial strategies.",
    icon: Users,
  },
  {
    title: "Head of AI-Xplore",
    type: "Organiser",
    description: "Head of AI-Xplore Tech Fest at TGPCET – Led the organization of the tech fest, including Hackathon, Quiz, Paper Presentations, and other technical events, ensuring smooth execution and active participation.",
    icon: Trophy,
  },
];

const HackathonsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="hackathons" className="section-container" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        className="section-title"
      >
        Hackathons & Events
      </motion.h2>

      <div className="grid sm:grid-cols-2 gap-6">
        {events.map((event, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 * i }}
            className="glass-card-hover p-6 group"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                <event.icon size={22} />
              </div>
              <div>
                <span className="mono text-xs text-accent mb-1 block">{event.type}</span>
                <h3 className="text-lg font-semibold text-foreground mb-2">{event.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{event.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HackathonsSection;
