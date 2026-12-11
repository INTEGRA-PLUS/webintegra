import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link } from '@inertiajs/react';
import empresa from '../../config/empresa';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Los links con hash (#) navegan a anclas dentro del Home, por eso usan <a>;
  // el resto son rutas Inertia y usan <Link> para navegación SPA sin recarga.
  const navLinks = [
    { label: 'Inicio', href: '/' },
    { label: 'Planes', href: '/planes' },
    { label: 'Speedtest', href: '/speedtest' },
    { label: 'Nosotros', href: '/#quienes-somos', anchor: true },
    { label: 'PQRS', href: '/pqrs' },
    { label: 'Normatividad', href: '/normatividad' },
    { label: 'Documentos', href: '/documentos' },
    { label: 'Contacto', href: '/#contacto', anchor: true },
  ];

  // Servicios empresariales de la plantilla (páginas en /servicios/*). Belcom no
  // los ofrece por ahora: con la lista vacía el menú "Servicios" no se muestra.
  // Para activarlos, agregar aquí { label, href }.
  const services = [];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center h-20 transition-all duration-500 rounded-3xl px-8 border ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-2xl border-gray-100 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]'
            : 'bg-white/60 backdrop-blur-md border-gray-100/80'
        }`}>
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex shrink-0 items-center gap-3 group">
              <div className="flex items-center justify-center rounded-xl bg-white p-1.5">
                <img
                  src="/images/empresa/logo.png"
                  alt={import.meta.env.VITE_NOMBRE_EMPRESA}
                  className="h-10 md:h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden xl:flex items-center space-x-6 2xl:space-x-8">
            {navLinks.map((link) => {
              const LinkTag = link.anchor ? 'a' : Link;
              return (
                <LinkTag
                  key={link.label}
                  href={link.href}
                  className="whitespace-nowrap text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-tevesat-primary transition-all duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-2 left-0 w-0 h-1 bg-tevesat-primary transition-all duration-300 group-hover:w-full rounded-full"></span>
                </LinkTag>
              );
            })}

            {/* Services Dropdown */}
            {services.length > 0 && (
            <div
              className="relative group"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-tevesat-primary transition-all duration-300">
                Servicios
                <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>

              <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 bg-white border border-gray-100 rounded-2xl p-4 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.25)] transition-all duration-300 ${isServicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'}`}>
                <div className="grid gap-2">
                  {services.map((service) => (
                    <Link
                      key={service.label}
                      href={service.href}
                      className="block px-4 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:bg-tevesat-primary hover:text-white transition-all"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            )}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden xl:flex shrink-0">
            <a href={empresa.whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-tevesat-primary text-white border-2 border-transparent px-8 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-transparent hover:border-tevesat-primary hover:text-tevesat-primary transition-all duration-500 transform hover:scale-105 shadow-[0_10px_30px_rgba(30,79,99,0.3)]">
              Contratar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-tevesat-tertiary-dark"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="xl:hidden mt-2 bg-white/95 backdrop-blur-lg rounded-2xl border border-gray-100 p-4 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.25)] max-h-[80vh] overflow-y-auto">
            <div className="space-y-1">
              {navLinks.map((link) => {
                const LinkTag = link.anchor ? 'a' : Link;
                return (
                  <LinkTag
                    key={link.label}
                    href={link.href}
                    className="block px-4 py-3 rounded-xl text-sm font-bold text-tevesat-tertiary-dark hover:bg-tevesat-primary hover:text-white transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </LinkTag>
                );
              })}

              {services.length > 0 && (
              <div className="border-t border-gray-100 my-2 pt-2">
                <span className="block px-4 py-2 text-[10px] font-black uppercase tracking-widest text-gray-400">Servicios</span>
                {services.map((service) => (
                  <Link
                    key={service.label}
                    href={service.href}
                    className="block px-4 py-3 rounded-xl text-sm font-bold text-tevesat-tertiary-dark hover:bg-tevesat-primary hover:text-white transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
              )}

              <a href={empresa.whatsappUrl} target="_blank" rel="noopener noreferrer" className="block text-center w-full mt-4 bg-tevesat-primary text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-tevesat-primary-light transition shadow-lg shadow-tevesat-primary/20">
                Contratar
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
