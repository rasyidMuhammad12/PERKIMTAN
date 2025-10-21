import React from "react";
import {Heroes} from "../Components/Heroes";
import {About} from "../Components/About";
import {Project} from "../Components/Project";
import { Galery } from "../Components/Galery";
import { Speciality } from "../Components/Speciality";
import  Navbar  from "../Components/Navbar";
import {Footer} from "../Components/Footer";



function Home() {
  return (
    <>
      <Navbar />
      <Heroes />
      <About />
      <Project />
      <Speciality />
      <Galery />
      <Footer />

    </>
  );
}

export default Home;
