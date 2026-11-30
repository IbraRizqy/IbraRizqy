import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const items = ["Experience", "Certifications", "Projects", "Contact"];

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#17212b]/90 backdrop-blur-md">
      <div className="section-wrap flex h-20 items-center justify-between">
        <a href="#" className="flex items-center gap-3 text-white" aria-label="Back to top">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e96845] font-mono text-sm font-bold">IR</span>
          <span className="font-semibold tracking-tight">Ibra Rizqy<span className="text-[#e96845]">.</span></span>
        </a>
        <button className="rounded-lg border border-white/20 p-2 text-white md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          <span className="block h-0.5 w-5 bg-current" /><span className="my-1.5 block h-0.5 w-5 bg-current" /><span className="block h-0.5 w-5 bg-current" />
        </button>
        <ul className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-20 w-full flex-col gap-5 border-b border-white/10 bg-[#17212b] px-6 py-6 text-sm text-slate-300 md:static md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}>
          {items.map((item) => <li key={item}><a href={`#${item}`} onClick={() => setMenuOpen(false)} className="transition-colors hover:text-[#f58a68]">{item}</a></li>)}
          <li><a href="#Contact" onClick={() => setMenuOpen(false)} className="rounded-full bg-[#e96845] px-4 py-2 font-semibold text-white transition hover:bg-[#f58a68]">Let's talk</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
