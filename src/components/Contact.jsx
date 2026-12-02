import { useEffect, useState } from 'react';
import { config } from '../config.js';
import { products } from '../data/products.js';
import { correoValido, enviar } from './send.js';

const vacio = { nombre: '', correo: '', empresa: '', pais: '', volumen: '', mensaje: '' };
const obligatorios = ['nombre', 'correo', 'empresa', 'pais', 'producto'];
const autocompletar = { nombre: 'name', correo: 'email', empresa: 'organization', pais: 'country-name' };

const valido = (campo, v) => {
  if (!obligatorios.includes(campo)) return true;
  return campo === 'correo' ? correoValido(v) : v.trim() !== '';
};

export default function Contact({ t, idioma, producto, setProducto }) {
  const [datos, setDatos] = useState(vacio);
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState('');
  const c = t.contacto;
  const todo = { ...datos, producto };

  // avisa antes de salir si hay datos escritos sin enviar
  const sinEnviar = Object.values(datos).some((v) => v.trim() !== '');
  useEffect(() => {
    if (!sinEnviar) return undefined;
    const avisar = (e) => e.preventDefault();
    window.addEventListener('beforeunload', avisar);
    return () => window.removeEventListener('beforeunload', avisar);
  }, [sinEnviar]);

  const cambiar = (campo, v) => {
    if (campo === 'producto') setProducto(v); else setDatos({ ...datos, [campo]: v });
    setErrores((e) => ({ ...e, [campo]: false }));
    setEstado((s) => (s === 'enviando' ? s : ''));
  };

  const props = (campo) => ({
    id: `campo-${campo}`,
    name: campo,
    value: todo[campo],
    required: obligatorios.includes(campo),
    autoComplete: autocompletar[campo],
    'aria-invalid': errores[campo] || undefined,
    'aria-describedby': errores[campo] ? `error-${campo}` : undefined,
    onChange: (e) => cambiar(campo, e.target.value),
    onFocus: () => setErrores((x) => ({ ...x, [campo]: false })),
    onBlur: (e) => setErrores((x) => ({ ...x, [campo]: !valido(campo, e.target.value) })),
  });

  const error = (campo) => errores[campo] && <p className="error" id={`error-${campo}`} role="alert">{c.errores[campo]}</p>;

  const alEnviar = async (e) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    const malos = obligatorios.filter((k) => !valido(k, todo[k]));
    if (malos.length) {
      document.getElementById(`campo-${malos[0]}`).focus();
      setErrores(Object.fromEntries(malos.map((k) => [k, true])));
      return;
    }
    setEstado('enviando');
    const resultado = await enviar(todo);
    setEstado(resultado);
    if (resultado === 'ok') { setDatos(vacio); setProducto(''); }
  };

  const mailto = `mailto:${config.correo}?subject=${encodeURIComponent(c.titulo)}&body=${encodeURIComponent(
    Object.entries(todo).filter(([, v]) => v).map(([k, v]) => `${c.campos[k]}: ${k === 'producto' ? products.find((p) => p.id === v)?.[idioma].nombre : v}`).join('\n'),
  )}`;

  const entrada = (campo, tipo = 'text') => (
    <div className="campo">
      <label htmlFor={`campo-${campo}`}>{c.campos[campo]}</label>
      <input type={tipo} spellCheck={tipo === 'email' ? false : undefined} {...props(campo)} placeholder={campo === 'volumen' ? c.pistaVolumen : undefined} />
      {error(campo)}
    </div>
  );

  return (
    <section id="contacto" className="seccion contacto" aria-labelledby="t-contacto">
      <div className="ancho contacto__fila">
        <div>
          <h2 id="t-contacto">{c.titulo}</h2>
          <p>{c.texto}</p>
          <h3>{c.directo}</h3>
          <dl>
            <dt>{c.correo}</dt><dd><a href={`mailto:${config.correo}`}>{config.correo}</a></dd>
            <dt>{c.telefono}</dt><dd><a href={`tel:${config.telefono.replace(/\s/g, '')}`}>{config.telefono}</a></dd>
            <dt>{c.direccion}</dt><dd>{config.direccion[idioma]}</dd>
          </dl>
        </div>
        <form noValidate onSubmit={alEnviar}>
          {entrada('nombre')}
          {entrada('correo', 'email')}
          {entrada('empresa')}
          {entrada('pais')}
          <div className="campo">
            <label htmlFor="campo-producto">{c.campos.producto}</label>
            <select {...props('producto')}>
              <option value="">{c.elegir}</option>
              {products.map((p) => <option key={p.id} value={p.id}>{p[idioma].nombre}</option>)}
            </select>
            {error('producto')}
          </div>
          {entrada('volumen')}
          <div className="campo campo--ancho">
            <label htmlFor="campo-mensaje">{c.campos.mensaje}</label>
            <textarea rows="4" {...props('mensaje')} />
          </div>
          <div className="campo--ancho">
            <button type="submit" className="boton">{estado === 'enviando' ? c.enviando : c.enviar}</button>
            <div className="estado" role="status">
              {['ok', 'demo', 'fallo'].includes(estado) && <p>{c[estado]}</p>}
              {(estado === 'demo' || estado === 'fallo') && <a href={mailto}>{c.abrirCorreo}</a>}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
