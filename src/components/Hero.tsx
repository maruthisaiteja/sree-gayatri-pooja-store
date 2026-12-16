import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight } from '@phosphor-icons/react';
import { STORE_CONTACT } from '../data/storeData';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onExplore: (target: string) => void;
}

export function Hero({ onExplore }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.from('.hero-mask-line', {
        yPercent: 100,
        opacity: 0,
        duration: 1.05,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-fade-in', {
        y: 18,
        opacity: 0,
        duration: 0.85,
        delay: 0.35,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 16,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      id="hero"
      ref={containerRef}
      className="texture-grain relative flex min-h-[100dvh] w-full items-center md:items-end overflow-hidden bg-[#120E0C] pb-16 pt-28 md:pb-24"
    >
      {/* Full-bleed Sanctum Background Image */}
      <img
        ref={bgRef}
        src="/images/hero-diya.jpg"
        alt="Lit brass oil deepam and kalasham at Sri Gayatri Pooja Stores"
        fetchPriority="high"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-80 will-change-transform"
      />

      {/* Directional Vignette keeping left/bottom legible */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120E0C] via-[#120E0C]/55 to-[#120E0C]/35" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120E0C]/85 via-[#120E0C]/35 to-transparent" />

      {/* Chaverse-inspired Rippling Gold Rings */}
      <div className="pointer-events-none absolute right-[18%] top-[44%] hidden md:block">
        <span className="sacred-ring h-64 w-64" />
        <span className="sacred-ring sacred-ring-delay-1 h-96 w-96" />
        <span className="sacred-ring sacred-ring-delay-2 h-[30rem] w-[30rem]" />
      </div>

      {/* Editorial Monumental Headline */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="max-w-4xl">
          <p className="hero-fade-in mb-4 text-[0.875rem] font-medium tracking-wide text-[#C89B3C]">
            {STORE_CONTACT.brandFull} · KPHB, Hyderabad
          </p>

          <h1 className="font-display text-[clamp(3.25rem,7vw,6.25rem)] font-medium leading-[0.94] tracking-[-0.03em] text-[#FFFFFF]">
            <span className="block overflow-hidden">
              <span className="hero-mask-line block">Sacred Essentials</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-mask-line block">
                for Every <span className="text-[#C89B3C]">Ritual</span>
              </span>
            </span>
          </h1>

          <p className="hero-fade-in mt-6 max-w-xl text-[1rem] leading-relaxed text-[#FFFFFF]/80">
            Retail and wholesale pooja samagri, brassware, Tanjore art, and marriage essentials in
            Kukatpally since 2013.
          </p>

          <div className="hero-fade-in mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onExplore('collections')}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#C89B3C] px-7 py-3.5 text-[0.9375rem] font-semibold text-[#120E0C] transition-all duration-300 hover:bg-[#D9AF52]"
            >
              <span>Explore Collections</span>
              <ArrowDownRight
                size={18}
                weight="bold"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </button>

            <button
              type="button"
              onClick={() => onExplore('visit')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FFFFFF]/25 bg-[#FFFFFF]/5 px-7 py-3.5 text-[0.9375rem] font-medium text-[#FFFFFF] backdrop-blur-sm transition-colors duration-300 hover:bg-[#FFFFFF]/15"
            >
              Visit KPHB Store
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
