import React from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import ParticleField from '../Fx/ParticleField';
import Reveal from '../Fx/Reveal';
import empresa, { waLink } from '../../config/empresa';

/** FinalCta - Cierre oscuro con partículas antes del pie de página. */
export default function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-tevesat-ink px-5 py-28 text-center text-white sm:px-8 sm:py-36">
      <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-tevesat-primary/50 blur-[150px]" />
      <ParticleField className="-z-10" density={12000} />

      <Reveal className="mx-auto max-w-3xl">
        <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          El mundo está a <span className="text-gradient-brand">un mensaje</span> de distancia.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">
          Escríbenos y te ayudamos a elegir o diseñar la solución ideal para tu hogar, negocio o empresa.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={waLink('Hola, quiero información para contratar internet.')}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-tevesat-glow px-8 py-4 font-bold text-tevesat-ink shadow-[0_0_40px_-8px_rgba(95,208,226,0.7)] transition-colors hover:bg-white"
          >
            Escríbenos por WhatsApp
            <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href={empresa.telefonoHref}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-8 py-4 font-semibold backdrop-blur transition-colors hover:bg-white/10"
          >
            <Phone size={18} />
            {empresa.telefono}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
