import React from 'react';
import Reveal from '../Fx/Reveal';

/**
 * SectionTitle - Encabezado común de sección: etiqueta, título y texto.
 * @param {boolean} dark Para secciones con fondo oscuro.
 */
export default function SectionTitle({ eyebrow, title, text, dark = false, center = false }) {
  return (
    <Reveal className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] ${dark ? 'text-tevesat-glow' : 'text-tevesat-primary'}`}>
        <span className={`h-px w-6 ${dark ? 'bg-tevesat-glow' : 'bg-tevesat-primary'}`} />
        {eyebrow}
      </span>
      <h2 className={`mt-4 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl ${dark ? 'text-white' : 'text-tevesat-ink'}`}>
        {title}
      </h2>
      {text && <p className={`mt-5 text-lg leading-relaxed ${dark ? 'text-white/60' : 'text-gray-500'}`}>{text}</p>}
    </Reveal>
  );
}
