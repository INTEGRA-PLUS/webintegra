import React from 'react';
import ParticleField from '../Fx/ParticleField';

/**
 * PageHeader - Encabezado oscuro común de las páginas internas (Planes, PQRS,
 * Normatividad, Documentos, Test de velocidad), con la misma red de
 * partículas del inicio para que todo el sitio se sienta de una pieza.
 */
export default function PageHeader({ icon: Icon, eyebrow, title, text, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-tevesat-ink px-5 pb-20 pt-36 text-white sm:px-8 sm:pt-44">
      <div className="bg-grid-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-tevesat-primary/45 blur-[140px]" />
      <ParticleField className="-z-10" density={14000} />

      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-tevesat-glow backdrop-blur">
          {Icon && <Icon size={14} />}
          {eyebrow}
        </span>
        <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{title}</h1>
        {text && <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60">{text}</p>}
        {children}
      </div>
    </section>
  );
}
