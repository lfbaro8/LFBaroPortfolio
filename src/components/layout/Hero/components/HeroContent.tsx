export const HeroContent = () => {
  return (
    <div className="flex flex-col space-y-8 text-left animate-in fade-in slide-in-from-left-8 duration-1000">
      <h1 className="text-5xl lg:text-7xl font-black uppercase leading-tight text-text-main tracking-tighter">
        IA QUE ENTIENDE, <br />
        <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-primary to-brand-accent">
          APRENDE Y ACTÚA.
        </span>
      </h1>
      
      <p className="text-lg lg:text-xl text-text-muted max-w-lg leading-relaxed">
        Soluciones de vanguardia en Machine Learning, NLP y RAG, 
        integradas en sistemas web robustos y escalables.
      </p>

      <div className="flex flex-wrap gap-4">
        <button className="px-8 py-4 bg-transparent border-2 border-brand-accent text-brand-accent font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-background transition-all duration-300 rounded-sm cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]">
          Ver mis proyectos
        </button>
        
        <button className="px-8 py-4 bg-white/5 border bordesr-white/10 text-text-main font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-300 rounded-sm cursor-pointer">
          Contactar
        </button>
      </div>
    </div>
  );
};