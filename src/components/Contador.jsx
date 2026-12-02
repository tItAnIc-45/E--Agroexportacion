import { useEffect, useRef, useState } from 'react';

/** Cuenta desde cero hasta el valor la primera vez que aparece en pantalla. */
export default function Contador({ valor, idioma }) {
  const ref = useRef(null);
  const [avance, setAvance] = useState(1);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let cuadro;
    const vigia = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return;
      vigia.disconnect();
      let inicio;
      const paso = (ahora) => {
        inicio ??= ahora;
        const x = Math.min((ahora - inicio) / 1400, 1);
        setAvance(1 - (1 - x) ** 3);
        if (x < 1) cuadro = requestAnimationFrame(paso);
      };
      cuadro = requestAnimationFrame(paso);
    }, { threshold: 0.6 });
    vigia.observe(ref.current);
    return () => { vigia.disconnect(); cancelAnimationFrame(cuadro); };
  }, []);

  const formato = new Intl.NumberFormat(idioma === 'es' ? 'es-PE' : 'en-US');

  return (
    <>
      <span ref={ref} aria-hidden="true">{formato.format(Math.round(valor * avance))}</span>
      <span className="oculto">{formato.format(valor)}</span>
    </>
  );
}
