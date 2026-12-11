import React, { useEffect, useRef, useState } from 'react';

/**
 * Reveal - Hace aparecer su contenido (sube y se desvanece) al entrar en
 * pantalla. Las clases `.reveal` están en resources/css/app.css y respetan
 * prefers-reduced-motion.
 *
 * @param {number} delay Retraso en ms, para escalonar tarjetas.
 * @param {string} as    Etiqueta HTML a usar (div por defecto).
 */
export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
