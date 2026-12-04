import { useEffect, useRef } from 'react';
import Foto from './Foto.jsx';

export default function ProductDialog({ t, idioma, producto, cerrar, cotizar }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (producto && !d.open) d.showModal();
    if (!producto && d.open) d.close();
  }, [producto]);

  const x = t.productos;
  const datos = producto?.[idioma];
  const mesesCount = producto?.meses?.length ?? 0;
  const temporada = producto && (mesesCount === 12
    ? x.todoAnio
    : `${producto.meses.map((m) => t.calendario.cortos[m - 1]).join(', ')} (${mesesCount} ${idioma === 'es' ? 'meses' : 'months'})`);

  const lineasEtiquetas = producto
    ? producto.lineas.map((l) => x.filtros[l] || l).join(' · ')
    : '';

  return (
    <dialog
      ref={ref}
      className="ficha"
      aria-labelledby="t-ficha"
      onClose={cerrar}
      onClick={(e) => e.target === ref.current && cerrar()}
    >
      {producto && (
        <div className="ficha__cuerpo">
          <div className="ficha__arte">
            <Foto
              key={producto.id}
              nombre={producto.foto}
              idioma={idioma}
              tamanos="(max-width: 640px) 100vw, 360px"
            />
          </div>
          <div className="ficha__texto">
            <p
              style={{
                margin: '0 0 6px',
                fontSize: '0.82rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--acento)',
              }}
            >
              {lineasEtiquetas}
            </p>
            <h2 id="t-ficha">{datos.nombre}</h2>
            <p>{datos.resumen}</p>
            <dl>
              <dt>{x.variedades}</dt>
              <dd>{datos.variedades}</dd>
              <dt>{x.presentaciones}</dt>
              <dd>{datos.presentaciones}</dd>
              <dt>{x.temporada}</dt>
              <dd>{temporada}</dd>
              {datos.especificaciones && (
                <>
                  <dt>{idioma === 'es' ? 'Especificaciones y frío' : 'Specs & cold chain'}</dt>
                  <dd>{datos.especificaciones}</dd>
                </>
              )}
              {datos.origen && (
                <>
                  <dt>{idioma === 'es' ? 'Origen y trazabilidad' : 'Origin & traceability'}</dt>
                  <dd>{datos.origen}</dd>
                </>
              )}
            </dl>
            <div className="acciones">
              <button type="button" className="boton" onClick={() => cotizar(producto.id)}>
                {x.cotizar}
              </button>
              <button type="button" className="boton boton--linea" onClick={cerrar}>
                {x.cerrar}
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}