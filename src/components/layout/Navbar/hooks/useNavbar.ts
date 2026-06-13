import {useState , useEffect} from "react"

export const useNavbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    const toggleMenu = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY >20);
        };

        window.addEventListener("scroll",handleScroll);
        return () => window.removeEventListener("scroll",handleScroll);

    }, []);

    return {

        isOpen,
        isScrolled,
        toggleMenu,
        closeMenu,

    };
};