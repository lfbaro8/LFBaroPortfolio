import { NAV_LINKS } from '../constants/navData';


export const NavLinks = () => {

  return (

    <ul className="hidden md:flex space-x-8 font-medium list-none m-0 p-0">

      {NAV_LINKS.map((link) => {

        const IconComponent = link.icon;

        return (

          <li key={link.href}>

            <a

              href={link.href}


              className="flex items-center space-x-2 relative pb-1 text-text-muted hover:text-brand-primary transition-colors duration-200

                         after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-brand-primary

                         hover:after:w-full after:transition-all after:duration-300"

            >

              {IconComponent && <IconComponent size={18} />}

              <span>{link.label}</span>

            </a>

          </li>

        );

      })}

    </ul>

  );

}; 