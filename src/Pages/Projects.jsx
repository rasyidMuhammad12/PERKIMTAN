
import Navbar from "../Components/Navbar";
import { Footer } from "../Components/Footer";
import { HeroesProjects } from "../Components/ProjectsComponents/HeroesProjects";
import { ProjectsCard } from "../Components/ProjectsComponents/ProjectsCards";



export const Projects = () => {
  return (
    <>
      <Navbar />
      <HeroesProjects />
      <ProjectsCard />
      <Footer />
    </>
  );
};
