import React, { useEffect, useRef, useState } from 'react';
import empresa from '../../config/empresa';

/**
 * Globe - Globo terráqueo 3D de puntos (WebGL, librería cobe ~6 KB).
 *
 * Mira a Colombia, marca la sede y los municipios con cobertura y lanza arcos
 * animados desde Pandi hacia ciudades del mundo: la idea de «Acercando el
 * Mundo». Se balancea solo y se puede arrastrar; al soltarlo vuelve a
 * Colombia. cobe se carga aparte (import dinámico) para no pesar en el resto
 * del sitio. Con prefers-reduced-motion queda quieto.
 */

// Destinos de los arcos (lat, lon): solo decorativos.
const DESTINOS = [
  [25.76, -80.19],  // Miami
  [40.71, -74.01],  // Nueva York
  [40.42, -3.70],   // Madrid
  [19.43, -99.13],  // Ciudad de México
  [-23.55, -46.63], // São Paulo
  [-33.45, -70.67], // Santiago de Chile
];

// cobe usa colores RGB de 0 a 1.
const CIAN = [0.37, 0.82, 0.89];
const BASE = [0.28, 0.55, 0.64];

// Ángulos de cobe para dejar una coordenada de frente.
const anglesFor = (lat, lon) => [
  Math.PI - ((lon * Math.PI) / 180 - Math.PI / 2),
  (lat * Math.PI) / 180,
];

export default function Globe({ className = '' }) {
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let globe = null;
    let frame = null;
    let cancelled = false;
    const canvas = canvasRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const [basePhi, baseTheta] = anglesFor(empresa.sede.lat, empresa.sede.lon);
    const drag = { active: false, startX: 0, startY: 0, phi: 0, theta: 0, lastPhi: 0, lastTheta: 0 };
    let width = canvas.offsetWidth;
    let visible = true;
    let tick = null;
    // Fuera de pantalla no se anima (ahorra batería y GPU).
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && tick) tick();
    });
    io.observe(canvas);

    const onDown = (e) => {
      drag.active = true;
      drag.startX = e.clientX;
      drag.startY = e.clientY;
      drag.lastPhi = drag.phi;
      drag.lastTheta = drag.theta;
      canvas.setPointerCapture?.(e.pointerId);
      canvas.style.cursor = 'grabbing';
    };
    const onMove = (e) => {
      if (!drag.active) return;
      drag.phi = drag.lastPhi + (e.clientX - drag.startX) / 180;
      drag.theta = Math.max(-0.6, Math.min(0.6, drag.lastTheta + (e.clientY - drag.startY) / 300));
    };
    const onUp = () => {
      drag.active = false;
      canvas.style.cursor = 'grab';
    };
    const onResize = () => { width = canvas.offsetWidth; };

    import('cobe').then(({ default: createGlobe }) => {
      if (cancelled) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: width * dpr,
        height: width * dpr,
        phi: basePhi,
        theta: baseTheta + 0.15,
        dark: 1,
        diffuse: 2.2,
        mapSamples: 20000,
        mapBrightness: 10,
        mapBaseBrightness: 0.04,
        baseColor: BASE,
        markerColor: CIAN,
        glowColor: [0.16, 0.42, 0.5],
        markerElevation: 0.01,
        markers: [
          ...empresa.cobertura.map((m) => ({
            location: [m.lat, m.lon],
            size: m.sede ? 0.08 : 0.04,
          })),
          ...DESTINOS.map((d) => ({ location: d, size: 0.03 })),
        ],
        arcs: DESTINOS.map((d) => ({ from: [empresa.sede.lat, empresa.sede.lon], to: d, progress: 0 })),
        arcColor: CIAN,
        arcWidth: 1,
        arcHeight: 0.25,
      });
      setReady(true);

      let t = 0;
      tick = () => {
        if (!visible) return;
        t += 1;
        // Al soltar, el globo vuelve poco a poco a Colombia.
        if (!drag.active) {
          drag.phi *= 0.96;
          drag.theta *= 0.96;
        }
        const sway = reduceMotion ? 0 : Math.sin(t / 260) * 0.45;
        // Cada arco «viaja» de Pandi a su destino, escalonado.
        const arcs = DESTINOS.map((d, i) => {
          const cycle = ((t / 220 + i / DESTINOS.length) % 1);
          const head = Math.min(1, cycle * 1.6);
          const tail = Math.max(0, cycle * 1.6 - 0.6);
          return { from: [empresa.sede.lat, empresa.sede.lon], to: d, progress: reduceMotion ? 1 : [tail, head] };
        });
        globe.update({
          phi: basePhi + sway + drag.phi,
          theta: baseTheta + 0.15 + drag.theta,
          width: width * dpr,
          height: width * dpr,
          arcs,
        });
        frame = requestAnimationFrame(tick);
      };
      tick();
    });

    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      io.disconnect();
      globe?.destroy();
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className={`relative aspect-square w-full ${className}`}>
      {/* Disco oscuro detrás: tapa las partículas del fondo y da cuerpo a la esfera */}
      <div className="absolute inset-[9%] rounded-full bg-tevesat-ink shadow-[0_0_120px_20px_rgba(95,208,226,0.12)]" />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`Globo terráqueo con Colombia al frente y las conexiones de ${import.meta.env.VITE_NOMBRE_EMPRESA} hacia el mundo`}
        className={`relative h-full w-full cursor-grab touch-pan-y transition-opacity duration-[1500ms] ${ready ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
