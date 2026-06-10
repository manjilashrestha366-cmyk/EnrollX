import { Nav } from "../components/Nav";
import { Link } from "react-router-dom";
import { Hero } from "./Hero";
import { ChoosePath } from "./ChoosePath";
import { Contact } from "./Contact";
import { AboutUs } from "./AboutUs";

export const Landing = () => {
  return (
    <>
      {/* Navbar */}
      <div className="NavBar sticky top-0 z-50 bg-white shadow-md h-16">
        <Nav />
      </div>

      {/* Hero Section */}
      <Hero />

      {/* Choose Path Section */}
     <ChoosePath />

      {/* About Us Section (UPDATED) */}
      <AboutUs />

      {/* Contact Section */}
      <Contact />
    </>
  );
};

export default Landing;
