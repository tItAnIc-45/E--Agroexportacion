import { useEffect, useState } from 'react';
import { config } from '../config.js';
import { delCalendario } from '../data/products.js';
import Foto from './Foto.jsx';

const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Hero({ t, idioma, abrirFicha }) {
  const [{ actual, previo }, setVista] = useState({ actual: 0, previo: null });
  const [activo, setActivo] = useState(() => !sinMovimiento());
  const total = config.portada.length;
  const mes = new Date().getMonth() + 1;
  const irA = (n) => setVista((v) => (v.actual === n ? v : { actual: n, previo: v.actual }));
  const enCampania = delCalendario.filter((p) => p.meses.includes(mes));

  useEffect(() => {
    if (!activo || total < 2) return undefined;
    const reloj = setTimeout(() => irA((actual + 1) % total), 6500);
    return () => clearTimeout(reloj);
  }, [actual, activo, total]);

  return (
    <section className={`hero ${activo ? '' : 'hero--pausa'}`}>
      <div className="hero__fondos">
        {config.portada.map((nombre, i) => (
          <div key={nombre} className={`hero__fondo ${i === actual ? 'es-visible' : ''} ${i === previo ? 'es-saliendo' : ''}`}>
            <Foto nombre={nombre} idioma={idioma} decorativa prioridad={i === 0} />
          </div>
        ))}
      </div>

      <div className="ancho hero__texto">
        <h1>{t.hero.titulo}</h1>
        <p>{t.hero.texto}</p>
        <div className="acciones">
          <a className="boton boton--claro" href="#contacto">{t.cotizar}</a>
          <a className="boton boton--borde" href="#productos">{t.hero.verProductos}</a>
        </div>
      </div>

      <div className="hero__pie">
        <div className="ancho hero__pie-fila">
          {enCampania.length > 0 && (
            <div className="temporada">
              <h2>{t.hero.ahora(t.calendario.meses[mes - 1])}</h2>
              <ul>
                {enCampania.map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => abrirFicha(p)}>
                      <Foto nombre={p.foto} idioma={idioma} decorativa tamanos="40px" />
                      <span>{p[idioma].nombre}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {total > 1 && (
            <div className="hero__control" role="group" aria-label={t.hero.fotos}>
              <button type="button" className="hero__pausa" onClick={() => setActivo(!activo)}>
                {activo ? t.hero.pausar : t.hero.reanudar}
              </button>
              {config.portada.map((nombre, i) => (
                <button key={nombre} type="button" className="hero__punto" aria-label={t.hero.foto(i + 1)} aria-pressed={i === actual} onClick={() => { irA(i); setActivo(false); }} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
