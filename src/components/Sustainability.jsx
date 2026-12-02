import { config } from '../config.js';
import Foto from './Foto.jsx';

export default function Sustainability({ t, idioma }) {
  const s = t.sostenibilidad;
  return (
    <section id="sostenibilidad" className="seccion sostenible" aria-labelledby="t-sostenible">
      <Foto nombre="tierra" idioma={idioma} decorativa />
      <div className="ancho">
        <h2 id="t-sostenible">{s.titulo}</h2>
        <div className="sostenible__lista">
          {s.lista.map(([nombre, texto]) => (
            <article key={nombre}>
              <h3>{nombre}</h3>
              <p>{texto}</p>
            </article>
          ))}
        </div>
        <figure>
          <blockquote><p>{s.frase}</p></blockquote>
          <figcaption>{s.autor}</figcaption>
        </figure>
        {config.enlaces.reporte && <a className="boton boton--claro" href={config.enlaces.reporte}>{s.reporte}</a>}
      </div>
    </section>
  );
}
