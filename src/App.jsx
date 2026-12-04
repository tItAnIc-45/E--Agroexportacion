import { useEffect, useState } from 'react';
import { config } from './config.js';
import { textos } from './data/i18n.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Markets from './components/Markets.jsx';
import Calendar from './components/Calendar.jsx';
import Figures from './components/Figures.jsx';
import Products from './components/Products.jsx';
import ProductDialog from './components/ProductDialog.jsx';
import Process from './components/Process.jsx';
import Services from './components/Services.jsx';
import Sustainability from './components/Sustainability.jsx';
import Certifications from './components/Certifications.jsx';
import News from './components/News.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Whatsapp from './components/Whatsapp.jsx';

const RUTAS = {
  inicio: 'inicio',
  cifras: 'inicio',
  noticias: 'inicio',
  news: 'inicio',
  nosotros: 'nosotros',
  about: 'nosotros',
  mercados: 'nosotros',
  markets: 'nosotros',
  productos: 'productos',
  products: 'productos',
  calendario: 'productos',
  calendar: 'productos',
  proceso: 'servicios',
  process: 'servicios',
  servicios: 'servicios',
  services: 'servicios',
  sostenibilidad: 'sostenibilidad',
  sustainability: 'sostenibilidad',
  certificaciones: 'sostenibilidad',
  certifications: 'sostenibilidad',
  contacto: 'contacto',
  contact: 'contacto',
};

function paginaDesdeHash() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return RUTAS[hash] || 'inicio';
}

function idiomaInicial() {
  try {
    const guardado = localStorage.getItem('idioma');
    if (Object.hasOwn(textos, guardado)) return guardado;
  } catch { /* almacenamiento bloqueado */ }
  return navigator.language?.startsWith('en') ? 'en' : 'es';
}

export default function App() {
  const [idioma, setIdioma] = useState(idiomaInicial);
  const [pagina, setPagina] = useState(paginaDesdeHash);
  const [ficha, setFicha] = useState(null);
  const [producto, setProducto] = useState('');
  const t = textos[idioma];

  useEffect(() => {
    document.documentElement.lang = idioma;
    document.title = `${config.marca} | ${idioma === 'es' ? 'Agroexportación' : 'Agro export'}`;
    try { localStorage.setItem('idioma', idioma); } catch { /* sin guardado */ }
  }, [idioma]);

  useEffect(() => {
    const alCambiarHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'contenido') return;
      setPagina(RUTAS[hash] || 'inicio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', alCambiarHash);
    return () => window.removeEventListener('hashchange', alCambiarHash);
  }, []);

  const irA = (nuevaPagina) => {
    setPagina(nuevaPagina);
    if (window.location.hash !== `#${nuevaPagina}`) {
      window.location.hash = nuevaPagina;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cotizar = (id) => {
    setFicha(null);
    setProducto(id);
    irA('contacto');
    setTimeout(() => {
      document.getElementById('campo-nombre')?.focus({ preventScroll: true });
    }, 80);
  };

  return (
    <>
      <a className="saltar" href="#contenido">{t.saltar}</a>
      <Header t={t} idioma={idioma} setIdioma={setIdioma} pagina={pagina} irA={irA} />
      <main id="contenido">
        <div key={pagina} className="pagina-vista">
          {pagina === 'inicio' && (
            <>
              <Hero t={t} idioma={idioma} abrirFicha={setFicha} />
              <Figures t={t} idioma={idioma} />
              <News t={t} idioma={idioma} />
            </>
          )}
          {pagina === 'nosotros' && (
            <>
              <About t={t} idioma={idioma} />
              <Markets t={t} />
            </>
          )}
          {pagina === 'productos' && (
            <>
              <Products t={t} idioma={idioma} abrirFicha={setFicha} />
              <Calendar t={t} idioma={idioma} abrirFicha={setFicha} />
            </>
          )}
          {pagina === 'servicios' && (
            <>
              <Process t={t} idioma={idioma} />
              <Services t={t} idioma={idioma} cotizar={cotizar} />
            </>
          )}
          {pagina === 'sostenibilidad' && (
            <>
              <Sustainability t={t} idioma={idioma} />
              <Certifications t={t} />
            </>
          )}
          {pagina === 'contacto' && (
            <Contact t={t} idioma={idioma} producto={producto} setProducto={setProducto} />
          )}
        </div>
      </main>
      <Footer t={t} idioma={idioma} />
      <Whatsapp t={t} />
      <ProductDialog t={t} idioma={idioma} producto={ficha} cerrar={() => setFicha(null)} cotizar={cotizar} />
    </>
  );
}
