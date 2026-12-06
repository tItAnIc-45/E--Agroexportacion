import { useEffect, useRef, useState } from 'react';
import { delCalendario } from '../data/products.js';
import Encabezado from './Encabezado.jsx';
import Foto from './Foto.jsx';

export default function Calendar({ t, idioma, abrirFicha }) {
  const [mes, setMes] = useState(() => new Date().getMonth() + 1);
  const caja = useRef(null);
  const c = t.calendario;
  const enCampania = delCalendario.filter((p) => p.meses.includes(mes));

  // En pantallas angostas, deja visible el mes elegido al cargar
  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    const columna = el.querySelector('thead [aria-pressed="true"]');
    const fija = el.querySelector('thead th');
    if (columna && fija && window.matchMedia('(max-width: 900px)').matches) {
      el.scrollLeft = columna.parentElement.offsetLeft - fija.offsetWidth - 8;
    }
  }, []);

  return (
    <section id="calendario" className="seccion calendario" aria-labelledby="t-calendario">
      <div className="ancho">
        <Encabezado id="t-calendario" titulo={c.titulo} texto={c.ayuda} />

        <div className="tabla calendario__caja" ref={caja} tabIndex={0} role="region" aria-label={c.tabla}>
          <table>
            <thead>
              <tr>
                <th scope="col">{c.producto}</th>
                {c.cortos.map((m, i) => (
                  <th key={m} scope="col" className={mes === i + 1 ? 'es-mes' : ''}>
                    <button type="button" aria-pressed={mes === i + 1} title={c.meses[i]} onClick={() => setMes(i + 1)}>
                      {m}<span className="oculto"> ({c.meses[i]})</span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {delCalendario.map((p) => (
                <tr key={p.id}>
                  <th scope="row">
                    <button type="button" onClick={() => abrirFicha(p)}>
                      <Foto nombre={p.foto} idioma={idioma} decorativa tamanos="40px" />
                      <span>{p[idioma].nombre}</span>
                    </button>
                  </th>
                  {c.cortos.map((m, i) => {
                    const hay = p.meses.includes(i + 1);
                    const inicio = hay && !p.meses.includes(i);
                    const fin = hay && !p.meses.includes(i + 2);
                    return (
                      <td key={m} className={mes === i + 1 ? 'es-mes' : ''}>
                        {hay && <span className={`franja ${inicio ? 'franja--inicio' : ''} ${fin ? 'franja--fin' : ''}`} />}
                        <span className="oculto">{hay ? c.disponible : c.sinStock}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="calendario__resumen" aria-live="polite">
          <strong>{c.enMes(c.meses[mes - 1])}</strong> {enCampania.map((p) => p[idioma].nombre).join(', ')}.
        </p>
        <ul className="leyenda">
          <li><span className="leyenda__campana" aria-hidden="true" />{c.leyenda[0]}</li>
          <li><span className="leyenda__mes" aria-hidden="true" />{c.leyenda[1]}</li>
        </ul>
        <p className="nota">{c.nota}</p>
      </div>
    </section>
  );
}
