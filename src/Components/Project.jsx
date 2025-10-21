import { useState, useEffect, useRef } from "react";
import SplitText from "../Animations/SplitText";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "Frontend Developer",
    category: "Development",
    year: "2024",
    image: "https://i.pinimg.com/736x/a3/c2/54/a3c254ede9c0d44f4c15299c27f87d4e.jpg",
    bgColor: "bg-yellow-200",
  },
  {
    title: "Ui Design",
    category: "Development & Design",
    year: "2024",
    image: "https://i.pinimg.com/736x/96/20/d4/9620d47e961e57f89c72b931257954cd.jpg",
    bgColor: "bg-pink-200",
  },
  {
    title: "Graphic Designer",
    category: "Web Design",
    year: "2024",
    image: "https://i.pinimg.com/736x/04/00/90/0400903513ad3e496aa78c1167782591.jpg",
    bgColor: "bg-gray-200",
  },
  {
    title: "Photography",
    category: "Branding",
    year: "2024",
    image: "https://i.pinimg.com/736x/e0/7c/1e/e07c1e8faf26704fd6b4953236ee81de.jpg",
    bgColor: "bg-green-200",
  },
];

export const Project = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [visibleProjects, setVisibleProjects] = useState([]);
  const projectRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      projectRefs.current.forEach((ref, index) => {
        if (ref && ref.getBoundingClientRect().top < window.innerHeight * 0.9) {
          setVisibleProjects((prev) => [...new Set([...prev, index])]);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-screen px-8 md:px-16 lg:px-36 py-32 min-h-screen">
      <p className="text-left font-semibold text-lg text-orange-400 mt-10">✦ My Work</p>
      <SplitText
        text="Selected Projects"
        className="text-3xl md:text-4xl lg:text-4xl font-space font-medium text-left max-w-md leading-tight"
        delay={30}
        animationFrom={{ opacity: 0, transform: "translate3d(0,50px,0)" }}
        animationTo={{ opacity: 1, transform: "translate3d(0,0,0)" }}
        easing="easeOutCubic"
        threshold={0.2}
        rootMargin="-50px"
      />
      <p className="text-[#545c63] mb-10">Here's a curated selection showcasing my expertise and the achieved results.</p>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 lg:gap-x-10 gap-x-4">
        {projects.map((project, index) => (
          <div key={index} className="flex flex-col ">
            <div
              ref={(el) => (projectRefs.current[index] = el)}
              className={`relative p-2 lg:p-4 lg:rounded-3xl rounded-2xl  transition-all duration-700 transform w-full lg:h-[400px] h-[200px] flex items-center justify-center ${
                visibleProjects.includes(index) ? "opacity-100 scale-100" : "opacity-0 translate-y-20 scale-95"
              } ${hoveredIndex !== null && hoveredIndex !== index ? "brightness-50 transition-all duration-300" : "brightness-100"} ${project.bgColor} ${index % 2 === 1 ? "mt-10" : ""}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover shadow-[0px_13px_15px_-8px_rgba(0,_0,_0,_0.1)] lg:rounded-2xl rounded-xl transition-transform duration-300 transform hover:scale-103"
              />
            </div>
            <h3 className="lg:mt-4 mt-2 lg:text-xl text-md font-space font-semibold text-left">{project.title}</h3>
            <div className="flex justify-between">
              <p className="text-[#545c63] text-left lg:text-sm text-xs">{project.category}</p>
              <span className="text-[#545c63] lg:text-sm text-xs text-left">{project.year}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="place-items-center">
        <Link to="/projects">
        <button className="bg-white rounded-full py-2 px-4 mt-8 text-sm font-semibold text-black">More Project</button>
        </Link>
      </div>
    </div>
  );
};
