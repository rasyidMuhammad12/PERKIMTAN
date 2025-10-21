import { motion } from "framer-motion";
import photo1 from "../assets/photo1.jpg";
import photo2 from "../assets/photo2.jpg";
import photo3 from "../assets/photo3.jpg";
import photo4 from "../assets/photo4.jpg";
import photo5 from "../assets/photo5.jpg";
import photo6 from "../assets/photo6.jpg";
import photo7 from "../assets/photo7.jpg";
import photo8 from "../assets/photo8.jpg";
import photo9 from "../assets/photo9.jpg";
import photo10 from "../assets/photo10.jpg";
import photo11 from "../assets/photo11.jpg";
import SplitText from "../Animations/SplitText";

export const Galery = () => {
  const photos = [
    { src: photo1, span: "col-span-2 row-span-2" },
    { src: photo2, span: "col-span-1 row-span-2" },
    { src: photo4, span: "col-span-2 row-span-1" },
    { src: photo7, span: "col-span-1 row-span-1" },
    { src: photo3, span: "col-span-1 row-span-1" },
    { src: photo11, span: "col-span-2 row-span-1" },
    { src: photo8, span: "col-span-1 row-span-2" },
    { src: photo6, span: "col-span-2 row-span-2" },
    { src: photo5, span: "sm:col-span-1 row-span-1 col-span-1 sm:row-span-2" },
    { src: photo9, span: "sm:col-span-1 row-span-1 col-span-1 sm:row-span-2" },
    { src: photo10, span: "sm:col-span-1 row-span-1 col-span-1 sm:row-span-2" },
  ];

  return (
    <div className="w-screen px-8 md:px-16 lg:px-36 py-32 min-h-screen">
      <p className="text-left font-semibold text-lg text-orange-400 mt-10">✦ My Galery</p>
      <SplitText
        text="Selected Photos"
        className="text-3xl md:text-4xl lg:text-4xl font-space font-medium text-left max-w-md leading-tight"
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

      <div className="grid grid-cols-3 md:grid-cols-6 lg:gap-4 gap-2 auto-rows-[150px]">
        {photos.map((photo, idx) => (
          <motion.div
            key={idx}
            className={`overflow-hidden rounded-xl relative group ${photo.span}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <img
              src={photo.src}
              alt={`photo-${idx}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
