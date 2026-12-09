import Foto from './Foto.jsx';

const portadas = ['mangoRama', 'arandano', 'cuadrilla'];
const platos = { palta: 'paltaCorte', mango: 'mangoPlato' };

export default function News({ t, idioma }) {
  const n = t.noticias;
  const fecha = new Intl.DateTimeFormat(idioma === 'es' ? 'es-PE' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' });

  return (
    <section id="noticias" className="seccion">
      <div className="ancho">
        <h2>{n.titulo}</h2>
        <div className="noticias">
          {n.lista.map(([dia, titulo, texto], i) => (
            <article key={dia}>
              <div className="noticia-tarjeta__imagen"><Foto nombre={portadas[i % portadas.length]} idioma={idioma} decorativa tamanos="(max-width: 640px) 100vw, 400px" /></div>
              <time dateTime={dia}>{fecha.format(new Date(dia))}</time>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </article>
          ))}
        </div>

        <h2 className="recetas__titulo">{n.recetas}</h2>
        <div className="recetas">
          {n.platos.map((r) => (
            <article key={r.id}>
              <div><Foto nombre={platos[r.id]} idioma={idioma} decorativa tamanos="200px" /></div>
              <div>
                <h3>{r.nombre}</h3>
                <p>{r.tiempo}</p>
                <details>
                  <summary>{n.verReceta}<span className="oculto"> {r.nombre}</span></summary>
                  <p>{r.pasos}</p>
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
