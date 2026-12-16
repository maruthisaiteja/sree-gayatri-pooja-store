import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { COLLECTIONS, STORE_CONTACT } from '../data/storeData';

gsap.registerPlugin(ScrollTrigger);

export function Collections() {
  const [activeId, setActiveId] = useState(COLLECTIONS[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  const activeItem = COLLECTIONS.find((c) => c.id === activeId) ?? COLLECTIONS[0];

  useEffect(() => {
    COLLECTIONS.forEach((item) => {
      const img = new Image();
      img.src = item.image;
    });
  }, []);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.from('.collection-row', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="bg-[#F5F4F0] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[rgba(22,18,16,0.12)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[0.875rem] font-semibold tracking-wide text-[#6E1414]">
              Six Sacred Collections
            </p>
            <h2 className="font-display mt-2 text-[clamp(2.25rem,3.8vw,3.35rem)] font-medium leading-[1.04] tracking-[-0.025em] text-[#161210]">
              Curated for Daily &amp; Festive Worship
            </h2>
          </div>
          <p className="max-w-sm text-[0.9375rem] text-[#57504B]">
            Select any category to preview our in-store range, or message us directly on WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Hairline Row Index (anmmasterlib hovers #3) */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="divide-y divide-[rgba(22,18,16,0.12)] border-b border-[rgba(22,18,16,0.12)]">
              {COLLECTIONS.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    className={`collection-row group -mx-3 flex w-[calc(100%+1.5rem)] cursor-pointer items-center justify-between gap-4 rounded-xl px-3 py-6 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#6E1414] focus-visible:outline-offset-2 ${
                      isActive ? 'text-[#161210]' : 'text-[#57504B] hover:text-[#161210]'
                    }`}
                  >
                    <div className="flex items-baseline gap-5 md:gap-7">
                      <span
                        className={`tabular-nums text-[0.875rem] font-semibold transition-colors ${
                          isActive ? 'text-[#6E1414]' : 'text-[#57504B]/60'
                        }`}
                      >
                        {item.index}
                      </span>
                      <div>
                        <h3 className="font-display text-[1.75rem] font-medium leading-tight tracking-[-0.015em] md:text-[2.1rem]">
                          {item.title}
                        </h3>
                        <p
                          className={`mt-1 text-[0.9375rem] transition-all duration-300 ${
                            isActive ? 'text-[#57504B] opacity-100' : 'text-[#57504B]/75'
                          }`}
                        >
                          {item.items}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'border-[#6E1414] bg-[#6E1414] text-[#FFFFFF]'
                          : 'border-[rgba(22,18,16,0.16)] text-[#161210] group-hover:border-[#161210]'
                      }`}
                    >
                      <ArrowUpRight size={18} weight="regular" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Master-Detail Preview (top on mobile so taps update in view) */}
          <div className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-2xl bg-[#120E0C]">
              <img
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.title}
                className="crosshair-reveal aspect-[4/5] w-full object-cover"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#120E0C]/95 via-[#120E0C]/75 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="text-[0.875rem] font-medium text-[#C89B3C]">
                  {activeItem.index} · {activeItem.subtitle}
                </p>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <p className="font-display text-2xl font-medium text-[#FFFFFF]">
                    {activeItem.title}
                  </p>
                  <a
                    href={STORE_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-full bg-[#FFFFFF] px-4 py-2 text-[0.8125rem] font-semibold text-[#120E0C] transition-colors hover:bg-[#C89B3C]"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
