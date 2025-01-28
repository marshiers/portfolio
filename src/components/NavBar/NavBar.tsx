import { useEffect, useState, useRef } from "react"
import "./NavBar.css"
import SydneyDateTime from "../SydneyDateTime/SydneyDateTime"
import Lenis from "lenis"

interface NavBarProps {
    lenis: Lenis | null;
}

export default function NavBar({ lenis }: NavBarProps) {
    const [shouldShowBackground, setShouldShowBackground] = useState(false)
    const navRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const handleScroll = () => {
            if (!navRef.current) return;

            const navBottom = navRef.current.getBoundingClientRect().bottom;
            const heroSection = document.querySelector('#hero');
            const contactSection = document.querySelector('#contact');
            
            if (heroSection) {
                const heroTop = heroSection.getBoundingClientRect().top + 45;
                setShouldShowBackground(navBottom >= heroTop);
            }

            if (contactSection) {
                const contactTop = contactSection.getBoundingClientRect().top;
                if (contactTop < 0) {
                    navRef.current.classList.add('with-background');
                } else {
                    navRef.current.classList.remove('with-background');
                }
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, [])

    const scrollTo = (id: string) => {
        if (lenis) {
            const element = document.querySelector(id)
            if (element instanceof HTMLElement) {
                lenis.scrollTo(element)
            }
        }
    }

    return (
        <nav ref={navRef} className={shouldShowBackground ? 'with-background' : ''}>
            <SydneyDateTime />
            <div className="branding">
                <h1>Rishi Mer<span className="italic">a</span>i</h1>
            </div>
            <div className="right">
                <a onClick={() => scrollTo('#work')} style={{ cursor: 'pointer' }}>Work</a>
                <a onClick={() => scrollTo('#about')} style={{ cursor: 'pointer' }}>About</a>
                <a onClick={() => scrollTo('#contact')} className="focus" style={{ cursor: 'pointer' }}>
                    Get In Touch
                </a>
            </div>
        </nav>
    )
}