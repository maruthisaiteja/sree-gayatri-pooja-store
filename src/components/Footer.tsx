import {
  InstagramLogo,
  YoutubeLogo,
  FacebookLogo,
  Phone,
  MapPin,
  Clock,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { BRANCHES, STORE_CONTACT } from '../data/storeData';

export function Footer() {
  return (
    <footer
      id="visit"
      className="texture-grain relative overflow-hidden bg-[#6E1414] text-[#FFFFFF]"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-[2.25rem] font-medium leading-tight tracking-[-0.02em]">
              {STORE_CONTACT.brandFull}
            </h2>
            <p className="mt-2 text-[0.9375rem] text-[#FFFFFF]/80">
              {STORE_CONTACT.teluguName} · {STORE_CONTACT.established}
            </p>
            <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed text-[#FFFFFF]/75">
              Retail &amp; wholesale pooja samagri, brassware, Tanjore art, and marriage essentials
              in KPHB, Hyderabad.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={STORE_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-5 py-2.5 text-[0.875rem] font-semibold text-[#6E1414] transition-colors hover:bg-[#C89B3C] hover:text-[#120E0C]"
              >
                <WhatsappLogo size={18} weight="regular" />
                <span>WhatsApp Order</span>
              </a>
              <a
                href={STORE_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/25 px-5 py-2.5 text-[0.875rem] font-medium text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/10"
              >
                <Phone size={16} weight="regular" />
                <span className="tabular-nums">{STORE_CONTACT.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-7 flex items-center gap-4">
              <a
                href={STORE_CONTACT.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/20 text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#6E1414]"
              >
                <InstagramLogo size={18} />
              </a>
              <a
                href={STORE_CONTACT.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/20 text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#6E1414]"
              >
                <YoutubeLogo size={18} />
              </a>
              <a
                href={STORE_CONTACT.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/20 text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#6E1414]"
              >
                <FacebookLogo size={18} />
              </a>
            </div>
          </div>

          {/* 3 Hyderabad Locations */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            {BRANCHES.map((branch) => (
              <div
                key={branch.name}
                className="flex flex-col justify-between border-t border-[#FFFFFF]/20 pt-5"
              >
                <div>
                  <p className="text-[0.8125rem] font-medium text-[#C89B3C]">{branch.tag}</p>
                  <h3 className="font-display mt-1 text-xl font-medium text-[#FFFFFF]">
                    {branch.name}
                  </h3>
                  <p className="mt-3 flex items-start gap-2 text-[0.875rem] leading-relaxed text-[#FFFFFF]/80">
                    <MapPin size={16} className="mt-1 shrink-0 text-[#C89B3C]" />
                    <span>{branch.address}</span>
                  </p>
                </div>

                <div className="mt-5 space-y-1.5 text-[0.875rem] text-[#FFFFFF]/75">
                  <p className="flex items-center gap-2">
                    <Clock size={15} className="shrink-0 text-[#C89B3C]" />
                    <span>{branch.hours}</span>
                  </p>
                  <p className="tabular-nums">{branch.phone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#FFFFFF]/15 pt-8 text-[0.875rem] text-[#FFFFFF]/65 sm:flex-row">
          <p>© {new Date().getFullYear()} {STORE_CONTACT.brandFull}. All rights reserved.</p>
          <p>{STORE_CONTACT.email}</p>
        </div>
      </div>
    </footer>
  );
}
