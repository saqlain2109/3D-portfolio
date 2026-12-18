import React, { useEffect, useState } from 'react'
import { navLinks } from '../constants'

const NavBar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(()=>{
        const handleScroll = ()=>{
            const isScrolled = window.scrollY > 10;
            setScrolled(isScrolled);
        }

        window.addEventListener('scroll', handleScroll)

        return() => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Lock page scroll and allow Esc to close while the mobile menu is open
    useEffect(() => {
        if (!mobileMenuOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setMobileMenuOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [mobileMenuOpen]);

    return (
        <>
        <header className={`navbar ${scrolled ? 'scrolled' : 'not-scrolled'} `}>
            <div className='inner'>
                <a href="#hero" className="logo flex items-center gap-1.5 group">
                    <span className="font-display font-extrabold tracking-tight text-white group-hover:text-cyan-400 transition-colors">Saqlain</span>
                    <span className="text-cyan-400 font-bold">.</span>
                    <span className="font-calligraphy text-2xl text-cyan-300 font-semibold tracking-wide -rotate-3 transition-transform group-hover:rotate-0">stuff</span>
                </a>
                <nav className='desktop'>
                    <ul>
                        {navLinks.map(({ link , name})=>(
                            <li key={name} className='group'>
                                <a href={link}>
                                    <span>{name}</span>
                                    <span className='underline'/>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className='flex items-center gap-2.5'>
                    <a
                        href="/Saqlain_Supariwala_CV.pdf"
                        download="Saqlain_Supariwala_CV.pdf"
                        className='hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-cyan-500/40 bg-cyan-950/40 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all duration-300 font-tech text-sm font-semibold'
                    >
                        <span>CV</span>
                        <span aria-hidden="true">↓</span>
                    </a>

                    <a href="#contact" className='contact-btn group hidden sm:flex'>
                        <div className="inner">
                            <span>Contact Me</span>
                        </div>
                    </a>

                    {/* Mobile Menu Hamburger Button */}
                    <button
                        onClick={() => setMobileMenuOpen(prev => !prev)}
                        className='lg:hidden p-2.5 rounded-lg border border-white/10 bg-black-100/90 text-white flex flex-col justify-center items-center gap-1.5 cursor-pointer z-50'
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        <span className={`w-5 h-0.5 bg-white transition-transform duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`w-5 h-0.5 bg-white transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                        <span className={`w-5 h-0.5 bg-white transition-transform duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </button>
                </div>
            </div>
        </header>

        {/* Mobile Menu Overlay */}
        <div
            onClick={() => setMobileMenuOpen(false)}
            className={`lg:hidden fixed inset-0 z-[95] bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            aria-hidden="true"
        />

        {/* Mobile Menu Slide-in Drawer */}
        <aside
            className={`lg:hidden fixed top-0 right-0 h-dvh w-[82%] max-w-sm z-[110] bg-black-100/95 border-l border-white/10 backdrop-blur-xl p-6 flex flex-col gap-6 shadow-2xl overflow-y-auto transition-transform duration-300 ease-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
            aria-hidden={!mobileMenuOpen}
        >
            <div className='flex items-center justify-between'>
                <span className='font-display font-extrabold text-white text-xl'>Saqlain<span className='text-cyan-400'>.</span><span className='font-calligraphy text-cyan-300 text-2xl ml-1'>stuff</span></span>
                <button
                    type='button'
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className='size-9 rounded-lg border border-white/10 bg-black-100 text-white flex items-center justify-center text-xl leading-none cursor-pointer hover:border-cyan-400/50 transition-colors'
                >
                    ×
                </button>
            </div>

            <ul className='flex flex-col gap-2'>
                {navLinks.map(({ link, name }) => (
                    <li key={name}>
                        <a
                            href={link}
                            onClick={() => setMobileMenuOpen(false)}
                            className='text-white-50 hover:text-cyan-400 hover:bg-white/5 text-lg font-medium transition-colors block py-2 px-3 rounded-lg'
                        >
                            {name}
                        </a>
                    </li>
                ))}
            </ul>

            <div className='flex flex-col gap-3 mt-auto'>
                <a
                    href="/Saqlain_Supariwala_CV.pdf"
                    download="Saqlain_Supariwala_CV.pdf"
                    onClick={() => setMobileMenuOpen(false)}
                    className='w-full py-3 rounded-lg border border-cyan-500/40 bg-cyan-950/40 text-cyan-300 font-semibold text-center flex items-center justify-center gap-2'
                >
                    <span>Download CV</span>
                    <span aria-hidden="true">↓</span>
                </a>
                <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className='w-full py-3 rounded-lg bg-cyan-400 text-black font-semibold text-center'
                >
                    Contact Me
                </a>
            </div>
        </aside>
        </>
    )
}

export default NavBar
