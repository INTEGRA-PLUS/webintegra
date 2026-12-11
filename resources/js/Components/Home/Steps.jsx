import React from 'react';
import { MessageCircle, MapPinned, Router } from 'lucide-react';
import SectionTitle from './SectionTitle';
import Reveal from '../Fx/Reveal';

/** Steps - Cómo contratar, en tres pasos. */
const STEPS = [
  {
    icon: MessageCircle,
    title: 'Escríbenos',
    text: 'Cuéntanos por WhatsApp dónde estás y qué plan te interesa.',
  },
  {
    icon: MapPinned,
    title: 'Verificamos tu zona',
    text: 'Revisamos la cobertura en tu vereda, finca o local.',
  },
  {
    icon: Router,
    title: 'Te conectamos',
    text: 'Agendamos la instalación y quedas en línea con el mundo.',
  },
];

export default function Steps() {
  return (
    <section className="relative bg-gray-50 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          center
          eyebrow="Cómo contratar"
          title={<>Conectarte es <span className="text-tevesat-primary">así de simple</span></>}
        />

        <div className="relative mt-16 grid gap-6 md:grid-cols-3">
          {/* Línea que une los pasos */}
          <div className="absolute left-[16%] right-[16%] top-10 hidden h-px bg-gradient-to-r from-transparent via-tevesat-primary/30 to-transparent md:block" />

          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 140} className="relative text-center">
              <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-gray-200 bg-white shadow-[0_20px_50px_-25px_rgba(30,79,99,0.5)]">
                <step.icon size={30} className="text-tevesat-primary" strokeWidth={1.8} />
                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-tevesat-ink text-xs font-bold text-tevesat-glow">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-7 text-xl font-semibold text-tevesat-ink">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-gray-500">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
