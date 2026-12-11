import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { waLink } from '../../config/empresa';

/**
 * PlanCard - Tarjeta de plan (inicio y /planes).
 *
 * El plan `popular` se invierte a fondo oscuro con brillo cian. La barra de
 * velocidad es relativa al plan más rápido (`maxSpeed`), solo como guía visual.
 * El botón abre WhatsApp con el nombre del plan ya escrito.
 *
 * @param {Object} plan     ver estructura en ./data/plans.js
 * @param {number} maxSpeed velocidad del plan más rápido
 */
export default function PlanCard({ plan, maxSpeed }) {
  const dark = plan.popular;
  const pct = Math.round((Number(plan.speed) / maxSpeed) * 100);

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-8 transition-all duration-500 hover:-translate-y-1.5 ${
        dark
          ? 'border-tevesat-glow/30 bg-tevesat-ink text-white shadow-[0_30px_80px_-30px_rgba(6,26,34,0.9)]'
          : 'border-gray-200 bg-white text-tevesat-ink hover:border-tevesat-primary/30 hover:shadow-[0_30px_70px_-35px_rgba(30,79,99,0.45)]'
      }`}
    >
      {dark && (
        <>
          <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-tevesat-glow/20 blur-3xl" />
        </>
      )}

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">{plan.name}</h3>
          <p className={`mt-1 text-sm ${dark ? 'text-white/55' : 'text-gray-500'}`}>{plan.tagline}</p>
        </div>
        {dark && (
          <span className="rounded-full bg-tevesat-glow px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-tevesat-ink">
            Más elegido
          </span>
        )}
      </div>

      {/* Velocidad */}
      <div className="relative mt-8 flex items-baseline gap-2">
        <span className="text-7xl font-semibold leading-none tracking-tighter">{plan.speed}</span>
        <span className={`text-lg font-medium ${dark ? 'text-tevesat-glow' : 'text-tevesat-primary'}`}>Mb</span>
      </div>
      <div className={`relative mt-5 h-1.5 w-full overflow-hidden rounded-full ${dark ? 'bg-white/10' : 'bg-gray-100'}`}>
        <div
          className={`h-full rounded-full transition-all duration-1000 group-hover:brightness-125 ${dark ? 'bg-tevesat-glow' : 'bg-tevesat-primary'}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Precio */}
      <div className="relative mt-8">
        <span className="text-4xl font-semibold tracking-tight">${plan.price}</span>
        <span className={`ml-1 text-sm ${dark ? 'text-white/50' : 'text-gray-500'}`}>{plan.period}</span>
      </div>

      <ul className="relative mt-8 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className={`flex items-center gap-3 text-sm ${dark ? 'text-white/75' : 'text-gray-600'}`}>
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${dark ? 'bg-tevesat-glow/15 text-tevesat-glow' : 'bg-tevesat-primary/10 text-tevesat-primary'}`}>
              <Check size={12} strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <a
        href={waLink(`Hola, me interesa el ${plan.name} de ${plan.speed} Mb.`)}
        target="_blank"
        rel="noopener noreferrer"
        className={`relative mt-10 inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-bold transition-all ${
          dark
            ? 'bg-tevesat-glow text-tevesat-ink hover:bg-white'
            : 'bg-tevesat-ink text-white hover:bg-tevesat-primary'
        }`}
      >
        Lo quiero
        <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </article>
  );
}
