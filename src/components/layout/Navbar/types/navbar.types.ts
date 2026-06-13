import type { LucideProps } from 'lucide-react';
import type { ComponentType } from 'react';

export interface NavLink {
    label : string;
    href: string;
    icon?: ComponentType<LucideProps>;
}

export interface NavMobileProps{
    isOpen: boolean;
    onClose: () => void;
}

export interface NavToggleProps{
    isOpen: boolean;
    onToggle: ()=> void;
}
