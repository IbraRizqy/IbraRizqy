function Contact() {
  return (
    <section id="Contact" className="scroll-mt-24 bg-[#17212b] py-24 text-white">
      <div className="section-wrap grid gap-12 lg:grid-cols-[1fr_0.8fr]">
        <div><p className="eyebrow">Have a project in mind?</p><h2 className="mt-4 max-w-xl text-5xl font-bold leading-none tracking-[-0.07em] sm:text-6xl">Let’s make something great together.</h2><p className="mt-6 max-w-lg leading-7 text-slate-300">I’m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p><a href="mailto:rizqyibra@gmail.com" className="mt-8 inline-flex rounded-full bg-[#e96845] px-6 py-3 text-sm font-bold transition hover:bg-[#f58a68]">Start a conversation ↗</a></div>
        <div className="grid content-center gap-5 border-t border-white/15 pt-8 text-sm sm:grid-cols-2 lg:border-t-0 lg:pt-0">
          <div><p className="font-mono text-xs uppercase tracking-widest text-[#f58a68]">Email</p><a href="mailto:rizqyibra@gmail.com" className="mt-2 block text-slate-200 hover:text-[#f58a68]">rizqyibra@gmail.com</a></div>
          <div><p className="font-mono text-xs uppercase tracking-widest text-[#f58a68]">Location</p><p className="mt-2 text-slate-200">Medan, Indonesia</p></div>
          <div><p className="font-mono text-xs uppercase tracking-widest text-[#f58a68]">LinkedIn</p><a href="https://www.linkedin.com/in/ibra-rizqy-7aa2021a0" target="_blank" rel="noopener noreferrer" className="mt-2 block text-slate-200 hover:text-[#f58a68]">ibra-rizqy</a></div>
          <div><p className="font-mono text-xs uppercase tracking-widest text-[#f58a68]">GitHub</p><a href="https://github.com/IbraRizqy" target="_blank" rel="noopener noreferrer" className="mt-2 block text-slate-200 hover:text-[#f58a68]">IbraRizqy</a></div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
