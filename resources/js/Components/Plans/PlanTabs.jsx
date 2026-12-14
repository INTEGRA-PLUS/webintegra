import React, { useState } from 'react';
import Reveal from '../Fx/Reveal';
import PlanCard from './PlanCard';
import { PLAN_GROUPS } from './data/plans';

/**
 * PlanTabs - Pestañas (Fibra / Radio / TV) y tarjetas del grupo elegido.
 * Se usa en el inicio y en /planes. Un grupo de un solo plan (TV) se
 * muestra centrado en lugar de ocupar una columna de tres.
 */
export default function PlanTabs({ className = '' }) {
  const keys = Object.keys(PLAN_GROUPS);
  const [active, setActive] = useState(keys[0]);
  const plans = PLAN_GROUPS[active].plans;
  const maxSpeed = Math.max(1, ...plans.map((p) => Number(p.speed) || 0));

  return (
    <div className={className}>
      {keys.length > 1 && (
        <div className="mb-10 flex justify-center">
          <div role="tablist" aria-label="Tipo de servicio" className="inline-flex gap-1 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-sm">
            {keys.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active === key}
                onClick={() => setActive(key)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors sm:px-6 ${
                  active === key ? 'bg-tevesat-ink text-white' : 'text-gray-500 hover:text-tevesat-ink'
                }`}
              >
                {PLAN_GROUPS[key].label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={plans.length === 1 ? 'mx-auto max-w-sm' : 'grid gap-6 md:grid-cols-3'}>
        {plans.map((plan, i) => (
          <Reveal key={`${active}-${plan.name}`} delay={i * 120} className="h-full">
            <PlanCard plan={plan} maxSpeed={maxSpeed} />
          </Reveal>
        ))}
      </div>

      {active !== 'tv' && (
        <p className="mt-8 text-center text-sm text-gray-500">
          Usa tu propio router o alquila el equipo por $10.000 adicionales al mes.
        </p>
      )}
    </div>
  );
}
