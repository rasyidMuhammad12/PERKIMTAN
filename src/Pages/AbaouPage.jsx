
import Navbar from "../Components/Navbar";
import { Footer } from "../Components/Footer";
import { Experience } from "../Components/AboutCOmponents/Experience";
import { HeroesAbout } from "../Components/AboutCOmponents/HeroesAbout";
import { Awards } from "../Components/AboutCOmponents/Awards";



export const AboutPage = () => {
  return (
    <>
      <Navbar />
      <HeroesAbout />
      <Experience />
      <Awards />
      <Footer />
    </>
  );
};
