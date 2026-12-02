/** Título de sección con su explicación al lado. */
export default function Encabezado({ id, titulo, texto }) {
  return (
    <div className="encabezado">
      <h2 id={id}>{titulo}</h2>
      {texto && <p>{texto}</p>}
    </div>
  );
}
