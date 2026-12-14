import React from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight, MapPin, CreditCard, UserRound } from 'lucide-react';
import ParticleField from '../Fx/ParticleField';
import Globe from '../Fx/Globe';
import empresa from '../../config/empresa';
import { PLAN_GROUPS } from '../Plans/data/plans';

/**
 * Hero - Portada oscura: red de partículas de fondo y globo 3D con las
 * conexiones de Belcom hacia el mundo. Incluye el acceso rápido para quien ya
 * es cliente (pagar la factura y portal de clientes de Integra).
 */
// Precio más bajo de internet (fibra y radio; la TV es un servicio aparte).
const desdeInternet = Math.min(
  ...[...PLAN_GROUPS.fibra.plans, ...PLAN_GROUPS.radio.plans].map((p) => Number(p.price.replace(/\./g, ''))),
);

export default function Hero() {

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-tevesat-ink pt-28 text-white sm:pt-32 lg:pt-40">
      {/* Fondo: rejilla, brillos y partículas */}
      <div className="bg-grid-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute -left-40 top-20 -z-10 h-[520px] w-[520px] rounded-full bg-tevesat-primary/40 blur-[140px]" />
      <div className="absolute -right-20 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-tevesat-glow/10 blur-[140px]" />
      <ParticleField className="-z-10" />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:pb-24">
        {/* Texto */}
        <div className="lg:col-span-6">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur animate-fadeIn">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-tevesat-glow opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-tevesat-glow" />
            </span>
            Conectamos tu mundo, facilitamos tu vida.
          </div>

          <h1 className="text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl animate-fadeIn">
            Acercando <br />
            <span className="text-gradient-brand">al mundo.</span>
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/60 animate-fadeIn" style={{ animationDelay: '120ms' }}>
            Fibra óptica, radioenlace y TV digital para hogares y empresas, con cobertura regional
            y despliegue a medida en cualquier ciudad o zona rural.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row animate-fadeIn" style={{ animationDelay: '220ms' }}>
            <Link
              href="/planes"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-tevesat-glow px-7 py-4 font-bold text-tevesat-ink shadow-[0_0_40px_-8px_rgba(95,208,226,0.7)] transition-all hover:bg-white"
            >
              Ver planes
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#cobertura"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10"
            >
              <MapPin size={18} />
              ¿Tengo cobertura?
            </a>
          </div>

          {/* Acceso para clientes */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm animate-fadeIn" style={{ animationDelay: '270ms' }}>
            <span className="text-white/45">¿Ya eres cliente?</span>
            <a
              href={empresa.portalPagos}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-tevesat-glow/30 bg-tevesat-glow/10 px-4 py-2 font-semibold text-tevesat-glow transition-colors hover:bg-tevesat-glow hover:text-tevesat-ink"
            >
              <CreditCard size={16} />
              Pagar factura
              <ArrowUpRight size={14} className="opacity-60" />
            </a>
            <a
              href={empresa.portalClientes}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 font-semibold text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              <UserRound size={16} />
              Portal de clientes
              <ArrowUpRight size={14} className="opacity-60" />
            </a>
          </div>

          {/* Datos rápidos */}
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8 animate-fadeIn" style={{ animationDelay: '320ms' }}>
            <div>
              <dt className="text-xs uppercase tracking-widest text-white/40">Municipios</dt>
              <dd className="mt-1 text-3xl font-semibold">{empresa.cobertura.length}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-white/40">Internet desde</dt>
              <dd className="mt-1 text-3xl font-semibold">${desdeInternet / 1000}<span className="text-lg text-white/50">mil</span></dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-white/40">Redes</dt>
              <dd className="mt-1 text-3xl font-semibold">Fibra<span className="block text-lg text-white/50 sm:inline"> y radio</span></dd>
            </div>
          </dl>
        </div>

        {/* Globo */}
        <div className="relative lg:col-span-6">
          <div className="absolute inset-[12%] rounded-full bg-tevesat-glow/10 blur-3xl" />
          <div className="absolute inset-[4%] animate-spin-slow rounded-full border border-dashed border-white/10" />
          <Globe className="mx-auto max-w-[620px]" />
        </div>
      </div>

      {/* Cinta con los municipios */}
      <div className="relative border-y border-white/10 bg-white/[0.02] py-5">
        <div className="flex w-max animate-marquee gap-12 pr-12 text-sm font-medium uppercase tracking-[0.3em] text-white/50">
          {[...empresa.cobertura, ...empresa.cobertura, ...empresa.cobertura, ...empresa.cobertura].map((m, i) => (
            <span key={i} className="flex items-center gap-12">
              {empresa.etiqueta(m)}
              <span className="h-1.5 w-1.5 rounded-full bg-tevesat-glow/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
