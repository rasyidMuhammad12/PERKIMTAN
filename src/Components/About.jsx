import ScrollReveal from "../Animations/ScrollReveal";

export const About = () => {
  return (
    <div className="w-full flex flex-col items-center font-space   px-6">
      <p className="text-center font-semibold text-lg text-orange-400 mt-10">
      ✦ About Me ✦ 
      </p>

      {/* Container agar ScrollReveal tetap responsif */}
      <div className="relative w-full max-w-screen-md md:max-w-4xl mx-auto px-4">
        <ScrollReveal
          baseOpacity={0}
          enableBlur={true}
          baseRotation={15} 
          blurStrength={window.innerWidth >= 1024 ? 20 : 15} // Blur lebih kuat di layar besar
          containerClassName="w-full"
          textClassName="text-md md:text-3xl lg:text-2xl text-center 
                        lg:font-medium font-light text-white 
                        will-change-transform" // Optimasi untuk animasi
        >
        I'm Rasyid Muhammad, a frontend developer and designer with a 
        strong passion for crafting clean, modern, and functional user interfaces.
        With solid experience in building responsive and impactful digital products, 
        I strive to blend design and code into seamless user experiences.
        </ScrollReveal>
      </div>      
    </div>
  );
};
