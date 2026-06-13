// src/components/sections/Hero/components/HeroImage.tsx
export const HeroImage = () => {
  return (
    <div className="relative flex justify-center items-center animate-in fade-in zoom-in duration-1000">
      {/* Círculo de luz detrás de tu imagen */}
      <div className="absolute w-72 h-72 lg:w-96 lg:h-96 bg-brand-primary/20 rounded-full blur-[100px] animate-pulse" />
      
      {/* Contenedor de la imagen */}
      <div className="relative z-10 w-full max-w-md">
        <img 
          src="/ProfessionalPhotoNoBackground.png"
          alt="Luis Feliciano"
          className="w-full h-auto object-cover rounded-2xl transition-all duration-700 drop-shadow-[0_0_30px_rgba(99,102,241,0.2)]"
        />
        
        {/* Adornos */}
        <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-4 border-b-4 border-brand-accent/50 rounded-br-3xl" />
        <div className="absolute -top-6 -left-6 w-32 h-32 border-l-4 border-t-4 border-brand-primary/50 rounded-tl-3xl" />
      </div>
    </div>
  );
};