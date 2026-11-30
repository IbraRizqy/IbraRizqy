import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Project from "./components/Project";
import Footer from "./components/Footer";
import Ee from "./components/Ee";
import Certification from "./components/Certification";

import { certifications } from "./components/certificateData";
import { projectData } from "./components/projectData";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="app-shell text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Ee />
        <Certification certifications={certifications} />
        <Project projects={projectData} />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
