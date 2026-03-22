import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Github, Linkedin, Send } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [hover, setHover] = useState(false);

  // Predefined messages
  const emailTo = "manakrom74@gmail.com";
  const emailSubject = encodeURIComponent("Hello Om");
  const emailBody = encodeURIComponent(
    "Hi Om,\n\nI would like to get in touch with you regarding..."
  );
  const whatsappText = encodeURIComponent(
    "Hi Om, I would like to connect with you regarding..."
  );

  // Open menu if hover or click
  const isOpen = hover || menuOpen;

  return (
    <section id="contact" className="section-container" ref={ref}>
      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        className="section-title text-center"
      >
        Get In Touch
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2 }}
        className="max-w-xl mx-auto text-center"
      >
        <p className="text-muted-foreground mb-8 text-lg">
          I'm always open to new opportunities, collaborations, and conversations. Feel free to reach out!
        </p>

        {/* Say Hello Button */}
        <div
          className="relative inline-block mb-10"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:scale-105 transition-all shadow-lg"
          >
            <Send size={18} />
            Say Hello
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-64 bg-gradient-to-tr from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 border border-purple-200 dark:border-gray-600 rounded-xl shadow-2xl overflow-hidden z-50"
              >
                {/* Gmail */}
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailTo}&su=${emailSubject}&body=${emailBody}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-3 text-gray-900 dark:text-gray-100 hover:bg-purple-200 dark:hover:bg-purple-700 transition-all font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  <Mail size={18} className="text-purple-600 dark:text-purple-400" /> Email
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/919579332770?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-3 text-gray-900 dark:text-gray-100 hover:bg-green-200 dark:hover:bg-green-700 transition-all font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  <Send size={18} className="text-green-600 dark:text-green-400" /> WhatsApp
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-5 mt-8">
          {[
            { icon: Mail, href: "mailto:manakrom74@gmail.com", label: "Email" },
            { icon: Github, href: "https://github.com/ommankar-coder", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/om-mankar-098a47347/", label: "LinkedIn" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full border border-border text-muted-foreground transition-all duration-300 hover:scale-110 hover:text-primary hover:border-primary hover:shadow-lg hover:shadow-primary/40"
            >
              <s.icon size={22} />
            </a>
          ))}
        </div>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
        className="mt-20 pt-8 border-t border-border text-center"
      >
        <p className="text-sm text-muted-foreground">
          Designed & Built by <span className="text-primary">Om Mankar</span> © {new Date().getFullYear()}
        </p>
      </motion.div>
    </section>
  );
};

export default ContactSection;