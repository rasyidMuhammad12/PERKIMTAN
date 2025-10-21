import { useState, useEffect, useRef } from "react";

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
    category: "UI Design",
    year: "2024",
    image: "https://i.pinimg.com/736x/96/20/d4/9620d47e961e57f89c72b931257954cd.jpg",
    bgColor: "bg-pink-200",
  },
  {
    title: "Graphic Designer",
    category: "Graphic Design",
    year: "2024",
    image: "https://i.pinimg.com/736x/04/00/90/0400903513ad3e496aa78c1167782591.jpg",
    bgColor: "bg-gray-200",
  },
  {
    title: "Photography",
    category: "Photography",
    year: "2024",
    image: "https://i.pinimg.com/736x/e0/7c/1e/e07c1e8faf26704fd6b4953236ee81de.jpg",
    bgColor: "bg-green-200",
  },
    {
    title: "Studity",
    category: "Development",
    year: "2023",
    image: "https://i.pinimg.com/736x/3b/6d/d4/3b6dd4c4e673920e552980bd5c963615.jpg",
    bgColor: "bg-yellow-200",
  },
   {
    title: "Snikers Mobile App Design",
    category: "UI Design",
    year: "2024",
    image: "https://i.pinimg.com/736x/dc/f0/9a/dcf09abcfd1a96762c6ed644d08d5ba4.jpg",
    bgColor: "bg-pink-200",
  },
  {
    title: "Wedding Photography",
    category: "Photography",
    year: "2024",
    image: "https://i.pinimg.com/736x/b6/4b/c6/b64bc6abce6956c65d5436e52447710a.jpg",
    bgColor: "bg-green-200",
  },
  // ... tambahkan data lain jika perlu
];

export const ProjectsCard = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [visibleProjects, setVisibleProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const projectRefs = useRef([]);

  // Hitung semua kategori unik
  const categories = ["All", ...new Set(projects.map((p) => p.category))];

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

  // Filter project berdasarkan kategori
  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="w-screen px-8 md:px-16 lg:px-38 py-32 min-h-screen bg-black text-white">
      {/* Filter Button */}
      <div className="flex flex-wrap lg:gap-3 gap-1  mb-10 justify-end">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs lg:sm font-medium transition-all  
              ${
                selectedCategory === cat
                  ? "bg-gray-800 text-white "
                  : "bg-black text-white  hover:bg-gray-700"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-x-4 lg:gap-x-8">
        {filteredProjects.map((project, index) => (
          <div key={index} className="flex flex-col mb-10">
            <div
              ref={(el) => (projectRefs.current[index] = el)}
              className={`relative p-2 lg:p-4 lg:rounded-3xl rounded-2xl transition-all duration-700 transform w-full h-[200px] lg:h-[400px] flex items-center justify-center
                ${
                  visibleProjects.includes(index)
                    ? "opacity-100 scale-100"
                    : "opacity-0 translate-y-20 scale-95"
                }
                ${
                  hoveredIndex !== null && hoveredIndex !== index
                    ? "brightness-50 transition-all duration-300"
                    : "brightness-100"
                }
                ${project.bgColor} ${index % 2 === 1 ? "mt-10" : ""}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover shadow-[0px_13px_15px_-8px_rgba(0,_0,_0,_0.1)]lg:rounded-2xl rounded-xl transition-transform duration-300 transform hover:scale-103"
              />
            </div>
            <h3 className="mt-2 lg:mt-4 ml-1 text-md lg:text-xl font-semibold text-left text-white">
              {project.title}
            </h3>
            <div className="flex px-1 justify-between text-gray-300">
              <p className="text-xs lg:text-sm">{project.category}</p>
              <span className="text-xs lg:text-sm">{project.year}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
