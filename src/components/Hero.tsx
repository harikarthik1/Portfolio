import { Github, Linkedin, ArrowDown } from 'lucide-react';

export default function Hero() {
  const scroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <p className="text-sky-400 text-sm font-medium tracking-widest uppercase mb-4">
          Hello, I'm
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4">
          Hari Sada Karthik
          <br />
          <span className="text-sky-400">Pillala</span>
        </h1>
        <p className="text-xl sm:text-2xl text-gray-300 font-medium mb-3">
          Backend Developer — Java & Spring Boot
        </p>
        <p className="text-gray-400 text-base sm:text-lg mb-10">
          Building backend systems and REST APIs
        </p>

        <div className="flex items-center justify-center gap-4 mb-12">
          <a
            href="https://github.com/harikarthik1"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/10 hover:border-white/20 text-white rounded-lg text-sm font-medium transition-all duration-200"
          >
            <Github size={16} />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/karthik-pillala-ba2821255"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-sm font-medium transition-all duration-200"
          >
            <Linkedin size={16} />
            LinkedIn
          </a>
        </div>

        <button
          onClick={() => scroll('#about')}
          className="text-gray-500 hover:text-sky-400 transition-colors animate-bounce"
          aria-label="Scroll down"
        >
          <ArrowDown size={22} />
        </button>
      </div>
    </section>
  );
}
