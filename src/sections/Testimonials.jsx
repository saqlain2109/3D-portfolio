import React, { useEffect, useState } from 'react';
import TitleHeader from '../components/TitleHeader';
import Reveal from '../components/Reveal';
import { testimonials } from '../constants';

const Testimonials = () => {
  const [visible, setVisible] = useState(3);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setVisible(w >= 1280 ? 3 : w >= 768 ? 2 : 1);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // One page shows `visible` reviews, so pages = total reviews / visible reviews
  const maxPage = Math.max(0, Math.ceil(testimonials.length / visible) - 1);

  useEffect(() => {
    setPage((p) => Math.min(p, maxPage));
  }, [maxPage]);

  // Auto-advance unless the user pauses (hover) or prefers reduced motion
  useEffect(() => {
    if (paused || maxPage === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = setInterval(() => {
      setPage((p) => (p >= maxPage ? 0 : p + 1));
    }, 5000);
    return () => clearInterval(id);
  }, [paused, maxPage]);

  return (
    <section id="testimonials" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="What Clients & Collaborators Say"
          sub="⭐ Testimonials & Social Proof"
        />
        <p className="font-calligraphy text-center text-xl md:text-2xl text-cyan-300/90 mt-3 -rotate-1">
          ~ authentic impressions from teams & collaborators ~
        </p>

        <Reveal className="max-w-7xl mx-auto mt-10 md:mt-16">
          <div
            className="overflow-hidden"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
          >
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${page * 100}%)` }}
            >
              {testimonials.map((item, index) => (
                <div
                  key={`${item.name}-${index}`}
                  className="shrink-0 px-2 md:px-3 py-2 flex"
                  style={{ flexBasis: `${100 / visible}%` }}
                >
                  <div className="testimonial-card card-border rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-cyan-500/50 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden w-full">
                    {/* Subtle neon corner glow on hover */}
                    <div className="absolute -top-12 -right-12 size-28 rounded-full bg-cyan-500/10 blur-xl group-hover:bg-cyan-500/20 transition-all duration-500 pointer-events-none" />

                    <div>
                      {/* 5-Star Rating */}
                      <div className="flex items-center gap-1 mb-4">
                        {Array.from({ length: 5 }, (_, i) => (
                          <img
                            key={i}
                            src="/images/gold-star.png"
                            alt="gold star"
                            className="size-4"
                            loading="lazy"
                          />
                        ))}
                      </div>

                      {/* Review Text */}
                      <span className="font-serif-italic text-5xl text-cyan-400/25 leading-none select-none block -mb-4">“</span>
                      <p className="text-white-50 text-base leading-relaxed mb-6 font-normal">
                        {item.review}
                      </p>
                    </div>

                    {/* Client Info Footer */}
                    <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                      <img
                        src={item.imgPath}
                        alt={item.name}
                        className="size-12 rounded-full object-cover border border-cyan-500/30"
                        loading="lazy"
                      />
                      <div>
                        <h4 className="text-white font-display font-semibold text-base flex items-center gap-1.5">
                          {item.name}
                          <span className="text-cyan-400 text-xs" title="Verified Client">✓</span>
                        </h4>
                        <p className="text-blue-50 text-xs font-tech">{item.mentions}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slider Controls */}
          {maxPage > 0 && (
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                aria-label="Previous testimonials"
                className="size-10 rounded-full border border-white/10 bg-black-100 text-white hover:border-cyan-400 hover:text-cyan-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer flex items-center justify-center"
              >
                ←
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: maxPage + 1 }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPage(i)}
                    aria-label={`Go to testimonial group ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${page === i ? 'w-6 bg-cyan-400' : 'w-2 bg-white/20 hover:bg-white/40'}`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
                disabled={page === maxPage}
                aria-label="Next testimonials"
                className="size-10 rounded-full border border-white/10 bg-black-100 text-white hover:border-cyan-400 hover:text-cyan-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer flex items-center justify-center"
              >
                →
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
