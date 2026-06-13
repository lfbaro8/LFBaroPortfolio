import { NAV_LINKS } from '../constants/navData';
import type { NavMobileProps } from '../types/navbar.types';

export const NavMobile = ({ isOpen }: NavMobileProps) => {
  if (!isOpen) return null;

  return (
    <div className="md:hidden fixed inset-x-0 top-16 bg-surface/95 backdrop-blur-lg border-b border-white/5 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
      <ul className="flex flex-col p-6 space-y-4 list-none">
        {NAV_LINKS.map((link) => {
            const IconComponent = link.icon;

            return (
            <li key={link.href}>
                <a href={link.href} className="relative pb-1 text-text-muted hover:text-brand-primary transition-colors flex items-center space-x-2">
                {IconComponent && <IconComponent size={18} />} 
                <span>{link.label}</span>
                </a>
            </li>
            );
        })}
      </ul>
    </div>
  );
};