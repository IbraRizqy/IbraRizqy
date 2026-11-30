import { useState } from "react";
import SingleProject from "./SingleProject";
import type { ProjectProps } from "./types";

function Project({ projects }: ProjectProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const filteredProjects = selectedCategory === "All" ? projects : projects.filter((p) => p.category === selectedCategory);
  return (
    <section id="Projects" className="section-wrap scroll-mt-24 py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow">Selected work</p><h2 className="section-title">Things I’ve built.</h2></div><p className="section-copy">A collection of experiments, collaborations, and practical solutions.</p></div>
      <div className="mt-10 flex flex-wrap gap-2">{categories.map((category) => <button key={category} onClick={() => setSelectedCategory(category)} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${selectedCategory === category ? "border-[#e96845] bg-[#e96845] text-white" : "border-slate-300 text-slate-600 hover:border-[#e96845] hover:text-[#e96845]"}`}>{category}</button>)}</div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filteredProjects.map((proj) => <SingleProject key={proj.name} {...proj} />)}</div>
    </section>
  );
}

export default Project;
