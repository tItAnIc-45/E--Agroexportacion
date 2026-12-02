import { useState } from 'react';
import { asset } from '../config.js';
import { fotos } from '../data/photos.js';
import Art from './Art.jsx';

const url = (src, ancho) =>
  src.startsWith('photo-')
    ? `https://images.unsplash.com/${src}?fm=jpg&q=70&auto=format&fit=crop&w=${ancho}`
    : asset(src);

/**
 * Foto responsiva. Si no carga (sin internet o ruta mal escrita) muestra
 * el dibujo del producto o un fondo de color, para que la página no se rompa.
 */
export default function Foto({ nombre, idioma, decorativa = false, tamanos = '100vw', prioridad = false, className = '' }) {
  const [fallo, setFallo] = useState(false);
  const f = fotos[nombre];

  if (!f || fallo) {
    return (
      <span className={`foto foto--sin ${className}`} aria-hidden="true">
        <Art id={nombre.replace(/Corte|Rama|Plato/, '')} />
      </span>
    );
  }

  const remota = f.src.startsWith('photo-');
  return (
    <img
      className={`foto ${className}`}
      src={url(f.src, 1200)}
      srcSet={remota ? [120, 240, 480, 800, 1200, 2000].map((w) => `${url(f.src, w)} ${w}w`).join(', ') : undefined}
      sizes={remota ? tamanos : undefined}
      alt={decorativa ? '' : f[idioma]}
      width="1200"
      height="800"
      loading={prioridad ? 'eager' : 'lazy'}
      fetchPriority={prioridad ? 'high' : undefined}
      decoding="async"
      onError={() => setFallo(true)}
    />
  );
}
