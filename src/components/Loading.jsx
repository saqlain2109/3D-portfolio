import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Loading = ({ onComplete }) => {
  const containerRef = useRef(null);
  const fsRef = useRef(null);
  const elemRef = useRef(null);
  const whiteRef = useRef(null);

  // Lock page scroll during the intro and start the page at the top afterwards
  useEffect(() => {
    const html = document.documentElement;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevScrollBehavior = html.style.scrollBehavior;

    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    html.style.scrollBehavior = 'auto';

    const blockScroll = (e) => e.preventDefault();
    const scrollKeys = [' ', 'Spacebar', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
    const blockScrollKeys = (e) => {
      if (scrollKeys.includes(e.key)) e.preventDefault();
    };

    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    window.addEventListener('wheel', blockScroll, { passive: false });
    window.addEventListener('touchmove', blockScroll, { passive: false });
    window.addEventListener('keydown', blockScrollKeys);

    return () => {
      window.removeEventListener('wheel', blockScroll);
      window.removeEventListener('touchmove', blockScroll);
      window.removeEventListener('keydown', blockScrollKeys);
      html.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      html.style.scrollBehavior = prevScrollBehavior;
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };
  }, []);

  useEffect(() => {
    // Skip the intro animation for users who prefer reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (onComplete) onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });

      // 1. Initial State
      gsap.set('.reveal-word', { y: 120, opacity: 0 });
      gsap.set(elemRef.current, { height: '0%' });
      gsap.set(whiteRef.current, { height: '0%' });

      // 2. Animate text in (slide up from mask)
      tl.to('.reveal-word', {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power3.out',
      })
      // 3. Brief hold
      .to({}, { duration: 0.2 })
      // 4. Slide text up and out
      .to('.reveal-word', {
        y: -120,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power3.in',
      })
      // 5. Curtain wipe
      .to(elemRef.current, {
        height: '100%',
        duration: 0.55,
        ease: 'expo.inOut',
      }, '-=0.2')
      // 6. Main dark screen shrink
      .to(fsRef.current, {
        height: '0%',
        duration: 0.55,
        ease: 'expo.inOut',
      }, '-=0.45')
      // 7. Curtain slides out to reveal the portfolio
      .to(elemRef.current, {
        yPercent: -100,
        duration: 0.55,
        ease: 'expo.inOut',
      }, '-=0.35');
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] pointer-events-auto select-none">
      {/* Accent Cyan Transition Layer */}
      <div
        ref={elemRef}
        className="fixed bottom-0 left-0 w-full bg-cyan-400 z-[9998] pointer-events-auto shadow-[0_0_50px_rgba(6,182,212,0.5)]"
      />

      {/* Secondary Wipe Layer */}
      <div
        ref={whiteRef}
        className="fixed bottom-0 left-0 w-full bg-[#1a1a24] z-[9997]"
      />

      {/* Main Fullscreen Dark Preloader (#fs) */}
      <div
        ref={fsRef}
        className="fixed top-0 left-0 w-full h-screen bg-[#111] text-white z-[9999] flex flex-col justify-between p-8 md:p-14 overflow-hidden pointer-events-auto"
      >
        {/* Top Header */}
        <div className="flex flex-col items-center justify-center w-full text-center">
          <h5 className="uppercase tracking-[0.3em] text-[10px] md:text-xs text-white/50 font-tech">
            Design Portfolio
          </h5>
          <h5 className="tracking-widest text-[10px] md:text-xs text-white/40 font-tech mt-1">
            © {new Date().getFullYear()}
          </h5>
        </div>

        {/* Center Kinetic Headline */}
        <div className="flex items-center justify-center w-full text-center my-auto">
          <h1 className="flex flex-wrap items-center justify-center gap-x-3 md:gap-x-6 gap-y-2 text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight overflow-hidden py-4">
            <span className="overflow-hidden inline-block">
              <span className="reveal-word inline-block font-display font-semibold">
                Saqlain
              </span>
            </span>

            {/* "Stuff" with generous right padding to eliminate italic 'f' clipping, matching navigation cyan */}
            <span className="overflow-hidden inline-block pr-4 sm:pr-6 md:pr-8">
              <span className="reveal-word inline-block font-serif-italic italic font-normal text-cyan-300 drop-shadow-[0_0_25px_rgba(34,211,238,0.6)]">
                Stuff
              </span>
            </span>

            <span className="overflow-hidden inline-block">
              <span className="reveal-word inline-block font-display text-white/80 font-light">
                is
              </span>
            </span>

            <span className="overflow-hidden inline-block">
              <span className="reveal-word inline-block font-display text-white/80 font-light">
                here
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom Sub-indicator */}
        <div className="flex items-center justify-between text-white/30 text-xs font-tech tracking-wider uppercase">
          <span>Creative Engineering</span>
          <span className="animate-pulse text-cyan-300">✦ loading universe</span>
        </div>
      </div>
    </div>
  );
};

export default Loading;