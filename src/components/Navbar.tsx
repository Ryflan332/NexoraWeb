import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/content';

interface NavbarProps {
  onOpenConsult: (presetPackage?: string) => void;
}

export function Navbar({ onOpenConsult }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DFD5] bg-[#F5F2EB]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142634] rounded-lg"
        >
          <img
            src="/images/logo.png"
            alt="Logo Nexora Web"
            className="h-8 w-auto object-contain sm:h-9 rounded-md"
          />
          <span className="text-[17px] font-bold tracking-tight text-[#142634] sm:text-lg">
            Nexora Web
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#3A4650] transition-colors hover:text-[#142634]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenConsult()}
            className="inline-flex items-center justify-center rounded-lg bg-[#142634] px-3.5 py-2 text-xs font-semibold text-[#FBF9F5] shadow-xs transition-all hover:bg-[#1E364A] active:scale-[0.98] sm:px-4 sm:py-2.5 sm:text-sm cursor-pointer"
          >
            Konsultasi Gratis
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DFD5] bg-[#FBF9F5] text-[#142634] transition-colors hover:bg-[#EDE8DE] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E5DFD5] bg-[#FBF9F5] px-4 py-4 shadow-lg md:hidden">
          <nav aria-label="Navigasi mobile" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#3A4650] transition-colors hover:bg-[#F5F2EB] hover:text-[#142634]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
