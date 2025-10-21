import { useEffect, useState, useRef } from "react";
import SplitText from "../Animations/SplitText";
import { motion, useInView } from "framer-motion";
import { 
  SiAdobephotoshop, SiAdobepremierepro, SiAdobelightroom, 
  SiAdobeaftereffects, SiAdobeillustrator, SiTypescript, 
  SiRedux, SiNextdotjs 
} from "react-icons/si";
import { 
  FaFigma, FaGitAlt, FaHtml5, FaCss3, 
  FaJs, FaReact, FaAngular, FaNodeJs 
} from "react-icons/fa";
import { CiVideoOff } from "react-icons/ci";

const skillLevels = [
  { name: "Adobe Photoshop", level: 80, color: "bg-blue-500", icon: <SiAdobephotoshop className="text-blue-400" /> },
  { name: "Adobe Premiere Pro", level: 75, color: "bg-pink-700", icon: <SiAdobepremierepro className="text-pink-500" /> },
  { name: "Adobe Illustrator", level: 70, color: "bg-yellow-500", icon: <SiAdobeillustrator className="text-yellow-400" /> },
  { name: "Adobe After Effects", level: 60, color: "bg-purple-500", icon: <SiAdobeaftereffects className="text-purple-400" /> },
  { name: "Adobe Lightroom", level: 80, color: "bg-cyan-500", icon: <SiAdobelightroom className="text-cyan-400" /> },
  { name: "Figma", level: 80, color: "bg-red-500", icon: <FaFigma className="text-pink-400" /> },
  { name: "CapCut", level: 75, color: "bg-white", icon: <CiVideoOff  className="text-white" /> },
];

const scrollingSkills = [
  { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
  { name: "HTML", icon: <FaHtml5 className="text-orange-400" /> },
  { name: "CSS", icon: <FaCss3 className="text-blue-400" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-300" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
  { name: "React.js", icon: <FaReact className="text-blue-400" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-gray-500" /> },
  { name: "Angular", icon: <FaAngular className="text-red-500" /> },
  { name: "Redux", icon: <SiRedux className="text-purple-500" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
];

export const Speciality = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div className="w-screen px-8 md:px-16 lg:px-36 mb-16 text-white">
          <style>{`
        @keyframes shinyEffect {
          0% { background-position: -1000px; }
          100% { background-position: 1000px; }
        }
        .shiny-box {
          position: relative;
          overflow: hidden;
          background: linear-gradient(110deg, #121212 40%, rgba(255,255,255,0.1) 50%, #121212 60%);
          background-size: 1000px 100%;
          animation: shinyEffect 7s linear infinite;
        }
      `}</style>
      <p className="text-left font-semibold text-lg text-orange-400 mt-10">✦ My Speciality</p>
      <SplitText
        text="Areas of Expertise"
        className="text-3xl md:text-4xl lg:text-4xl font-space font-medium text-left max-w-md leading-tight"
        delay={30}
        animationFrom={{ opacity: 0, transform: "translate3d(0,50px,0)" }}
        animationTo={{ opacity: 1, transform: "translate3d(0,0,0)" }}
        easing="easeOutCubic"
        threshold={0.2}
        rootMargin="-50px"
      />
      <p className="text-gray-500 mb-10">Here's a curated selection showcasing my expertise and the achieved results.</p>

      {/* Skill Levels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 " ref={ref}>
        <h1 className="font-space text-2xl font-semibold">Tools »</h1>
        {skillLevels.map((skill, index) => (
          <motion.div
            key={index}
            className="flex flex-col"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="shiny-box p-4 rounded-2xl">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  {skill.icon}
                  <p className="text-sm font-medium">{skill.name}</p>
                </div>
                <p className="text-sm text-gray-400">{skill.level}%</p>
              </div>
              <div className="w-full h-2 bg-gray-800 rounded-full mt-1">
                <motion.div 
                  className={`h-full ${skill.color} rounded-full transition-all duration-700`} 
                  initial={{ width: "0%" }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: "0%" }}
                ></motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Scrolling Skills */}
      <div className="relative w-full overflow-hidden mt-10">
        <h1 className="font-space text-center text-orange-400 text-2xl font-semibold py-8">✦ Program ✦</h1>
        <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>
        <div className="flex w-max animate-scroll">
          {[...scrollingSkills, ...scrollingSkills].map((skill, index) => (
            <button
              key={index}
              className="flex items-center gap-2 bg-[#141414] text-white px-4 text-sm py-2 rounded-full border border-[#232323] mx-1"
            >
              {skill.icon}
              {skill.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
