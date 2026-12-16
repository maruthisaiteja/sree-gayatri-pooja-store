import { useEffect, useState } from 'react';
import { WhatsappLogo } from '@phosphor-icons/react';
import { STORE_CONTACT } from '../data/storeData';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const NAV_LINKS = [
  { label: 'About', target: 'heritage' },
  { label: 'Collections', target: 'collections' },
  { label: 'Gallery', target: 'gallery' },
  { label: 'Visit', target: 'visit' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[rgba(22,18,16,0.08)] py-3.5 text-[#161210]'
          : 'bg-transparent py-5 text-[#FFFFFF]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="font-display text-2xl md:text-[1.75rem] font-semibold tracking-[-0.02em] transition-opacity hover:opacity-80"
        >
          {STORE_CONTACT.brandName}
        </a>

        <nav className="hidden md:flex items-center gap-8 text-[0.9375rem] font-medium">
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.target);
              }}
              className="relative py-1 transition-opacity hover:opacity-70"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={STORE_CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.875rem] font-medium transition-all duration-300 ${
            scrolled
              ? 'bg-[#6E1414] text-[#FFFFFF] hover:bg-[#540E0E]'
              : 'bg-[#FFFFFF]/12 text-[#FFFFFF] border border-[#FFFFFF]/25 backdrop-blur-sm hover:bg-[#FFFFFF] hover:text-[#120E0C]'
          }`}
        >
          <WhatsappLogo size={18} weight="regular" />
          <span className="tabular-nums">{STORE_CONTACT.phoneDisplay}</span>
        </a>
      </div>
    </header>
  );
}
