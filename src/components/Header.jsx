import { useEffect, useRef, useState } from 'react';
import { config } from '../config.js';
import Marca from './Marca.jsx';

const PAGINAS = [
  { id: 'inicio', etiqueta: { es: 'Inicio', en: 'Home' } },
  { id: 'nosotros', etiqueta: { es: 'Nosotros', en: 'About' } },
  { id: 'productos', etiqueta: { es: 'Productos', en: 'Products' } },
  { id: 'servicios', etiqueta: { es: 'Operaciones', en: 'Operations' } },
  { id: 'sostenibilidad', etiqueta: { es: 'Sostenibilidad', en: 'Sustainability' } },
];

export default function Header({ t, idioma, setIdioma, pagina, irA }) {
  const [abierto, setAbierto] = useState(false);
  const boton = useRef(null);

  useEffect(() => {
    if (!abierto) return;
    const tecla = (e) => {
      if (e.key === 'Escape') { setAbierto(false); boton.current.focus(); }
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [abierto]);

  const navegar = (e, destino) => {
    e.preventDefault();
    irA(destino);
    setAbierto(false);
  };

  return (
    <>
      <aside className="barra" aria-label={t.nav.barra}>
        <div className="ancho barra__fila">
          <ul className="barra__contacto">
            <li><a href={`mailto:${config.correo}`}>{config.correo}</a></li>
            <li><a href={`tel:${config.telefono.replace(/\s/g, '')}`}>{config.telefono}</a></li>
          </ul>
          <div className="idiomas" role="group" aria-label={t.nav.idioma}>
            {['es', 'en'].map((i) => (
              <button key={i} type="button" lang={i} aria-pressed={idioma === i} onClick={() => setIdioma(i)}>
                {i === 'es' ? 'Español' : 'English'}
              </button>
            ))}
          </div>
        </div>
      </aside>

      <header className="cabecera">
        <div className="ancho cabecera__fila">
          <a className="marca" href="#inicio" onClick={(e) => navegar(e, 'inicio')}><Marca /></a>

          <button ref={boton} type="button" className="cabecera__menu" aria-expanded={abierto} aria-controls="menu" onClick={() => setAbierto(!abierto)}>
            {abierto ? t.nav.cerrar : t.nav.abrir}
          </button>

          <div id="menu" className={`cabecera__panel ${abierto ? 'es-abierto' : ''}`}>
            <nav aria-label={t.nav.principal}>
              <ul>
                {PAGINAS.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`#${p.id}`}
                      aria-current={pagina === p.id ? 'page' : undefined}
                      style={pagina === p.id ? { fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '6px' } : undefined}
                      onClick={(e) => navegar(e, p.id)}
                    >
                      {p.etiqueta[idioma]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <a className="boton" href="#contacto" onClick={(e) => navegar(e, 'contacto')}>{t.cotizar}</a>
          </div>
        </div>
      </header>
    </>
  );
}
