import type { CertificationProps } from "./types";

function Certification({ certifications }: CertificationProps) {
  return (
    <section id="Certifications" className="scroll-mt-24 bg-[#ebe9e2] py-24">
      <div className="section-wrap">
        <p className="eyebrow">Learning never stops</p><h2 className="section-title">Certifications.</h2>
        <p className="section-copy mt-5">A selection of courses and challenges that keep my toolkit growing.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {certifications.map((cert) => <a key={cert.title} href={cert.link} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-5 rounded-2xl border border-slate-300/70 bg-[#f7f5f0] p-6 transition hover:-translate-y-1 hover:border-[#e96845]">
            <div><p className="text-lg font-bold tracking-tight group-hover:text-[#e96845]">{cert.title}</p><p className="mt-2 text-sm text-slate-600">{cert.issuer} · {cert.date}</p></div><span className="outline-arrow shrink-0 text-[#e96845]">↗</span>
          </a>)}
        </div>
      </div>
    </section>
  );
}

export default Certification;
