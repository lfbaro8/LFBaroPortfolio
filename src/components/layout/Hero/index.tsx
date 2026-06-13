import { HeroContent } from './components/HeroContent';
import { HeroImage } from './components/HeroImage';
import { HeroBackground } from './components/HeroBackground';

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-background">
      {/* Capa de efectos de fondo (Luces neon) */}
      <HeroBackground />

      <div className="container mx-auto px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <HeroContent />
          
          <HeroImage />

        </div>
      </div>
    </section>
  );
};

export default Hero;