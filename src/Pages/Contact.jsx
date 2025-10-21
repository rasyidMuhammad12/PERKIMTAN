import React from "react";
import Navbar from "../Components/Navbar";
import { Footer } from "../Components/Footer";
import SplitText from "../Animations/SplitText";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const ContactSection = () => {
  return (
    <div className="w-screen bg-black text-white font-space">
      <Navbar />

      <div className="px-8 md:px-16 lg:px-36 pt-36">
        <motion.div
          className="flex flex-col md:flex-row gap-10"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.2 } },
          }}
        >
          {/* Left section */}
          <motion.div className="w-full md:w-1/2" variants={fadeUp}>
            <p className="text-left font-semibold text-lg text-orange-400 mt-10">✦Contact</p>
            <SplitText
              text="Lets Get In Touch"
              className="text-3xl md:text-4xl lg:text-6xl font-space font-medium text-left max-w-md leading-tight"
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

            <div className="mb-4">
              <p className="font-semibold text-orange-500">Phone</p>
              <p>+(2) 578-365-379</p>
            </div>

            <div className="mb-4">
              <p className="font-semibold text-orange-500">Email</p>
              <p>hello@slabs.com</p>
            </div>

            <div className="mb-4">
              <p className="font-semibold text-orange-500">Office</p>
              <p>
                230 Norman Street New York,<br /> QC (USA) H8R 1A1
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-500 underline inline-flex items-center gap-1 mt-1"
              >
                See on Google Map ↗
              </a>
            </div>
          </motion.div>

          {/* Right section */}
          <motion.div className="w-full md:w-1/2 mt-10" variants={fadeUp}>
            <p className="text-white/70 mb-6">
              Great! We’re excited to hear from you and let’s start something special together. Call us for any inquiry.
            </p>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="p-3 text-sm bg-transparent border-b border-white/20 text-white placeholder-white/50"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="p-3 text-sm bg-transparent border-b border-white/20 text-white placeholder-white/50"
                />
                <input
                  type="text"
                  placeholder="Phone"
                  className="p-3 text-sm bg-transparent border-b border-white/20 text-white placeholder-white/50"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  className="p-3 bg-transparent text-sm border-b border-white/20 text-white placeholder-white/50"
                />
              </div>
              <textarea
                placeholder="Tell us about what you're interested in"
                rows={4}
                className="w-full p-3 bg-transparent border-b border-white/20 text-white placeholder-white/50"
              ></textarea>
              <button
                type="submit"
                className="bg-orange-500 text-black px-6 rounded-full py-3 font-semibold hover:bg-orange-600 transition w-full md:w-auto"
              >
                Send to us
              </button>
            </form>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default ContactSection;
