import React, { useEffect, useRef, useState } from 'react'
import TitleHeader from '../components/TitleHeader'
import { techStackIcons } from '../constants'
import useLazyComponent from '../hooks/useLazyComponent'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Load the 3D viewers (Three.js) only when this section is near the screen
const loadTechIcon = () => import('../components/Models/TechLogos/TechIcon');

const TechStack = () => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const TechIcon = useLazyComponent(loadTechIcon, inView);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      ".tech-card",
      {
        y: 50,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.2,
        scrollTrigger: {
          trigger: "#skills",
          start: "top center",
        },
      }
    );
  });

  return (
    <div id='skills' ref={sectionRef} className='flex-center section-padding'>
        <div className='w-full h-full md:px-10 px-5'>
            <TitleHeader title= "My Preferred Tech Stack"
            sub="🤝 The skills I bring to the Table"
            />

            <div className='tech-grid'>
               {techStackIcons.map((icon) =>(
                <div key={icon.name} className='card-border tech-card overflow-hidden group xl:rounded-full rounded-lg hover:border-cyan-500/40 transition-all duration-500 hover:-translate-y-1'>
                    <div className='tech-card-animation-bg'/>
                    <div className='tech-card-content'>
                        <div className='tech-icon-wrapper transition-transform duration-500 group-hover:scale-105'>
                            {TechIcon ? (
                              <TechIcon model={icon} />
                            ) : (
                              <div className='w-full h-full flex items-center justify-center'>
                                <img src={icon.imgPath} alt={icon.name} className='size-20 object-contain' loading='lazy' />
                              </div>
                            )}
                        </div>

                        <div className='padding-x w-full'>
                            <p className="font-tech font-semibold tracking-wide text-sm md:text-base">{icon.name}</p>
                        </div>
                    </div>
                </div>
               ))}
            </div>
        </div>
    </div>
  )
}

export default TechStack
