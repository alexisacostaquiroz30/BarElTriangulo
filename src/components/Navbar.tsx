import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#carta', label: 'La Carta' },
    { href: '#ubicacion', label: 'El Bar y Terraza' },
    { href: '#resenas', label: 'Reseñas' },
    { href: '#horarios', label: 'Horarios' },
  ];

  function handleNavClick() {
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 bg-[#16100D]/95 backdrop-blur-md border-b border-white/10 text-[#FAF6EE]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#inicio"
          className="font-display text-xl font-bold tracking-tight text-[#FAF6EE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C] rounded-sm"
        >
          BARELTRIANGULO
        </a>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D9CFC1]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="hover:text-[#F5C56B] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservas"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#9E2A2B] hover:bg-[#822021] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
          >
            Reservar mesa
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-[#FAF6EE] hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-white/10 bg-[#16100D] px-4 py-4 space-y-1"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="block py-2.5 px-3 text-base font-medium text-[#FAF6EE] rounded-lg hover:bg-white/10 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#reservas"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full py-3 px-4 text-sm font-semibold text-white bg-[#9E2A2B] hover:bg-[#822021] rounded-lg transition-colors"
            >
              Reservar mesa
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
