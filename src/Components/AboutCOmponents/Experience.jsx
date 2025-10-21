import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplitText from "../../Animations/SplitText";

const experiences = [
  {
    role: "Frontend Developer",
    company: "Bogo House",
    date: "2024 - present",
    logo: "https://i.pinimg.com/736x/92/d2/6b/92d26bc0751bd441a3aaea3cfc7fb95f.jpg",
  },
  {
    role: "UI Ux designer",
    company: "Bogo House",
    date: "2024 — Present",
    logo: "https://i.pinimg.com/736x/92/d2/6b/92d26bc0751bd441a3aaea3cfc7fb95f.jpg",
  },
  {
    role: "UI/UX Designer",
    company: "Studity",
    date: "Sep 2023 — Feb 2024",
    logo: "https://i.pinimg.com/736x/1c/1c/ea/1c1cea4da6da61367dc44a344e9a9053.jpg",
  },
  {
    role: "Frontend Developer",
    company: "Studity",
    date: "Sep 2023 — Feb 2024",
    logo: "https://i.pinimg.com/736x/1c/1c/ea/1c1cea4da6da61367dc44a344e9a9053.jpg",
  },
  {
    role: "Creator Team",
    company: "Visitng Sumbar",
    date: "2022 - 2024",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHOT-l4aUaG-BpamnxiDMlq_huCVLprQ1fZQ&s",
  },
  {
    role: "Freelance Graphic Designer",
    company: "Myself",
    date: "2021 — present",
    logo: "https://i.pinimg.com/736x/14/1f/e6/141fe63e6a17fd67e4e966b43ef542de.jpg",
  },
  {
    role: "Freelance Photograpy & VideoGraphy",
    company: "Myself",
    date: "2022 — present",
    logo: "https://i.pinimg.com/736x/14/1f/e6/141fe63e6a17fd67e4e966b43ef542de.jpg",
  },
  {
    role: "Graphic Designer",
    company: "Sania Studio",
    date: "2020 - present",
    logo: "https://via.placeholder.com/40",
  },
  {
    role: "Social Media Management",
    company: "@brilliant.gather | @hmti.itp",
    date: "2021 & 2025",
    logo: "https://via.placeholder.com/40",
  },
];

export const Experience = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleExperiences = showAll ? experiences : experiences.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="w-screen px-8 md:px-16 lg:px-32 py-32 min-h-screen bg-black text-white font-space"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        {/* Kolom Kiri (Header & Deskripsi) */}
        <div className="flex flex-col md:items-start text-left max-w-lg">
          <p className="font-semibold text-md text-orange-500 flex items-center gap-2">
            ✦ WORK HISTORY
          </p>
          <SplitText
            text="Experience"
            className="text-4xl md:text-5xl lg:text-4xl font-semibold mt-2"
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

        {/* Kolom Kanan (Daftar Pengalaman) */}
        <div className="space-y-6">
          <AnimatePresence>
            {visibleExperiences.map((exp, index) => (
              <motion.div
                key={exp.role + exp.company + index}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex items-center space-x-4 border-b border-gray-700 pb-4"
              >
                <img src={exp.logo} alt={exp.company} className="w-12 h-12 rounded-full bg-gray-700" />
                <div>
                  <p className="text-white font-medium text-lg">{exp.role}</p>
                  <p className="text-gray-400 text-sm">{exp.company}</p>
                  <p className="text-gray-500 text-xs">{exp.date}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Tombol Show More */}
          <div className="mt-4">
            <button
              onClick={() => setShowAll(!showAll)}
              className="text-gray-400 hover:text-white transition-all duration-300"
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
