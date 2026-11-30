import type { ProjectData } from "./types";

function SingleProject({ name, description, link, category }: ProjectData) {
  const images = import.meta.glob("../assets/*.png", { eager: true, as: "url" });
  const image = images[`../assets/${name.toLowerCase()}.png`] || images["../assets/default.png"];
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-[#e96845]/50 hover:shadow-xl hover:shadow-slate-900/10">
      <div className="relative overflow-hidden bg-[#ebe9e2] p-5"><img src={image} alt={name} className="aspect-[1.7/1] w-full rounded-xl object-cover transition duration-500 group-hover:scale-105" /></div>
      <div className="p-6"><p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#e96845]">{category}</p><h3 className="mt-2 text-xl font-bold tracking-tight">{name}</h3><p className="mt-3 min-h-14 text-sm leading-6 text-slate-600">{description}</p><a href={link} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-[#e96845]">View project <span className="outline-arrow text-[#e96845]">↗</span></a></div>
    </article>
  );
}

export default SingleProject;
