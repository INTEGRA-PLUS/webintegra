import React from 'react';
import { Link } from '@inertiajs/react';
import { Facebook, Instagram, Phone, Mail, MapPin, CreditCard, UserRound } from 'lucide-react';
import empresa from '../../config/empresa';

/**
 * Footer - Pie de página oscuro, común a todas las páginas. Incluye el botón
 * flotante de WhatsApp para que esté en todo el sitio.
 */
const COLUMNAS = [
  {
    titulo: 'Servicio',
    links: [
      { label: 'Planes', href: '/planes' },
      { label: 'Cobertura', href: '/#cobertura', anchor: true },
      { label: 'Test de velocidad', href: '/speedtest' },
      { label: 'Nosotros', href: '/#nosotros', anchor: true },
    ],
  },
  {
    titulo: 'Usuarios',
    links: [
      { label: 'PQRS', href: '/pqrs' },
      { label: 'Normatividad', href: '/normatividad' },
      { label: 'Derechos del usuario', href: '/normatividad#pqr', anchor: true },
      { label: 'Protección de menores', href: '/normatividad#menores', anchor: true },
      { label: 'Datos personales', href: '/normatividad#datos', anchor: true },
      { label: 'Documentos', href: '/documentos' },
    ],
  },
];

const TiktokIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
  </svg>
);

const XIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const WhatsappIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();
  const redes = [
    { Icon: Facebook, href: empresa.redes.facebook, label: 'Facebook' },
    { Icon: Instagram, href: empresa.redes.instagram, label: 'Instagram' },
    { Icon: TiktokIcon, href: empresa.redes.tiktok, label: 'TikTok' },
    { Icon: XIcon, href: empresa.redes.x, label: 'X' },
  ];

  return (
    <>
      <footer className="relative overflow-hidden border-t border-white/10 bg-tevesat-ink text-white">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-12">
          {/* Marca */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex rounded-xl bg-white px-3 py-2">
              <img src="/images/empresa/logo.png" alt={import.meta.env.VITE_NOMBRE_EMPRESA} className="h-10 w-auto" />
            </Link>
            <p className="mt-6 max-w-xs leading-relaxed text-white/55">
              Internet por fibra óptica, radioenlace y TV digital sin fronteras: conectamos hogares, fincas y empresas en zonas urbanas y rurales.
            </p>
            <div className="mt-6 flex gap-2">
              {redes.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white/60 transition-colors hover:border-tevesat-glow/50 hover:text-tevesat-glow"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Enlaces */}
          {COLUMNAS.map((col) => (
            <div key={col.titulo} className="md:col-span-2">
              <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-tevesat-glow">{col.titulo}</h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => {
                  const Tag = l.anchor ? 'a' : Link;
                  return (
                    <li key={l.label}>
                      <Tag href={l.href} className="text-white/60 transition-colors hover:text-white">
                        {l.label}
                      </Tag>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {/* Contacto */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-tevesat-glow">Contacto</h4>
            <ul className="mt-5 space-y-4 text-white/70">
              <li>
                <a href={empresa.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
                  <WhatsappIcon className="h-5 w-5 text-tevesat-glow" />
                  {empresa.whatsapp} · WhatsApp
                </a>
              </li>
              <li>
                <a href={empresa.telefonoHref} className="flex items-center gap-3 hover:text-white">
                  <Phone size={18} className="text-tevesat-glow" />
                  {empresa.telefono}
                </a>
              </li>
              <li>
                <a href={`mailto:${empresa.correo}`} className="flex items-center gap-3 break-all hover:text-white">
                  <Mail size={18} className="shrink-0 text-tevesat-glow" />
                  {empresa.correo}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-tevesat-glow" />
                {empresa.direccion}
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={empresa.portalPagos} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-tevesat-glow px-4 py-2.5 text-sm font-bold text-tevesat-ink transition-colors hover:bg-white">
                <CreditCard size={16} />
                Pagar factura
              </a>
              <a href={empresa.portalClientes} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:border-white/40 hover:text-white">
                <UserRound size={16} />
                Portal de clientes
              </a>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-white/40 sm:px-8 md:flex-row md:items-center md:justify-between">
            <p>© {year} {import.meta.env.VITE_NOMBRE_EMPRESA}. Todos los derechos reservados.</p>
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <span>Accesibilidad:</span>
              <a href="https://www.convertic.gov.co/641/w3-channel.html" target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-white hover:underline">ConverTIC</a>
              <a href="https://www.signosenred.gov.co/" target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-white hover:underline">Signos en Red</a>
              <a href="https://www.teprotejo.org/" target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-white hover:underline">Denuncia abuso infantil: Te Protejo</a>
            </p>
            <p>{empresa.razonSocial} · NIT {empresa.nit}</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp flotante */}
      <a
        href={empresa.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)] transition-transform hover:scale-110 sm:bottom-8 sm:right-8"
      >
        <span className="absolute inset-0 animate-ping-slow rounded-full bg-[#25D366] opacity-30" />
        <WhatsappIcon className="relative h-7 w-7" />
      </a>
    </>
  );
}
