import React from 'react';
import { Link } from '@inertiajs/react';
import { Gauge, ArrowRight } from 'lucide-react';
import Reveal from '../Fx/Reveal';

/** SpeedBand - Invitación al test de velocidad, con un velocímetro decorativo. */
export default function SpeedBand() {
  return (
    <section className="bg-white px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 overflow-hidden rounded-[2rem] bg-gradient-to-br from-tevesat-primary to-tevesat-ink p-10 text-white sm:p-14 md:flex-row md:justify-between">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />

        <div className="relative max-w-xl">
          <Gauge className="text-tevesat-glow" size={30} strokeWidth={1.8} />
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">¿Cómo va tu conexión?</h2>
          <p className="mt-3 text-white/65">
            Mide la velocidad de descarga, subida y latencia en segundos, desde tu celular o computador.
          </p>
          <Link
            href="/speedtest"
            className="group mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-tevesat-ink transition-colors hover:bg-tevesat-glow"
          >
            Hacer el test
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Velocímetro decorativo */}
        <svg viewBox="0 0 200 120" className="relative w-64 shrink-0 sm:w-80" aria-hidden="true">
          <path d="M20 110 A80 80 0 0 1 180 110" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="12" strokeLinecap="round" />
          <path d="M20 110 A80 80 0 0 1 180 110" fill="none" stroke="#5fd0e2" strokeWidth="12" strokeLinecap="round" strokeDasharray="251" strokeDashoffset="251">
            <animate attributeName="stroke-dashoffset" values="251;70;110;60;251" dur="6s" repeatCount="indefinite" />
          </path>
          {Array.from({ length: 11 }).map((_, i) => {
            const a = Math.PI - (i / 10) * Math.PI;
            return (
              <line
                key={i}
                x1={100 + Math.cos(a) * 62}
                y1={110 - Math.sin(a) * 62}
                x2={100 + Math.cos(a) * 54}
                y2={110 - Math.sin(a) * 54}
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="2"
              />
            );
          })}
          <circle cx="100" cy="110" r="6" fill="#5fd0e2" />
        </svg>
      </Reveal>
    </section>
  );
}
