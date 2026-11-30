function Ee() {
  const timeline = [
    ["01", "Frontend Developer Intern", "Bahasa Kinerja Utama · Jakarta (Remote) · Aug 2025 - Dec 2025", <>Developed transcription interfaces with React and Redux for <a href="https://dikte.in" target="_blank" rel="noopener noreferrer" className="text-[#e96845] hover:underline">Dikte.in</a>, including API integrations and asynchronous workflows.</>],
    ["02", "Information Technology Intern", "Pusat Penelitian Kelapa Sawit · Medan · Jun 2025 - Aug 2025", "Organized farmer profile data and developed project and task management interfaces with Laravel and Tailwind CSS."],
    ["03", "Laboratory Assistant", "Information Technology Laboratory Group, USU · 2024 - 2026", "Maintained laboratory inventory and assisted students with object-oriented programming concepts and practical exercises."],
    ["04", "Bachelor of Information Technology", "Universitas Sumatera Utara · 2022 - 2026", "Focused on software development, data processing, machine learning, and data analytics."],
  ];
  return (
    <section id="Experience" className="section-wrap scroll-mt-24 py-24">
      <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <div><p className="eyebrow">The journey so far</p><h2 className="section-title">Experience &<br />education.</h2><p className="section-copy mt-6">A timeline of the roles and learning experiences that shaped how I build.</p></div>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {timeline.map(([number, title, meta, copy]) => <article key={String(number)} className="grid gap-4 py-7 sm:grid-cols-[3rem_1fr]"><span className="font-mono text-sm text-[#e96845]">{number}</span><div><h3 className="text-xl font-bold tracking-tight">{title}</h3><p className="mt-1 text-sm font-medium text-[#e96845]">{meta}</p><p className="mt-3 max-w-2xl leading-7 text-slate-600">{copy}</p></div></article>)}
        </div>
      </div>
    </section>
  );
}

export default Ee;
