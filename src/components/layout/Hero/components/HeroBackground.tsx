export const HeroBackground = () => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Mancha cian arriba a la derecha */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-accent/10 rounded-full blur-[120px]" />
      
      {/* Mancha morada abajo a la izquierda */}
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-brand-primary/10 rounded-full blur-[100px]" />
      
      {/* Rejilla sutil de fondo*/}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
    </div>
  );
};