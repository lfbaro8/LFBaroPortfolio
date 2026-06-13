// src/components/layout/Navbar/components/NavSocials.tsx
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

export const NavSocials = () => {
  return (
    <div className="hidden md:flex items-center space-x-3 mr-2">
      {/* Botón de GitHub */}
      <a 
        href="https://github.com/lfbaro8"
        target="_blank" 
        rel="noopener noreferrer"
        className="p-1.5 text-text-muted hover:text-brand-accent hover:bg-white/5 rounded-md transition-all duration-200 flex items-center justify-center"
        aria-label="GitHub"
      >
        <FaGithub size={20} />
      </a>
      
      {/* Botón de LinkedIn */}
      <a 
        href="https://www.linkedin.com/in/lfbaro8/"
        target="_blank" 
        rel="noopener noreferrer"
        className="p-1.5 text-text-muted hover:text-brand-primary hover:bg-white/5 rounded-md transition-all duration-200 flex items-center justify-center"
        aria-label="LinkedIn"
      >
        <FaLinkedinIn size={20} />
      </a>
    </div>
  );
};

export default NavSocials;