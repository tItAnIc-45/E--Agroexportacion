import Foto from './Foto.jsx';

export default function About({ t, idioma }) {
  const n = t.nosotros;
  return (
    <section id="nosotros" className="seccion" aria-labelledby="t-nosotros">
      <div className="ancho mitades">
        <div>
          <h2 id="t-nosotros">{n.titulo}</h2>
          {n.texto.map((p) => <p key={p}>{p}</p>)}
          <dl className="datos">
            {n.datos.map(([nombre, valor]) => (
              <div key={nombre}><dt>{nombre}</dt><dd>{valor}</dd></div>
            ))}
          </dl>
          <p className="nota">{n.nota}</p>
        </div>
        <div className="marco">
          <Foto nombre="vivero" idioma={idioma} tamanos="(max-width: 1024px) 100vw, 600px" />
        </div>
      </div>
    </section>
  );
}
