import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Wifi, ReceiptText, Headphones, Gauge, Plus, Zap } from 'lucide-react';
import Navbar from '../Components/Home/Navbar';
import Footer from '../Components/Home/Footer';
import PageHeader from '../Components/Home/PageHeader';
import SectionTitle from '../Components/Home/SectionTitle';
import FinalCta from '../Components/Home/FinalCta';
import Reveal from '../Components/Fx/Reveal';
import PlanTabs from '../Components/Plans/PlanTabs';
import empresa from '../config/empresa';

/**
 * Planes - Página completa de planes (/planes): fibra, radio y TV digital.
 */
const INCLUDED = [
  { icon: Wifi, title: 'Fibra y radio', text: 'Fibra óptica o radioenlace según la zona, para llegar también fuera del casco urbano.' },
  { icon: ReceiptText, title: 'Precios claros', text: 'Tarifa mensual fija; los precios publicados no incluyen IVA.' },
  { icon: Headphones, title: 'Atención directa', text: 'Por WhatsApp, teléfono o en nuestra sede de Pandi.' },
  { icon: Gauge, title: 'Mide tu velocidad', text: 'Comprueba tu conexión cuando quieras con nuestro test.' },
];

const FAQS = [
  {
    q: '¿En qué municipios tienen servicio?',
    a: `Prestamos el servicio en ${empresa.municipiosTexto}. Escríbenos con tu vereda o dirección y verificamos la cobertura.`,
  },
  {
    q: '¿Los precios incluyen IVA?',
    a: 'No. Los precios publicados están en pesos colombianos y no incluyen IVA.',
  },
  {
    q: '¿Qué significa la prioridad de los planes de fibra?',
    a: 'Cuando la red está muy ocupada, el tráfico de los planes con prioridad más alta se atiende primero. Los tres planes de fibra son con reúso: el canal se comparte con otros usuarios.',
  },
  {
    q: '¿Puedo contratar TV Digital?',
    a: 'Sí. TV Digital incluye canales nacionales y locales por $10.000 al mes. Escríbenos por WhatsApp para agregarla.',
  },
  {
    q: '¿Puedo cambiar de plan más adelante?',
    a: 'Sí. Contáctanos por WhatsApp o en nuestra sede y te ayudamos con el cambio de plan.',
  },
  {
    q: '¿Cómo reporto una falla?',
    a: 'Escríbenos por WhatsApp o llámanos. Si necesitas dejar constancia, también puedes radicar una PQRS desde este sitio.',
  },
];

export default function Planes() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen bg-white">
      <Head title="Planes" />
      <Navbar />

      <PageHeader
        icon={Zap}
        eyebrow="Planes de internet"
        title={<>Elige tu <span className="text-gradient-brand">plan</span></>}
        text="Internet por fibra óptica o radio y TV digital para hogares, fincas y negocios rurales. Precios mensuales en pesos colombianos, sin IVA."
      />

      <section className="relative -mt-10 px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <PlanTabs />
        </div>
      </section>

      {/* Todos los planes incluyen */}
      <section className="bg-gray-50 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle center eyebrow="Todos los planes" title={<>Lo que <span className="text-tevesat-primary">siempre</span> tienes</>} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED.map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="rounded-3xl border border-gray-200 bg-white p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tevesat-ink text-tevesat-glow">
                  <item.icon size={22} strokeWidth={1.8} />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-tevesat-ink">{item.title}</h3>
                <p className="mt-2 text-gray-500">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas */}
      <section className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <SectionTitle center eyebrow="Preguntas frecuentes" title="Sobre los planes" />
          <div className="mt-12 space-y-3">
            {FAQS.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={faq.q} className={`rounded-2xl border transition-colors ${isOpen ? 'border-tevesat-primary/30' : 'border-gray-200'}`}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="font-semibold text-tevesat-ink">{faq.q}</span>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-tevesat-ink text-tevesat-glow' : 'bg-gray-100 text-tevesat-primary'}`}>
                      <Plus size={16} strokeWidth={2.5} />
                    </span>
                  </button>
                  {isOpen && <p className="px-6 pb-6 leading-relaxed text-gray-500">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCta />
      <Footer />
    </div>
  );
}
