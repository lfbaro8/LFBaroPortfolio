// src/components/layout/Navbar/index.tsx
import { useNavbar } from './hooks/useNavbar';
import { NavBrand } from './components/NavBrand';
import { NavLinks } from './components/NavLink';
import { NavToggle } from './components/NavToggle';
import { NavMobile } from './components/NavMobile';
import {NavSocials} from './components/NavSocials'

export const Navbar = () => {
  const { isOpen, isScrolled, toggleMenu, closeMenu } = useNavbar();

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-background/70 backdrop-blur-md border-b border-white/5 shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 relative">
          
          <div className="flex items-center">
            <NavBrand />
          </div>
          
          <div className="hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 items-center justify-center">
            <NavLinks />
          </div>
          
          <div className="flex items-center justify-end">
            <NavToggle isOpen={isOpen} onToggle={toggleMenu} />
          </div>

          <div className="flex items-center space-x-4 justify-end">
            <NavSocials /> {/* <--- Tus redes sociales empaquetadas aquí */}
            <NavToggle isOpen={isOpen} onToggle={toggleMenu} />
          </div>


        </div>
      </div>

      <NavMobile isOpen={isOpen} onClose={closeMenu} />
    </nav>
  );
};

export default Navbar;