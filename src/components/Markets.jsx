import Encabezado from './Encabezado.jsx';

export default function Markets({ t }) {
  const m = t.mercados;
  return (
    <section id="mercados" className="seccion" aria-labelledby="t-mercados">
      <div className="ancho">
        <Encabezado id="t-mercados" titulo={m.titulo} texto={m.texto} />
        <div className="tabla" tabIndex={0} role="region" aria-label={m.tabla}>
          <table>
            <thead>
              <tr>{m.columnas.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
            </thead>
            <tbody>
              {m.filas.map(([region, ...resto]) => (
                <tr key={region}>
                  <th scope="row">{region}</th>
                  {resto.map((celda, i) => <td key={m.columnas[i + 1]}>{celda}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="nota">{m.nota}</p>
      </div>
    </section>
  );
}
