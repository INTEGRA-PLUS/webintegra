import React, { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Menu, X, ArrowUpRight, CreditCard, UserRound } from 'lucide-react';
import empresa, { waLink } from '../../config/empresa';

/**
 * Navbar - Barra flotante tipo "cápsula" de vidrio oscuro.
 *
 * Es la misma en todas las páginas: sobre el hero oscuro queda casi
 * transparente y al hacer scroll se vuelve vidrio con borde. Desde 1024 px
 * muestra los enlaces; por debajo, menú desplegable.
 *
 * Encima va una franja para clientes (línea de WhatsApp, portal de clientes y
 * pago de factura de Integra) que se recoge al hacer scroll.
 */

// Icono de WhatsApp (lucide no lo trae).
function WhatsAppIcon({ size = 14 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44a9.4 9.4 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44zm8.04-17.48A11.3 11.3 0 0 0 12.05.69C5.78.69.68 5.79.68 12.05c0 2 .52 3.96 1.52 5.68L.58 23.62l6.03-1.58a11.33 11.33 0 0 0 5.43 1.38h.01c6.26 0 11.36-5.1 11.36-11.37 0-3.04-1.18-5.89-3.32-8.03z" />
    </svg>
  );
}

const CLIENT_LINKS = [
  { label: 'Portal de clientes', href: empresa.portalClientes, icon: UserRound },
  { label: 'Pagar factura', href: empresa.portalPagos, icon: CreditCard },
];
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
      {/* Franja para clientes (escritorio). Se recoge al hacer scroll. */}
      <div
        className={`mx-auto hidden max-w-7xl items-center justify-between overflow-hidden px-2 text-xs text-white/60 transition-all duration-500 lg:flex ${
          scrolled ? 'max-h-0 pb-0 opacity-0' : 'max-h-10 pb-2.5 opacity-100'
        }`}
      >
        <a href={empresa.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
          <span className="text-[#25D366]"><WhatsAppIcon /></span>
          Línea de atención WhatsApp <strong className="font-semibold text-white">{empresa.whatsapp}</strong>
        </a>
        <div className="flex items-center gap-5">
          {CLIENT_LINKS.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium hover:text-tevesat-glow">
              <l.icon size={14} />
              {l.label}
              <ArrowUpRight size={12} className="opacity-60" />
            </a>
          ))}
        </div>
      </div>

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
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
            {CLIENT_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-3 text-sm font-semibold text-white/85"
              >
                <l.icon size={16} />
                {l.label}
              </a>
            ))}
          </div>
          <a
            href={empresa.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-tevesat-glow px-4 py-3 text-center font-bold text-tevesat-ink"
          >
            <WhatsAppIcon size={18} />
            WhatsApp {empresa.whatsapp}
          </a>
        </div>
      )}
    </header>
  );
}
