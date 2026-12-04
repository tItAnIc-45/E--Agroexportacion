// Datos de la empresa. Cambia todo lo de este archivo antes de publicar.
export const config = {
  marca: 'AndesSur Export',
  correo: 'comercial@andessurexport.pe',
  telefono: '+51 1 440 2890',
  whatsapp: '51987654321', // solo números con código de país. Vacío = el botón lleva al formulario
  direccion: {
    es: 'Av. República de Panamá 3410, San Isidro, Lima, Perú',
    en: '3410 República de Panamá Ave., San Isidro, Lima, Peru',
  },
  // URL que recibe los formularios por POST (Formspree, tu API, etc.). Vacío = modo demostración
  formEndpoint: '',
  portada: ['campo', 'cosecha', 'cuadrilla'], // claves de src/data/photos.js
  enlaces: {
    reporte: '#sostenibilidad',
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