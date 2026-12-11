import React from 'react';
import { Target, Telescope, Wifi, Headphones, Sprout } from 'lucide-react';
import SectionTitle from './SectionTitle';
import Reveal from '../Fx/Reveal';
import empresa from '../../config/empresa';

/**
 * About - Nosotros en formato "bento": misión, visión y diferenciales.
 * Misión y visión resumidas de las publicadas por Belcom en belcom.net.co.
 */
export default function About() {
  return (
    <section id="nosotros" className="bg-white px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Nosotros"
          title={<>Conectividad rural con <span className="text-tevesat-primary">respaldo local</span></>}
          text={`${empresa.razonSocial} lleva internet a las zonas rurales y dispersas de Colombia, aportando a la inclusión digital y al desarrollo de las regiones.`}
        />

        <div className="mt-14 grid auto-rows-[minmax(200px,auto)] gap-5 md:grid-cols-6">
          {/* Misión */}
          <Reveal className="relative overflow-hidden rounded-3xl bg-tevesat-ink p-8 text-white md:col-span-4">
            <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-70" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-tevesat-glow/15 blur-3xl" />
            <div className="relative">
              <Target className="text-tevesat-glow" size={28} strokeWidth={1.8} />
              <h3 className="mt-6 text-2xl font-semibold">Misión</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-white/65">
                Proporcionar acceso a internet de alta calidad y con respaldo a hogares, fincas y
                empresas de zonas rurales y dispersas, con soluciones inalámbricas de última milla,
                fibra óptica u otras tecnologías de acceso.
              </p>
            </div>
          </Reveal>

          {/* Visión */}
          <Reveal delay={100} className="rounded-3xl border border-gray-200 bg-gray-50 p-8 md:col-span-2">
            <Telescope className="text-tevesat-primary" size={28} strokeWidth={1.8} />
            <h3 className="mt-6 text-2xl font-semibold text-tevesat-ink">Visión</h3>
            <p className="mt-3 leading-relaxed text-gray-500">
              Ser el operador líder de conectividad rural en Colombia, para que nadie en el campo
              se quede sin acceso a la información.
            </p>
          </Reveal>

          {[
            { icon: Wifi, title: 'Hecho para el campo', text: 'Tecnologías pensadas para llegar a veredas y zonas dispersas.' },
            { icon: Headphones, title: 'Atención cercana', text: `Por WhatsApp, teléfono y en nuestra sede de ${empresa.sede.nombre}.` },
            { icon: Sprout, title: 'Inclusión digital', text: 'Más oportunidades para familias, estudiantes y negocios rurales.' },
          ].map((item, i) => (
            <Reveal
              key={item.title}
              delay={150 + i * 100}
              className="group rounded-3xl border border-gray-200 p-8 transition-colors hover:border-tevesat-primary/30 hover:bg-gray-50 md:col-span-2"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tevesat-primary/10 text-tevesat-primary transition-colors group-hover:bg-tevesat-primary group-hover:text-white">
                <item.icon size={22} strokeWidth={1.8} />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-tevesat-ink">{item.title}</h3>
              <p className="mt-2 text-gray-500">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
