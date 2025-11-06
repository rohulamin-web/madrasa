import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Courses from "./components/Courses";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";

function App() {
  return (
    <div className="App">
      <Hero />
      <Header />
      <Gallery />
      <About />
      <Courses />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
