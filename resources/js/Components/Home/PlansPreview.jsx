import React from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import Reveal from '../Fx/Reveal';
import PlanCard from '../Plans/PlanCard';
import SectionTitle from './SectionTitle';
import { HOME_PLANS } from '../Plans/data/plans';

/** PlansPreview - Los planes en el inicio. */
export default function PlansPreview() {
  const maxSpeed = Math.max(...HOME_PLANS.map((p) => Number(p.speed)));

  return (
    <section id="planes" className="relative bg-white px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            eyebrow="Planes"
            title={<>Un plan para cada <span className="text-tevesat-primary">rincón del campo</span></>}
            text="Precios mensuales en pesos colombianos. No incluyen IVA."
          />
          <Link href="/planes" className="group inline-flex items-center gap-2 font-semibold text-tevesat-primary">
            Ver detalle de planes
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {HOME_PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 120}>
              <PlanCard plan={plan} maxSpeed={maxSpeed} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
