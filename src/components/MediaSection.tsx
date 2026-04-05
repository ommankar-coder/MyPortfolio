import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { usePortfolio } from "@/hooks/usePortfolioData.tsx";

const MediaGallery = () => {
  const { data } = usePortfolio();
  const scrollRef = useRef(null);

  const mediaItems = data.photographs.length > 0 ? data.photographs.map(p => ({
    title: p.caption || "Photograph",
    description: "",
    image: p.url
  })) : [
    { title: "Udgam Event – IIT Guwahati", description: "Join Udgam at IIT Guwahati – a hub for innovation, creativity, and collaboration.", image: "/media/image copy 2.png" },
    { title: "TechAlfa-Hackathon", description: "Participated in the TechAlfa Hackathon to enhance technical skills.", image: "/media/image copy 10.png" },
    { title: "Project Expo Advantage Vidarbha", description: "Explored innovative projects, engaged in interactive tech sessions, and networked with fellow students and tech enthusiasts.", image: "/media/image copy 7.png" },
    { title: "Enkryptia Hackathon", description: "Competed in coding challenges and collaborative projects to develop innovative tech solutions under time constraints.", image: "/media/image copy 9.png" },
    { title: "Sava Satu Team", description: "Advantage Vidarbha – Presented innovative projects, collaborated with peers, and showcased teamwork at the college tech fest.", image: "/media/image copy 8.png" },
    { title: "Met Minister Dr. Pankaj Bhoyar", description: "Advantage Vidarbha – Had the opportunity to meet and interact with Dr. Pankaj Bhoyar, gaining insights and inspiration during the Advantage Vidarbha event.", image: "/media/image copy 6.png" },
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const card = container.querySelector(".carousel-card");
      if (!card) return;

      const cardWidth = card.offsetWidth + 24; // width + gap
      const scrollAmount = direction === "left" ? -cardWidth : cardWidth;

      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="media" className="section-container relative px-4 md:px-8 lg:px-16">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="section-title text-2xl md:text-3xl font-bold mb-6 text-left"
      >
        Photographs
      </motion.h2>

      <div className="relative">
        {/* Scrollable Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth py-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {mediaItems.map((m, i) => (
            <motion.div
              key={i}
              className="carousel-card flex-shrink-0 w-[90%] sm:w-[45%] md:w-[30%] lg:w-[23%] glass-card-hover overflow-hidden rounded-xl shadow-lg p-4 cursor-pointer group"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <img
                src={m.image}
                alt={m.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-lg font-bold text-foreground mb-2">{m.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{m.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Left Arrow */}
        <motion.button
          onClick={() => scroll("left")}
          whileHover={{ x: -5, scale: 1.1, boxShadow: "0px 4px 15px rgba(0,0,0,0.25)" }}
          className="absolute top-1/2 -translate-y-1/2 p-2 sm:p-3 bg-white text-blue-500 rounded-full shadow hover:bg-blue-100 z-10 left-1 sm:-left-4 md:-left-6 lg:-left-8 transition-colors"
        >
          <ChevronLeft size={24} />
        </motion.button>

        {/* Right Arrow */}
        <motion.button
          onClick={() => scroll("right")}
          whileHover={{ x: 5, scale: 1.1, boxShadow: "0px 4px 15px rgba(0,0,0,0.25)" }}
          className="absolute top-1/2 -translate-y-1/2 p-2 sm:p-3 bg-white text-blue-500 rounded-full shadow hover:bg-blue-100 z-10 right-1 sm:-right-4 md:-right-6 lg:-right-8 transition-colors"
        >
          <ChevronRight size={24} />
        </motion.button>
      </div>

      {/* <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style> */}
    </section>
  );
};

export default MediaGallery;