import React from "react";
import SplitText from "../../Animations/SplitText";



export const HeroesProjects = () => {
  return (
    <section className="w-screen px-8 md:px-16 lg:px-38 pt-36 bg-black text-white font-space  ">
      <p className="text-left font-semibold text-2xl text-orange-400 mt-10">✦ My Projects</p>
      <SplitText
        text="Creating next level digital products"
        className="text-3xl md:text-4xl lg:text-5xl font-space font-medium text-left max-w-md leading-tight"
        delay={30}
        animationFrom={{ opacity: 0, transform: "translate3d(0,50px,0)" }}
        animationTo={{ opacity: 1, transform: "translate3d(0,0,0)" }}
        easing="easeOutCubic"
        threshold={0.2}
        rootMargin="-50px"
      />
      <p className="text-[#545c63] mb-10">
        Here's a curated selection showcasing my expertise and the achieved results.
      </p>
      <div className="flex items-center">
  <div className="h-10 w-10 rounded-full bg-orange-500 border-4 border-white overflow-hidden ">
    <img src="https://i.pinimg.com/736x/99/73/63/997363c033991ca3fe13c8f554e88289.jpg" alt="Avatar 1" className="object-cover w-full h-full" />
  </div>
  <div className="h-10 w-10 rounded-full bg-orange-500 border-4 border-white overflow-hidden -ml-3 ">
    <img src="https://i.pinimg.com/736x/3f/34/23/3f342352700493b1e4e0bce24d66ed26.jpg" alt="Avatar 2" className="object-cover w-full h-full" />
  </div>
  <div className="h-10 w-10 rounded-full bg-orange-500 border-4 border-white overflow-hidden -ml-3 ">
    <img src="https://i.pinimg.com/736x/c5/a5/ea/c5a5ea97449de44afaf46de7e63ee6f7.jpg" alt="Avatar 2" className="object-cover w-full h-full" />
  </div>
  <div className="h-10 w-10 rounded-full bg-orange-500 border-4 border-white overflow-hidden -ml-3 ">
    <img src="https://i.pinimg.com/736x/48/c3/d9/48c3d934dc4f7e2d494a807e4aa5d5cc.jpg" alt="Avatar 2" className="object-cover w-full h-full" />
  </div>
  <div className="h-10 w-10 rounded-full bg-orange-500 border-4 border-white overflow-hidden -ml-3 ">
    <img src="https://i.pinimg.com/736x/2c/e9/70/2ce97099df066e3be998a057be369b27.jpg" alt="Avatar 2" className="object-cover w-full h-full" />
  </div>
  <h1 className="ml-2 text-xl">+100 company</h1>
</div>

    </section>
  );
};
