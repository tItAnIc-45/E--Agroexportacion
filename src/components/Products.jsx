import { useState } from 'react';
import { products } from '../data/products.js';
import Encabezado from './Encabezado.jsx';
import Foto from './Foto.jsx';

export default function Products({ t, idioma, abrirFicha }) {
  const [linea, setLinea] = useState('todos');
  const visibles = products.filter((p) => linea === 'todos' || p.lineas.includes(linea));
  const { meses, cortos } = t.calendario;

  return (
    <section id="productos" className="seccion seccion--suave" aria-labelledby="t-productos">
      <div className="ancho">
        <Encabezado id="t-productos" titulo={t.productos.titulo} texto={t.productos.texto} />
        <div className="filtros" role="group" aria-label={t.productos.grupo}>
          {Object.entries(t.productos.filtros).map(([id, nombre]) => (
            <button key={id} type="button" aria-pressed={linea === id} onClick={() => setLinea(id)}>{nombre}</button>
          ))}
        </div>
        {visibles.length === 0 && <p role="status">{t.productos.vacio}</p>}
        <ul className="productos">
          {visibles.map((p) => (
            <li key={p.id}>
              <div className="productos__foto">
                <Foto nombre={p.foto} idioma={idioma} tamanos="(max-width: 640px) 100vw, 300px" />
              </div>
              <div className="productos__texto">
                <h3>{p[idioma].nombre}</h3>
                <p>{p[idioma].resumen}</p>
                <div className="meses" role="img" aria-label={`${t.productos.temporada}: ${p.meses.map((m) => meses[m - 1]).join(', ')}`}>
                  {cortos.map((m, i) => (
                    <span key={m} className={p.meses.includes(i + 1) ? 'es-si' : ''}>{m[0]}</span>
                  ))}
                </div>
                <button type="button" onClick={() => abrirFicha(p)}>
                  {t.productos.ficha}<span className="oculto"> {p[idioma].nombre}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
