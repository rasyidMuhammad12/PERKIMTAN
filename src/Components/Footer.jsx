import SplitText from "../Animations/SplitText";

const handleAnimationComplete = () => {
  console.log("All letters have animated!");
};

export const Footer = () => {
  return (
    <div className="w-full px-6 sm:px-12 md:px-16 lg:px-36 py-12 mt-14">
      {/* Container Utama */}
      <div className="bg-[#121414] py-12  px-6 sm:px-12 md:px-16 rounded-3xl text-center">
        <p className="text-sm text-gray-400 mb-4">Available to work</p>
        <SplitText
          text="Let's create your next big idea."
          className="text-xl sm:text-2xl md:text-4xl font-space font-medium max-w-lg "
          delay={30}
          animationFrom={{ opacity: 0, transform: "translate3d(0,50px,0)" }}
          animationTo={{ opacity: 1, transform: "translate3d(0,0,0)" }}
          easing="easeOutCubic"
          threshold={0.2}
          rootMargin="-50px"
          onLetterAnimationComplete={handleAnimationComplete}
        />
        <div>
        <button className="bg-white text-black py-2 px-6  font-semibold text-sm mt-8 rounded-full transition duration-300 hover:bg-gray-300">
          Contact Me
        </button>
        </div>
     
      </div>

      {/* Copyright & Sosial Media */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-8 text-center md:text-left">
        <p className="text-sm text-gray-400 mb-4 md:mb-0">
          Copyright 2025, Rasyid Muhammad. All rights reserved.
        </p>
        <div className="text-gray-400 flex flex-wrap justify-center md:justify-end gap-4">
          <a href="#" className="hover:text-orange-400 transition text-sm">
            LINKEDIN ↗
          </a>
          <a href="#" className="hover:text-orange-400 transition text-sm">
            FIVER ↗
          </a>
          <a href="https://www.instagram.com/rsyd.mhmmd/?hl=id" target="_blank" className="hover:text-orange-400 transition text-sm">
            INSTAGRAM ↗
          </a>
          <a href="#" className="hover:text-orange-400 transition text-sm">
            GMAIL ↗
          </a>
        </div>
      </div>
    </div>
  );
};
