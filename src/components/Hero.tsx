function Hero() {
  const images = import.meta.glob("../assets/*.jpg", { eager: true, as: "url" });

  return (
    <section className="relative overflow-hidden bg-[#17212b] pt-16 text-white">
      <div className="absolute -right-36 -top-32 h-[32rem] w-[32rem] rounded-full border border-[#e96845]/20" />
      <div className="absolute right-0 top-0 h-96 w-96 bg-[#e96845]/10 blur-3xl" />
      <div className="section-wrap relative grid min-h-[calc(100vh-5rem)] items-center gap-14 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow mb-6">Fresh Graduate · Data enthusiast</p>
          <h1 className="max-w-3xl text-5xl font-bold leading-[0.98] tracking-[-0.07em] sm:text-7xl">
            Build to adapt, driven to <span className="text-[#f58a68]">grow.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
            Hi, I'm Ibra Rizqy. An Information Technology graduate, also data science & analytics enthusiast :D.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#Projects" className="rounded-full bg-[#e96845] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#f58a68]">Explore my work <span className="ml-2">↗</span></a>
            <a href="#Contact" className="rounded-full border border-slate-500 px-6 py-3 text-sm font-bold text-slate-100 transition hover:border-[#f58a68] hover:text-[#f58a68]">Get in touch</a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
            <span>Python</span><span>SQL</span><span>React</span><span>Data Analytics</span><span>Machine learning</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-[2rem] border border-[#f58a68]/30" />
          <img src={images["../assets/IbraRizqy.jpg"]} alt="Ibra Rizqy" className="relative aspect-[4/5] w-full rounded-[1.75rem] object-cover grayscale-[20%]" />
          <div className="absolute -bottom-5 -left-5 rounded-xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-md">
            <p className="font-mono text-xs text-[#f58a68]">BASED IN</p><p className="mt-1 font-semibold">Medan, Indonesia</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
