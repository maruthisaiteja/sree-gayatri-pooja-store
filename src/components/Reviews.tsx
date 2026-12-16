import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Star } from '@phosphor-icons/react';
import { REVIEWS } from '../data/storeData';

gsap.registerPlugin(ScrollTrigger);

export function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.from('.review-card', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="border-t border-[rgba(22,18,16,0.08)] bg-[#FFFFFF] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[0.875rem] font-semibold tracking-wide text-[#6E1414]">
              Trusted Across Hyderabad
            </p>
            <h2 className="font-display mt-2 text-[clamp(2.25rem,3.6vw,3.1rem)] font-medium leading-[1.05] tracking-[-0.025em] text-[#161210]">
              Customer Reviews
            </h2>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-[#F5F4F0] px-4 py-2 text-[0.875rem] font-medium text-[#161210]">
            <Star size={16} weight="fill" className="text-[#C89B3C]" />
            <span className="tabular-nums font-semibold">5.0</span>
            <span className="text-[#57504B]">Old Shop · 1,450+ KPHB Reviews</span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="review-card flex flex-col justify-between rounded-2xl bg-[#F5F4F0] p-7 md:p-8"
            >
              <div>
                <div className="flex items-center gap-1 text-[#C89B3C]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} weight="fill" />
                  ))}
                </div>
                <p className="mt-5 text-[1rem] leading-relaxed text-[#161210]">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-7 border-t border-[rgba(22,18,16,0.08)] pt-4">
                <p className="text-[0.9375rem] font-semibold text-[#161210]">{review.author}</p>
                <p className="text-[0.875rem] text-[#57504B]">{review.badge}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
