import React, { useState } from 'react';
import { Plus, MessageCircle } from 'lucide-react';
import SectionTitle from './SectionTitle';
import Reveal from '../Fx/Reveal';
import empresa, { waLink } from '../../config/empresa';

/**
 * Faq - Preguntas frecuentes en acordeón (una abierta a la vez).
 * Solo información confirmada por Belcom: no prometer tiempos, gratuidades
 * ni soporte 24/7 sin que la empresa lo confirme.
 */
const FAQS = [
  {
    q: '¿Cómo sé si tengo cobertura en mi zona?',
    a: `Prestamos el servicio en ${empresa.municipiosTexto}. Escríbenos por WhatsApp con tu vereda o dirección y verificamos la disponibilidad en tu sector.`,
  },
  {
    q: '¿Cuánto cuestan los planes?',
    a: 'Tenemos planes desde $50.000 al mes. Los precios están en pesos colombianos y no incluyen IVA; los encuentras todos en la sección Planes.',
  },
  {
    q: '¿Dónde me pueden atender presencialmente?',
    a: `En nuestra sede principal: ${empresa.direccion}.`,
  },
  {
    q: '¿Puedo cambiar de plan?',
    a: 'Sí. Contáctanos por WhatsApp, por teléfono o en nuestra sede y te ayudamos con el cambio.',
  },
  {
    q: '¿Qué hago si presento una falla en el servicio?',
    a: 'Repórtanos la novedad por WhatsApp o a nuestra línea y te ayudaremos lo antes posible. Si necesitas dejar constancia, puedes radicar una PQRS desde este sitio.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-gray-50 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionTitle
            eyebrow="Preguntas frecuentes"
            title={<>Lo que más nos <span className="text-tevesat-primary">preguntan</span></>}
            text="¿No encuentras tu respuesta? Escríbenos y te atendemos directamente."
          />
          <Reveal delay={150}>
            <a
              href={waLink('Hola, tengo una pregunta sobre el servicio de internet.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-tevesat-ink px-6 py-4 font-bold text-white transition-colors hover:bg-tevesat-primary"
            >
              <MessageCircle size={18} />
              Pregúntanos por WhatsApp
            </a>
          </Reveal>
        </div>

        <div className="space-y-3 lg:col-span-7">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={faq.q} delay={i * 60}>
                <div className={`rounded-2xl border bg-white transition-colors ${isOpen ? 'border-tevesat-primary/30' : 'border-gray-200'}`}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="font-semibold text-tevesat-ink">{faq.q}</span>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-tevesat-ink text-tevesat-glow' : 'bg-gray-100 text-tevesat-primary'}`}>
                      <Plus size={16} strokeWidth={2.5} />
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <p className="overflow-hidden px-6 text-gray-500">
                      <span className="block pb-6 leading-relaxed">{faq.a}</span>
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
