import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplitText from "../../Animations/SplitText";

const experiences = [
  {
    role: "Frontend Developer",
    date: "2024 - present",
  },
  {
    role: "UI Ux designer",
    date: "2024 — Present",
  },
  {
    role: "UI/UX Designer",
    date: "Sep 2023 — Feb 2024",
  },
  {
    role: "Frontend Developer",
    date: "Sep 2023 — Feb 2024",
  },
  {
    role: "Creator Team",
    date: "2022 - 2024",
  },
  {
    role: "Freelance Graphic Designer",
    date: "2021 — present",
  },
  {
    role: "Freelance Photograpy & VideoGraphy",
    date: "2022 — present",
  },
  {
    role: "Graphic Designer",
    date: "2020 - present",
  },
  {
    role: "Social Media Management",
    date: "2021 & 2025",
  },
];

export const Awards = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleExperiences = showAll ? experiences : experiences.slice(0, 4);

  return (
    <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: true, amount: 0.3 }}
    className="w-screen px-8 md:px-16 lg:px-32  min-h-screen text-white font-space"
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
      {/* Kolom Kiri (Header & Deskripsi) */}
      <div className="flex flex-col md:items-start text-left max-w-lg">
        <p className="font-semibold text-md text-orange-500 flex gap-2">✦ AWARDS</p>
        <SplitText
          text="Awards & Recognition"
          className="text-4xl md:text-5xl lg:text-4xl font-semibold mt-2 text-left"
          delay={30}
          animationFrom={{ opacity: 0, transform: "translate3d(0,50px,0)" }}
          animationTo={{ opacity: 1, transform: "translate3d(0,0,0)" }}
          easing="easeOutCubic"
          threshold={0.2}
          rootMargin="-50px"
        />
        <p className="text-gray-400 mt-4 text-sm">
          I have worked with some of the most innovative industry leaders to help build their top-notch products.
        </p>
      </div>
  
      {/* Kolom Kanan (Daftar Penghargaan) */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
          hidden: { opacity: 0 },
        }}
        className="space-y-6"
      >
        <AnimatePresence>
          {visibleExperiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex justify-between border-b border-gray-700 pb-4"
            >
              <p className="text-white font-medium text-lg">{exp.role}</p>
              <p className="text-gray-500 text-sm">{exp.date}</p>
            </motion.div>
          ))}
        </AnimatePresence>
  
        {/* Tombol Show More */}
        <div className="mt-4">
          <button onClick={() => setShowAll(!showAll)} className="text-gray-400 hover:text-white transition-all duration-300">
            {showAll ? "Show Less" : "Show More"}
          </button>
        </div>
      </motion.div>
    </div>
  </motion.div>
  
  );
};
