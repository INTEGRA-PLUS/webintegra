import React, { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import empresa, { waLink } from '../../config/empresa';

/**
 * Navbar - Barra flotante tipo "cápsula" de vidrio oscuro.
 *
 * Es la misma en todas las páginas: sobre el hero oscuro queda casi
 * transparente y al hacer scroll se vuelve vidrio con borde. Desde 1024 px
 * muestra los enlaces; por debajo, menú desplegable.
 */
const NAV_LINKS = [
  { label: 'Planes', href: '/planes' },
  { label: 'Cobertura', href: '/#cobertura', anchor: true },
  { label: 'Nosotros', href: '/#nosotros', anchor: true },
  { label: 'Test de velocidad', href: '/speedtest' },
  { label: 'PQRS', href: '/pqrs' },
  { label: 'Normatividad', href: '/normatividad' },
];

// Los enlaces con # van a secciones del inicio: <a> normal. El resto, <Link> de Inertia.
function NavItem({ link, className, onClick }) {
  const Tag = link.anchor ? 'a' : Link;
  return (
    <Tag href={link.href} className={className} onClick={onClick}>
      {link.label}
    </Tag>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Solo el inicio tiene hero oscuro: en las demás páginas la barra es sólida desde el principio.
  const { url } = usePage();
  const overHero = url === '/' || url.startsWith('/#') || url.startsWith('/?');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-500 sm:px-6 ${
          scrolled || open || !overHero
            ? 'border-white/10 bg-tevesat-ink/80 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl'
            : 'border-white/5 bg-tevesat-ink/30 backdrop-blur-md'
        }`}
        aria-label="Principal"
      >
        {/* Logo: el PNG es oscuro, va sobre una placa blanca */}
        <Link href="/" className="flex shrink-0 items-center rounded-xl bg-white px-3 py-1.5 transition-transform hover:scale-[1.03]">
          <img src="/images/empresa/logo.png" alt={import.meta.env.VITE_NOMBRE_EMPRESA} className="h-8 w-auto sm:h-9" />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavItem
              key={link.label}
              link={link}
              className="whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={waLink('Hola, quiero contratar internet con Belcom it.')}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-1.5 rounded-xl bg-tevesat-glow px-4 py-2.5 text-sm font-bold text-tevesat-ink transition-all hover:bg-white sm:inline-flex"
          >
            Contratar
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-xl p-2 text-white/80 hover:bg-white/5 hover:text-white lg:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/10 bg-tevesat-ink/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
          {NAV_LINKS.map((link) => (
            <NavItem
              key={link.label}
              link={link}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-base font-medium text-white/80 hover:bg-white/5 hover:text-white"
            />
          ))}
          <a
            href={empresa.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block rounded-xl bg-tevesat-glow px-4 py-3 text-center font-bold text-tevesat-ink"
          >
            Contratar por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
