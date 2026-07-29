import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { supabase } from "@/lib/supabase";

interface PortfolioData {
  hero: { name: string; title: string; image: string };
  about: { bio: string; stats: { label: string; value: string; suffix: string }[] };
  education: { institution: string; degree: string; duration: string }[];
  skills: string[];
  projects: { title: string; desc: string; tech: string; link: string }[];
  hackathons: { name: string; role: string; description: string }[];
  achievements: { title: string; date: string; description: string; icon: string }[];
  photographs: { url: string; caption: string }[];
}

const defaultData: PortfolioData = {
  hero: { name: "Om Mankar", title: "B.Tech CSE Student & Full Stack Developer", image: "/om.jpeg" },
  about: {
    bio: "I am a passionate Computer Science student currently in my 2nd year of B.Tech CSE at Tulsiramji Gaikwad-Patil College of Engineering, Nagpur. I enjoy coding, solving DSA problems, and participating in hackathons. I actively take part in technical events and often work as an event coordinator. I also attended a conference at IIT Guwahati. I regularly solve DSA and coding challenges and love exploring new technologies.",
    stats: [
      { label: "Problems Solved", value: "50", suffix: "+" },
      { label: "Projects Built", value: "5", suffix: "+" },
      { label: "Hackathons", value: "3", suffix: "+" },
    ],
  },
  education: [
    { institution: "Tulsiramji Gaikwad-Patil College of Engineering, Nagpur", degree: "B.Tech in Computer Science & Engineering", duration: "2025 – 2028 (Expected)" },
    { institution: "Agnihotri School of Technology, Wardha", degree: "Diploma in Computer Engineering", duration: "Completed" },
  ],
  skills: ["C / C++", "Python", "Java", "JavaScript", "Data Structures & Algorithms", "Problem Solving", "HTML / CSS", "React", "Git & GitHub", "SQL / Databases"],
  projects: [
    { title: "Portfolio Website", desc: "A modern, animated portfolio built with React, Tailwind CSS, and Framer Motion.", tech: "React, Tailwind CSS, Framer Motion", link: "#" },
    { title: "SEVA SATU", desc: "Seva Satu (Healthcare) is a platform that connects patients with doctors, online consultations, and medical resources.", tech: "Tailwind CSS, React, MongoDB, Node.js", link: "#" },
    { title: "AI-Powered Secure File Encryption Decryption System", desc: "An advanced system that uses AI-driven algorithms to securely encrypt and decrypt files.", tech: "Python, Flask, HTML/CSS", link: "#" },
    { title: "IoT-Based Smart Notice Board", desc: "An IoT-enabled smart notice board that displays real-time updates.", tech: "C++, Raspberry Pi, LED/LCD Display", link: "#" },
  ],
  hackathons: [
    { name: "Enkryptia", role: "Hackathon", description: "Participated in Enkryptia Hackathon at Government Polytechnic Nagpur, a competitive event focused on building innovative and secure tech solutions using encryption, cybersecurity principles, and modern development tools." },
    { name: "TechAlfa", role: "Hackathon", description: "TechAlfa Hackathon at Priyadarshni Nagpur – Participated in this competitive hackathon, developing innovative tech solutions and gaining hands-on experience in modern technologies and problem-solving." },
    { name: "NEC Conference", role: "Conference", description: "NEC Conference at IIT Guwahati – Participated in the National Conference on Entrepreneurship, gaining insights into innovation, startups, and entrepreneurial strategies." },
    { name: "Head of AI-Xplore", role: "Organiser", description: "Head of AI-Xplore Tech Fest at TGPCET – Led the organization of the tech fest, including Hackathon, Quiz, Paper Presentations, and other technical events, ensuring smooth execution and active participation." },
  ],
  achievements: [
    { title: "ISTE Vice President – Agnihotri School of Technology, Wardha", date: "2023", description: "Served as Vice President of the ISTE student chapter, leading initiatives, organizing workshops, and promoting technical activities among students.", icon: "users" },
    { title: "Front-End Internship – WideshofTech, Nagpur", date: "2023", description: "Completed a front-end development internship at WideshofTech, Nagpur, working on React projects, enhancing UI/UX skills, and contributing to real-world applications.", icon: "code" },
    { title: "NCE Conference – IIT Guwahati", date: "2023", description: "Participated in the National Conference on Entrepreneurship organized by E-Cell, IIT Guwahati, gaining insights into innovation, startups, and networking with industry leaders.", icon: "ribbon" },
    { title: "Hackathon Participations", date: "2023 - 2024", description: "Actively took part in multiple hackathons, building innovative solutions, collaborating with diverse teams, and enhancing technical and problem-solving skills.", icon: "medal" },
    { title: "Campus Ambassador – EDC IIT Delhi", date: "2023", description: "Recognized with a certificate for representing the Entrepreneurship Development Cell (EDC) of IIT Delhi, promoting initiatives, and engaging peers in innovation and entrepreneurship activities.", icon: "star" },
  ],
  photographs: [
    { url: "/media/image copy 2.png", caption: "Udgam Event – IIT Guwahati" },
    { url: "/media/image copy 10.png", caption: "TechAlfa-Hackathon" },
    { url: "/media/image copy 7.png", caption: "Project Expo Advantage Vidarbha" },
    { url: "/media/image copy 9.png", caption: "Enkryptia Hackathon" },
    { url: "/media/image copy 8.png", caption: "Sava Satu Team" },
    { url: "/media/image copy 6.png", caption: "Met Minister Dr. Pankaj Bhoyar" },
  ],
};

interface PortfolioContextType {
  data: PortfolioData;
  updateData: (newData: PortfolioData) => void;
}

const PortfolioContext = createContext<PortfolioContextType>({
  data: defaultData,
  updateData: () => {},
});

async function fetchPortfolioFromSupabase(): Promise<Partial<PortfolioData>> {
  if (!supabase) return {};

  const [hero, about, stats, education, skills, projects, hackathons, achievements, photographs] = await Promise.all([
    supabase.from("hero").select("*").eq("id", 1).single(),
    supabase.from("about").select("*").eq("id", 1).single(),
    supabase.from("about_stats").select("*").order("sort_order"),
    supabase.from("education").select("*").order("sort_order"),
    supabase.from("skills").select("*").order("sort_order"),
    supabase.from("projects").select("*").order("sort_order"),
    supabase.from("hackathons").select("*").order("sort_order"),
    supabase.from("achievements").select("*").order("sort_order"),
    supabase.from("photographs").select("*").order("sort_order"),
  ]);

  if (hero.error || about.error || stats.error) return {};

  return {
    hero: hero.data || undefined,
    about: { ...(about.data || {}), stats: stats.data || [] },
    education: education.data || [],
    skills: (skills.data || []).map((s: any) => s.name),
    projects: projects.data || [],
    hackathons: hackathons.data || [],
    achievements: achievements.data || [],
    photographs: photographs.data || [],
  };
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(defaultData);

  useEffect(() => {
    fetchPortfolioFromSupabase()
      .then((remote) => {
        const merged: PortfolioData = {
          ...defaultData,
          ...remote,
          hero: remote.hero || defaultData.hero,
          about: {
            bio: remote.about?.bio || defaultData.about.bio,
            stats: remote.about?.stats?.length ? remote.about.stats : defaultData.about.stats,
          },
          education: remote.education?.length ? remote.education : defaultData.education,
          skills: remote.skills?.length ? remote.skills : defaultData.skills,
          projects: remote.projects?.length ? remote.projects : defaultData.projects,
          hackathons: remote.hackathons?.length ? remote.hackathons : defaultData.hackathons,
          achievements: remote.achievements?.length ? remote.achievements : defaultData.achievements,
          photographs: remote.photographs?.length ? remote.photographs : defaultData.photographs,
        };
        setData(merged);
      })
      .catch((err) => {
        console.error("Failed to fetch from Supabase, using defaults", err);
      });
  }, []);

  const updateData = useCallback(async (newData: PortfolioData) => {
    setData(newData);
    if (!supabase) return;
    try {
      await supabase.from("hero").upsert({ id: 1, name: newData.hero.name, title: newData.hero.title, image: newData.hero.image });
      await supabase.from("about").upsert({ id: 1, bio: newData.about.bio });

      await supabase.from("about_stats").delete().neq("about_id", 0);
      for (let i = 0; i < newData.about.stats.length; i++) {
        const s = newData.about.stats[i];
        await supabase.from("about_stats").insert({ about_id: 1, label: s.label, value: s.value, suffix: s.suffix, sort_order: i });
      }

      await supabase.from("education").delete().neq("id", 0);
      for (let i = 0; i < newData.education.length; i++) {
        await supabase.from("education").insert({ institution: newData.education[i].institution, degree: newData.education[i].degree, duration: newData.education[i].duration, sort_order: i });
      }

      await supabase.from("skills").delete().neq("id", 0);
      for (let i = 0; i < newData.skills.length; i++) {
        await supabase.from("skills").insert({ name: newData.skills[i], sort_order: i });
      }

      await supabase.from("projects").delete().neq("id", 0);
      for (let i = 0; i < newData.projects.length; i++) {
        const p = newData.projects[i];
        await supabase.from("projects").insert({ title: p.title, description: p.desc, tech: p.tech, link: p.link, sort_order: i });
      }

      await supabase.from("hackathons").delete().neq("id", 0);
      for (let i = 0; i < newData.hackathons.length; i++) {
        await supabase.from("hackathons").insert({ name: newData.hackathons[i].name, role: newData.hackathons[i].role, description: newData.hackathons[i].description, sort_order: i });
      }

      await supabase.from("achievements").delete().neq("id", 0);
      for (let i = 0; i < newData.achievements.length; i++) {
        const a = newData.achievements[i];
        await supabase.from("achievements").insert({ title: a.title, date: a.date, description: a.description, icon: a.icon, sort_order: i });
      }

      await supabase.from("photographs").delete().neq("id", 0);
      for (let i = 0; i < newData.photographs.length; i++) {
        await supabase.from("photographs").insert({ url: newData.photographs[i].url, caption: newData.photographs[i].caption, sort_order: i });
      }
    } catch (err) {
      console.error("Failed to save to Supabase", err);
    }
  }, []);

  return (
    <PortfolioContext.Provider value={{ data, updateData }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export const usePortfolio = () => useContext(PortfolioContext);
