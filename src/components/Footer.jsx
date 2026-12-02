import { useState } from 'react';
import { config } from '../config.js';
import { correoValido, enviar } from './send.js';
import { secciones } from '../data/sections.js';
import Marca from './Marca.jsx';

export default function Footer({ t, idioma }) {
  const [correo, setCorreo] = useState('');
  const [estado, setEstado] = useState('');
  const p = t.pie;

  const suscribir = async (e) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    if (!correoValido(correo)) { setEstado('error'); document.getElementById('boletin').focus(); return; }
    setEstado('enviando');
    const r = await enviar({ tipo: 'boletin', correo });
    setEstado(r);
    if (r === 'ok') setCorreo('');
  };

  // Un enlace sin configurar se muestra como texto para no dejar enlaces rotos
  const enlace = (clave, nombre) => (
    <li key={clave}>
      {config.enlaces[clave]
        ? <a href={config.enlaces[clave]}>{nombre}</a>
        : <span title={p.pendiente}>{nombre}</span>}
    </li>
  );

  const mensajes = { error: t.contacto.errores.correo, ok: p.suscrito, demo: p.boletinDemo, fallo: p.boletinFallo, enviando: p.suscribiendo };

  return (
    <footer className="pie">
      <div className="ancho pie__boletin">
        <div>
          <h2>{p.boletin}</h2>
          <p>{p.lema}</p>
        </div>
        <form noValidate onSubmit={suscribir}>
          <label htmlFor="boletin">{p.boletinCampo}</label>
          <div className="pie__campo">
            <input id="boletin" name="correo" type="email" spellCheck={false} autoComplete="email" value={correo} aria-invalid={estado === 'error' || undefined} aria-describedby="boletin-estado" onChange={(e) => { setCorreo(e.target.value); setEstado((s) => (s === 'enviando' ? s : '')); }} />
            <button type="submit" className="boton boton--claro">{p.suscribir}</button>
          </div>
          <p id="boletin-estado" role="status">{mensajes[estado]}</p>
        </form>
      </div>
      <div className="ancho pie__fila">
        <div>
          <p className="marca"><Marca /></p>
          <p>{config.direccion[idioma]}</p>
          <ul>
            <li><a href={`mailto:${config.correo}`}>{config.correo}</a></li>
            <li><a href={`tel:${config.telefono.replace(/\s/g, '')}`}>{config.telefono}</a></li>
          </ul>
        </div>
        <div>
          <h2>{p.navegacion}</h2>
          <ul>{secciones.map((s) => <li key={s}><a href={`#${s}`}>{t.nav[s]}</a></li>)}</ul>
        </div>
        <div>
          <h2>{p.empresa}</h2>
          <ul>{['reporte', 'lineaEtica', 'empleo', 'proveedores'].map((k) => enlace(k, p[k]))}</ul>
        </div>
        <div>
          <h2>{p.redes}</h2>
          <ul>{[['linkedin', 'LinkedIn'], ['facebook', 'Facebook'], ['instagram', 'Instagram'], ['youtube', 'YouTube']].map(([k, n]) => enlace(k, n))}</ul>
        </div>
      </div>
      <p className="ancho pie__licencia">{p.licencia}</p>
    </footer>
  );
}
