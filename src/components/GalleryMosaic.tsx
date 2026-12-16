import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export function GalleryMosaic() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.from('.mosaic-tile', {
        y: 32,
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
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="bg-[#FFFFFF] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Clean 2-row asymmetric 4-photo mosaic (ssmpoojastores.in rhythm, zero text bloat) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="mosaic-tile overflow-hidden rounded-2xl bg-[#F5F4F0] md:col-span-8">
            <img
              src="/images/mosaic-wide-1.jpg"
              alt="Inside Sri Gayatri Pooja Stores KPHB emporium"
              className="aspect-[16/9] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              loading="lazy"
            />
          </div>
          <div className="mosaic-tile overflow-hidden rounded-2xl bg-[#F5F4F0] md:col-span-4">
            <img
              src="/images/collection-brass.jpg"
              alt="Handcrafted brass oil lamps and temple idols"
              className="aspect-square h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              loading="lazy"
            />
          </div>

          <div className="mosaic-tile overflow-hidden rounded-2xl bg-[#F5F4F0] md:col-span-4">
            <img
              src="/images/collection-silver.jpg"
              alt="German silver pooja thalis and festive return gifts"
              className="aspect-square h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              loading="lazy"
            />
          </div>
          <div className="mosaic-tile overflow-hidden rounded-2xl bg-[#F5F4F0] md:col-span-8">
            <img
              src="/images/mosaic-wide-2.jpg"
              alt="Carved wooden pooja room mandir with brass lamps and Tanjore art"
              className="aspect-[16/9] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
