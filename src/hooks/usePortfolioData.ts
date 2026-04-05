
import React, { createContext, useContext, useState, useEffect } from "react";

const defaultData = {
  hero: {
    name: "Om Mankar",
    title: "Computer Science Student & DSA Enthusiast",
    image: "/om.jpeg"
  },
  about: {
    bio: "I am a passionate Computer Science student currently in my 2nd year of B.Tech CSE at Tulsiramji Gaikwad-Patil College of Engineering, Nagpur. I enjoy coding, solving DSA problems, and participating in hackathons.",
    stats: [
      { label: "Problems Solved", value: "50", suffix: "+" },
      { label: "Projects Built", value: "5", suffix: "+" },
      { label: "Hackathons", value: "3", suffix: "+" }
    ]
  },
  education: [
    { institution: "Tulsiramji Gaikwad-Patil College of Engineering, Nagpur", degree: "B.Tech Computer Science and Engineering", duration: "2023 - 2027" }
  ],
  skills: ["C++", "Python", "JAVA", "HTML", "CSS", "JAVASCRIPT", "REACT JS", "TAILWIND CSS", "MYSQL"],
  projects: [
    { title: "Portfolio Website", desc: "A modern personal portfolio built with React and Framer Motion.", tech: "React, Tailwind, Framer Motion", link: "#" }
  ],
  hackathons: [
    { name: "IIT Guwahati Conference", role: "Attendee & Participant" }
  ],
  achievements: [
    { title: "Technical Event Coordinator", date: "2024" }
  ],
  photographs: []
};

const PortfolioContext = createContext({
  data: defaultData,
  updateData: (newData: any) => { }
});

export const PortfolioProvider = ({ children }: { children: React.ReactNode }) => {
  const [data, setData] = useState(defaultData);

  useEffect(() => {
    const savedData = localStorage.getItem("portfolio_data");
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setData({ ...defaultData, ...parsed });
      } catch (e) {
        console.error("Failed to parse portfolio data", e);
      }
    }

    const handleStorageChange = () => {
      const updatedData = localStorage.getItem("portfolio_data");
      if (updatedData) {
        setData(JSON.parse(updatedData));
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const updateData = (newData: any) => {
    setData(newData);
    localStorage.setItem("portfolio_data", JSON.stringify(newData));
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <PortfolioContext.Provider value= {{ data, updateData }
}>
  { children }
  </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
