import { motion } from "framer-motion";
import poto from "../../assets/poto.png";

export const HeroesAbout = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="w-full min-h-screen bg-black text-white font-space flex items-center justify-center px-6 md:px-20"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-7xl w-screen px-6  md:px-16  min-h-screen">
        {/* Left Content - Animated Text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mt-32 lg:mt-4">
            A <span className="text-orange-500">creative developer</span><br />
            & digital designer
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-xl">
            I specialize in crafting seamless digital experiences with modern technology and creative designs.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black font-medium px-6 py-2 rounded-full mt-4 hover:bg-orange-500 hover:text-white transition-colors duration-300"
          >
            My Resume
          </motion.button>
        </motion.div>

        {/* Right Image - Animated In From Right */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center relative -mt-20 lg:mt-2"
        >
          <img
            src={poto}
            alt="App Mockup"
            className="object-contain"
          />
        </motion.div>
      </div>
    </motion.div>
  );
};
