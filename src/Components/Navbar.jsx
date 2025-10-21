import { useState, useEffect } from "react";
import { IoMenu, IoClose } from "react-icons/io5";
import { Link, useLocation } from "react-router-dom"; // Import useLocation
import  logo  from "../assets/logo.png"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation(); // Gunakan useLocation untuk cek path aktif

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // List menu dengan path sesuai request
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed lg:top-4 top-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ease-in-out
                  px-6 py-2 rounded-full border border-transparent flex items-center justify-between w-[90%] max-w-[1200px]
                  ${scrolled ? "bg-black/50 backdrop-blur-md border-gray-700 scale-90 border border-white/15 lg:top-4 top-8" : "bg-transparent scale-100"}
                  ${mounted ? "opacity-100 blur-0" : "opacity-0 blur-lg"}`}
    >
      {/* Logo */}
      <div className="text-white font-bold">
        <img src={logo} alt="" className="h-10 w-10" />
      </div>

      {/* Navigation Links - Desktop */}
      <ul className="hidden md:flex space-x-8 text-white text-sm">
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path; // Cek apakah link aktif
          return (
            <li key={index} className="relative group cursor-pointer overflow-hidden">
              <Link to={item.path} className="flex items-center space-x-2 text-white transition-all duration-300 ease-in-out group-hover:text-gray-300">
                {/* Dot Hijau Jika Aktif */}
                {isActive && <span className="text-orange-500 ">✦ </span>}
                <span className={`${isActive ? "text-white font-semibold " : "text-gray-500"}`}>{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Mobile Menu Button */}
      <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white text-2xl">
        {menuOpen ? <IoClose /> : <IoMenu />}
      </button>

      {/* Mobile Menu */}
      <div
        className={`absolute rounded-2xl top-16 right-0 w-full bg-black/90 backdrop-blur-md flex flex-col items-center space-y-6 py-6 transform transition-transform duration-500 ease-in-out
          ${menuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}`}
      >
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path; // Cek apakah link aktif
          return (
            <Link
              key={index}
              to={item.path}
              className="flex items-center space-x-2 text-lg text-white transition-all duration-300 ease-in-out hover:text-gray-300"
              onClick={() => setMenuOpen(false)} // Menutup menu saat klik
            >
              {/* Dot Hijau Jika Aktif */}
              {isActive && <span className="text-orange-500">✦ </span>}
              <span className={`${isActive ? "text-white " : "text-gray-300"}`}>{item.name}</span>
            </Link>
          );
        })}
      </div>

      {/* Avatar */}
      <div className="hidden md:block w-10 h-10 rounded-full overflow-hidden">
      </div>
    </nav>
  );
}
