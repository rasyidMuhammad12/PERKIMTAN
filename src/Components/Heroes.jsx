import { useEffect, useState } from "react";
import SplitText from "../Animations/SplitText";
import Squares from "../Animations/Squares";
import ScrollVelocity from "../Animations/ScrollVelocity";
import { Link } from "react-router-dom";


const handleAnimationComplete = () => {
  console.log("All letters have animated!");
};

export const Heroes = () => {
  const [showSpotlight, setShowSpotlight] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setShowSpotlight(true);
    }, 500);
  }, []);

  return (
    <div className="relative flex flex-col   items-center h-screen w-screen px-6 md:px-16 lg:px-24 overflow-hidden">
  {/* Background Squares */}
  <div className="absolute inset-0 -z-10">
    <Squares speed={0.2} squareSize={60} direction="down" borderColor="#181818" hoverFillColor="#222" />
  </div>

  {/* Spotlight Effect */}
  <div
    className={`absolute -top-10 rounded-full -left-50 w-200 h-25 rotate-30 transition-opacity duration-1000 ${showSpotlight ? "opacity-100" : "opacity-0"}`}
    style={{
      background: "radial-gradient(1000px 400px at top left, rgba(255, 255, 255, 0.52), transparent 80%)",
      filter: "blur(30px)",
      transition: "transform 1.5s ease-out, opacity 1.5s ease-out",
      transform: showSpotlight ? "rotate(10deg) translateX(0)" : "rotate(-10deg) translateX(-100%)",
      pointerEvents: "none",
    }}
  ></div>

  {/* Content */}
  <div className="relative z-10 w-full text-center pt-44   flex flex-col items-center justify-center">
    <p className="py-4 text-lg md:text-xl   font-space text-gray-300">It's me Rasyid Muhammad</p>
    <SplitText
      text="Crafting purpose-driven experiences that inspire & engage!"
      className="text-4xl md:text-4xl lg:text-6xl font-space font-semibold text-center max-w-6xl leading-tight"
      delay={30}
      animationFrom={{ opacity: 0, transform: "translate3d(0,50px,0)" }}
      animationTo={{ opacity: 1, transform: "translate3d(0,0,0)" }}
      easing="easeOutCubic"
      threshold={0.2}
      rootMargin="-50px"
      onLetterAnimationComplete={handleAnimationComplete}
    />
  </div>

  {/* Bottom Section */}
  <div className="relative font-space z-10 flex flex-col items-center mt-6">
    <div className="flex gap-4 text-[#788087]">
      <a href="https://www.linkedin.com/public-profile/settings?trk=d_flagship3_profile_self_view_public_profile" target="_blank" className="hover:text-orange-400 transition-colors text-sm">LINKEDIN ↗</a>
      <a href="https://www.fiverr.com/rasyidmuhamm380/buying?source=avatar_menu_profile" target="_blank" className="hover:text-orange-400 transition-colors text-sm">FIVER ↗</a>
      <a href="https://www.instagram.com/rsyd.mhmmd/?hl=id" target="_blank" className="hover:text-orange-400 transition-colors text-sm">INSTAGRAM ↗</a>
      <a href="#" className="hover:text-orange-400 transition-colors text-sm">GMAIL ↗</a>
    </div>
    <Link to="/about">
    <button className="bg-orange-400 font-semibold text-white px-4 py-2 rounded-lg mt-4 hover:bg-orange-500 hover:text-white transition-colors text-sm md:text-base">
      Know me better
    </button>
    </Link>
  </div>

  {/* Scroll Text di Bawah */}
  <div className="relative w-full overflow-hidden mt-36">
    <div className="absolute inset-0 pointer-events-none z-10 flex">
      <div className="w-1/2 h-full bg-gradient-to-r from-black via-black/2 to-transparent"></div>
      <div className="flex-1"></div>
      <div className="w-1/2 h-full bg-gradient-to-l from-black via-black/2 to-transparent"></div>
    </div>
    <div className="border-y border-[#1b1d1f] py-4">
      <ScrollVelocity
        texts={["Graphic Designer ⁘ Ui Design ⁘ Developer ⁘ Photography ⁘", 
          "Graphic Designer ⁘ Ui Design ⁘ Developer ⁘ Photography ⁘"]}
        velocity={30}
        className="custom-scroll-text tracking-wide font-space text-2xl md:text-5xl font-semibold text-[#1b1d1f] z-0 flex space-x-10 border-white"
      />
    </div>
  </div>
</div>

  );
};
