// Datos de la empresa. Cambia todo lo de este archivo antes de publicar.
export const config = {
  marca: 'AgroDemo',
  correo: 'ventas@example.com',
  telefono: '+51 000 000 000',
  whatsapp: '', // solo números con código de país. Vacío = el botón lleva al formulario
  direccion: { es: 'Tu dirección, Perú', en: 'Your address, Peru' },
  // URL que recibe los formularios por POST (Formspree, tu API, etc.). Vacío = modo demostración
  formEndpoint: '',
  portada: ['campo', 'cosecha', 'cuadrilla'], // claves de src/data/photos.js
  enlaces: {
    reporte: '',
    lineaEtica: '',
    empleo: '',
    proveedores: '',
    linkedin: '',
    facebook: '',
    instagram: '',
    youtube: '',
  },
};

export const asset = (ruta) =>
  /^https?:\/\//.test(ruta) ? ruta : `${import.meta.env.BASE_URL}${ruta}`;
