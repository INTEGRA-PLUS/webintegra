import React, { useMemo, useState } from 'react';
import { MapPin, ArrowUpRight, Radio } from 'lucide-react';
import SectionTitle from './SectionTitle';
import Reveal from '../Fx/Reveal';
import empresa, { waLink } from '../../config/empresa';

/**
 * Coverage - Esquema interactivo de cobertura.
 *
 * Proyecta las coordenadas de cada municipio (config/empresa.js) en un SVG y
 * une cada uno con la sede, con un flujo animado por las líneas. Al hacer clic
 * en un municipio (en el mapa o en la lista) se selecciona y el botón consulta
 * la cobertura de ese municipio por WhatsApp. Es un esquema, no un mapa
 * a escala.
 */
const W = 440;
const H = 480;
const PAD_X = 110; // margen lateral para que quepan los nombres
const PAD_Y = 80;

export default function Coverage() {
  const [active, setActive] = useState(empresa.sede.nombre);

  const nodes = useMemo(() => {
    const lats = empresa.cobertura.map((m) => m.lat);
    const lons = empresa.cobertura.map((m) => m.lon);
    const [minLat, maxLat] = [Math.min(...lats), Math.max(...lats)];
    const [minLon, maxLon] = [Math.min(...lons), Math.max(...lons)];
    // Cada eje con su propia escala: es un esquema (conserva el orden norte-sur
    // y oriente-occidente), no un mapa a escala; así los nombres no se montan.
    const sx = (W - PAD_X * 2) / (maxLon - minLon || 1);
    const sy = (H - PAD_Y * 2) / (maxLat - minLat || 1);
    return empresa.cobertura.map((m) => ({
      ...m,
      x: PAD_X + (m.lon - minLon) * sx,
      y: PAD_Y + (maxLat - m.lat) * sy,
    }));
  }, []);

  const hub = nodes.find((n) => n.sede) || nodes[0];
  const current = nodes.find((n) => n.nombre === active) || hub;

  return (
    <section id="cobertura" className="relative isolate overflow-hidden bg-tevesat-ink px-5 py-24 text-white sm:px-8 sm:py-32">
      <div className="bg-grid-dark absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="absolute right-0 top-1/3 -z-10 h-[460px] w-[460px] rounded-full bg-tevesat-primary/40 blur-[140px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionTitle
            dark
            eyebrow="Cobertura"
            title={<>Nuestra red en <span className="text-gradient-brand">{empresa.cobertura.length} municipios</span></>}
            text="Llevamos internet a hogares, fincas y negocios de Cundinamarca y Tolima. Elige tu municipio y consulta si llegamos a tu vereda."
          />

          <Reveal delay={150}>
            <ul className="mt-10 grid gap-2 sm:grid-cols-2">
              {nodes.map((n) => {
                const on = n.nombre === active;
                return (
                  <li key={n.nombre}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActive(n.nombre)}
                      className={`flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all ${
                        on
                          ? 'border-tevesat-glow/50 bg-tevesat-glow/10'
                          : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                      }`}
                    >
                      <span>
                        <span className="block font-semibold">{empresa.etiqueta(n)}</span>
                        <span className="text-xs text-white/45">
                          {n.departamento}{n.sede ? ' · Sede principal' : ''}{n.proximamente ? ' · Próximamente' : ''}
                        </span>
                      </span>
                      <span className={`h-2.5 w-2.5 rounded-full ${on ? 'bg-tevesat-glow shadow-[0_0_12px_rgba(95,208,226,0.9)]' : 'bg-white/20'}`} />
                    </button>
                  </li>
                );
              })}
            </ul>
            {empresa.hayProximamente && (
              <p className="mt-3 text-xs text-white/45">{empresa.notaProximamente}</p>
            )}

            <a
              href={waLink(`Hola, quiero saber si tienen cobertura en mi vereda de ${current.nombre}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 rounded-2xl bg-tevesat-glow px-6 py-4 font-bold text-tevesat-ink transition-colors hover:bg-white"
            >
              <MapPin size={18} />
              Consultar cobertura en {current.nombre}
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        {/* Esquema */}
        <Reveal delay={100} className="relative">
          <div className="relative mx-auto aspect-[440/480] w-full max-w-[520px] rounded-[2rem] border border-white/10 bg-white/[0.02] p-2 backdrop-blur-sm">
            <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label="Esquema de los municipios con cobertura conectados a la sede">
              <defs>
                <radialGradient id="cov-glow">
                  <stop offset="0%" stopColor="#5fd0e2" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#5fd0e2" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Anillos de alcance desde la sede */}
              {[60, 120, 180].map((r) => (
                <circle key={r} cx={hub.x} cy={hub.y} r={r} fill="none" stroke="rgba(95,208,226,0.12)" strokeDasharray="2 6" />
              ))}
              <circle cx={hub.x} cy={hub.y} r="110" fill="url(#cov-glow)" />

              {/* Enlaces con flujo animado */}
              {nodes.filter((n) => n !== hub).map((n) => {
                const on = n.nombre === active;
                return (
                  <g key={`l-${n.nombre}`}>
                    <line x1={hub.x} y1={hub.y} x2={n.x} y2={n.y} stroke={on ? 'rgba(95,208,226,0.6)' : 'rgba(255,255,255,0.12)'} strokeWidth="1.5" />
                    <line x1={hub.x} y1={hub.y} x2={n.x} y2={n.y} stroke="#5fd0e2" strokeWidth="2" strokeDasharray="4 14" strokeLinecap="round" opacity={on ? 1 : 0.45}>
                      <animate attributeName="stroke-dashoffset" from="36" to="0" dur="1.6s" repeatCount="indefinite" />
                    </line>
                  </g>
                );
              })}

              {/* Nodos */}
              {nodes.map((n) => {
                const on = n.nombre === active;
                // Etiqueta: la sede arriba; el resto hacia afuera de la sede.
                const pos = n.sede ? 'top' : n.x < hub.x - 1 ? 'left' : 'right';
                return (
                  <g
                    key={n.nombre}
                    className="cursor-pointer"
                    onClick={() => setActive(n.nombre)}
                  >
                    <circle cx={n.x} cy={n.y} r={on ? 22 : 16} fill="rgba(95,208,226,0.12)" className="transition-all duration-300">
                      {on && <animate attributeName="r" values="16;26;16" dur="2s" repeatCount="indefinite" />}
                    </circle>
                    <circle cx={n.x} cy={n.y} r={n.sede ? 8 : 6} fill={on ? '#5fd0e2' : '#1e4f63'} stroke="#5fd0e2" strokeWidth="2" />
                    <text
                      x={pos === 'left' ? n.x - 18 : pos === 'right' ? n.x + 18 : n.x}
                      y={pos === 'top' ? n.y - 24 : n.y + 5}
                      textAnchor={pos === 'left' ? 'end' : pos === 'right' ? 'start' : 'middle'}
                      className="select-none"
                      fill={on ? '#ffffff' : 'rgba(255,255,255,0.6)'}
                      fontSize="15"
                      fontWeight={on ? 600 : 400}
                      fontFamily="Outfit, sans-serif"
                    >
                      {empresa.etiqueta(n)}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-tevesat-ink/70 px-3 py-1.5 text-xs text-white/60 backdrop-blur">
              <Radio size={14} className="text-tevesat-glow" />
              Red Belcom · esquema
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
