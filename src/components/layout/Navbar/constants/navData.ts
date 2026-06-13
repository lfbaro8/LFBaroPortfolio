import type { NavLink } from "../types/navbar.types"
import { Home, User, Briefcase, Mail } from 'lucide-react';

export const NAV_LINKS: NavLink[] = [
  { label: 'Inicio', href: '#home', icon: Home },
  { label: 'Sobre mí', href: '#about', icon: User },
  { label: 'Proyectos', href: '#projects', icon: Briefcase },
  { label: 'Contacto', href: '#contact', icon: Mail },
  { label: 'Educacion', href: '#contact', icon: Mail },
];

