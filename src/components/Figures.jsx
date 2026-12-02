import Contador from './Contador.jsx';

export default function Figures({ t, idioma }) {
  return (
    <section className="cifras" aria-labelledby="t-cifras">
      <div className="ancho">
        <h2 id="t-cifras" className="oculto">{t.cifras.titulo}</h2>
        <dl>
          {t.cifras.lista.map(([valor, nombre]) => (
            <div key={nombre}>
              <dt>{nombre}</dt>
              <dd><Contador valor={valor} idioma={idioma} /></dd>
            </div>
          ))}
        </dl>
        <p className="nota">{t.cifras.nota}</p>
      </div>
    </section>
  );
}
