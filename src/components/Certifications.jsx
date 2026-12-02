export default function Certifications({ t }) {
  const c = t.certificaciones;
  return (
    <section className="seccion certificaciones" aria-labelledby="t-certificaciones">
      <div className="ancho">
        <h2 id="t-certificaciones">{c.titulo}</h2>
        <ul>
          {c.lista.map(([nombre, alcance]) => (
            <li key={nombre}><strong translate="no">{nombre}</strong><span>{alcance}</span></li>
          ))}
        </ul>
        <p className="nota">{c.nota}</p>
      </div>
    </section>
  );
}
