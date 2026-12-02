import Foto from './Foto.jsx';

export default function Process({ t, idioma }) {
  return (
    <section id="proceso" className="seccion seccion--suave" aria-labelledby="t-proceso">
      <div className="ancho">
        <h2 id="t-proceso">{t.proceso.titulo}</h2>
        <div className="marco marco--ancho">
          <Foto nombre="vinedo" idioma={idioma} tamanos="(max-width: 1240px) 100vw, 1200px" />
        </div>
        <ol className="pasos">
          {t.proceso.pasos.map(([nombre, texto]) => (
            <li key={nombre}>
              <h3>{nombre}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
