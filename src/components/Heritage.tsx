import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { STORE_CONTACT } from '../data/storeData';

gsap.registerPlugin(ScrollTrigger);

export function Heritage() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.from('.heritage-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.fromTo(
        '.heritage-img',
        { scale: 1.07 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="heritage"
      ref={sectionRef}
      className="relative z-20 -mt-6 rounded-t-[1.75rem] bg-[#FFFFFF] py-20 md:rounded-t-[2.5rem] md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-6 md:grid-cols-12 md:gap-8 md:px-10">
        {/* Left Column — Simple & Concise */}
        <div className="heritage-reveal md:col-span-4 md:sticky md:top-28">
          <p className="text-[0.875rem] font-semibold tracking-wide text-[#6E1414]">
            {STORE_CONTACT.established} · {STORE_CONTACT.teluguName}
          </p>
          <h2 className="font-display mt-3 text-[clamp(2.25rem,3.8vw,3.35rem)] font-medium leading-[1.04] tracking-[-0.025em] text-[#161210]">
            A to Z Pooja Essentials Under One Roof
          </h2>
          <p className="mt-5 text-[1rem] leading-relaxed text-[#57504B]">
            From daily homam samagri and Ramraj dhotis to heirloom brassware and Tanjore paintings,
            we serve families and temples across Hyderabad at honest retail and wholesale prices.
          </p>
        </div>

        {/* Right 2 Columns — Tall Editorial Photography */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-8">
          <div className="heritage-reveal overflow-hidden rounded-2xl bg-[#F5F4F0]">
            <img
              src="/images/story-shelves.jpg"
              alt="Brass lamps, copper vessels, and Ramraj dhotis on teakwood shelves"
              className="heritage-img aspect-[3/4] w-full object-cover will-change-transform"
              loading="lazy"
            />
          </div>
          <div className="heritage-reveal overflow-hidden rounded-2xl bg-[#F5F4F0] sm:mt-10">
            <img
              src="/images/story-ritual.jpg"
              alt="Traditional brass pooja thali with kumkum, haldi, sandalwood, and bell"
              className="heritage-img aspect-[3/4] w-full object-cover will-change-transform"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
