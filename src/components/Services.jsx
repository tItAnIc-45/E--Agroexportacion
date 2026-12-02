import Foto from './Foto.jsx';

const imagenes = ['paltaCorte', 'granada'];

export default function Services({ t, idioma, cotizar }) {
  return (
    <section className="seccion seccion--suave" aria-labelledby="t-servicios">
      <div className="ancho">
        <h2 id="t-servicios">{t.servicios.titulo}</h2>
        <div className="servicios">
          {t.servicios.lista.map((s, i) => (
            <article key={s.nombre}>
              <div className="servicios__foto">
                <Foto nombre={imagenes[i]} idioma={idioma} tamanos="(max-width: 1024px) 100vw, 600px" />
              </div>
              <div className="servicios__texto">
                <h3>{s.nombre}</h3>
                <p>{s.texto}</p>
                <ul>{s.puntos.map((p) => <li key={p}>{p}</li>)}</ul>
                <button type="button" className="boton boton--linea" onClick={() => cotizar('')}>{s.accion}</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
