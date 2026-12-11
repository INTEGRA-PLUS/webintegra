import React from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import PlanTabs from '../Plans/PlanTabs';
import SectionTitle from './SectionTitle';

/** PlansPreview - Los planes en el inicio, con pestañas Fibra / Radio / TV. */
export default function PlansPreview() {
  return (
    <section id="planes" className="relative bg-white px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            eyebrow="Planes"
            title={<>Fibra, radio y <span className="text-tevesat-primary">TV digital</span></>}
            text="Precios mensuales en pesos colombianos. No incluyen IVA."
          />
          <Link href="/planes" className="group inline-flex items-center gap-2 font-semibold text-tevesat-primary">
            Ver detalle de planes
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <PlanTabs className="mt-14" />
      </div>
    </section>
  );
}
