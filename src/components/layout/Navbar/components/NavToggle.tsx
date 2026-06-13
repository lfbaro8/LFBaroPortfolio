import type { NavToggleProps } from "../types/navbar.types";
import { Menu, X } from 'lucide-react';
export const NavToggle = ({isOpen,onToggle}: NavToggleProps) => (

    <button
        onClick = {onToggle}
        className="md:hidden p-2 text-gray-600 focus:outline-none"
        aria-label = "Toggle Menu"
    >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
    </button>


)