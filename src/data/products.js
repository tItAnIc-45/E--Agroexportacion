// Meses: 1 = enero ... 12 = diciembre. Son datos de ejemplo, usa tu calendario real.
// La foto de cada producto se define en photos.js con la clave "foto".
const todoElAnio = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export const products = [
  {
    id: 'palta', lineas: ['frescos', 'congelados'], foto: 'palta',
    meses: [3, 4, 5, 6, 7, 8, 9],
    es: { nombre: 'Palta', resumen: 'Pulpa cremosa y cáscara que aguanta el viaje.', variedades: 'Hass', presentaciones: 'Caja de 4 kg y 10 kg. Mitades y cubos congelados.' },
    en: { nombre: 'Avocado', resumen: 'Creamy flesh and a skin that travels well.', variedades: 'Hass', presentaciones: '4 kg and 10 kg boxes. Frozen halves and chunks.' },
  },
  {
    id: 'arandano', lineas: ['frescos', 'congelados'], foto: 'arandano',
    meses: [1, 2, 7, 8, 9, 10, 11, 12],
    es: { nombre: 'Arándano', resumen: 'Fruto firme, cosechado a mano y enfriado el mismo día.', variedades: 'Biloxi, Ventura, Sekoya', presentaciones: 'Clamshell de 125 g a 510 g. Congelado IQF (congelado rápido individual).' },
    en: { nombre: 'Blueberry', resumen: 'Firm berries, hand picked and cooled the same day.', variedades: 'Biloxi, Ventura, Sekoya', presentaciones: '125 g to 510 g clamshells. IQF (individually quick frozen).' },
  },
  {
    id: 'uva', lineas: ['frescos'], foto: 'uva',
    meses: [1, 2, 3, 10, 11, 12],
    es: { nombre: 'Uva de mesa', resumen: 'Racimos parejos, con y sin pepa.', variedades: 'Red Globe, Sweet Globe, Autumn Crisp', presentaciones: 'Caja de 8,2 kg en bolsa o clamshell.' },
    en: { nombre: 'Table grapes', resumen: 'Even bunches, seeded and seedless.', variedades: 'Red Globe, Sweet Globe, Autumn Crisp', presentaciones: '8.2 kg boxes with bags or clamshells.' },
  },
  {
    id: 'mango', lineas: ['frescos', 'congelados', 'conservas'], foto: 'mango',
    meses: [1, 2, 3, 11, 12],
    es: { nombre: 'Mango', resumen: 'De los valles del norte, con poca fibra.', variedades: 'Kent, Edward', presentaciones: 'Caja de 4 kg. Cubos congelados y conserva en almíbar.' },
    en: { nombre: 'Mango', resumen: 'Low fibre fruit from the northern valleys.', variedades: 'Kent, Edward', presentaciones: '4 kg boxes. Frozen dices and canned slices.' },
  },
  {
    id: 'mandarina', lineas: ['frescos'], foto: 'mandarina',
    meses: [3, 4, 5, 6, 7, 8, 9, 10],
    es: { nombre: 'Mandarina', resumen: 'Fácil de pelar y de sabor dulce.', variedades: 'Satsuma, Murcott, Tango', presentaciones: 'Caja de 10 kg y malla de 1 kg.' },
    en: { nombre: 'Mandarin', resumen: 'Easy to peel, with a sweet flavour.', variedades: 'Satsuma, Murcott, Tango', presentaciones: '10 kg boxes and 1 kg nets.' },
  },
  {
    id: 'esparrago', lineas: ['frescos', 'congelados', 'conservas'], foto: 'esparrago',
    meses: todoElAnio,
    es: { nombre: 'Espárrago', resumen: 'Verde y blanco, calibrado por diámetro.', variedades: 'UC 157', presentaciones: 'Atados de 450 g, congelado y frasco.' },
    en: { nombre: 'Asparagus', resumen: 'Green and white, graded by diameter.', variedades: 'UC 157', presentaciones: '450 g bunches, frozen and jarred.' },
  },
  {
    id: 'granada', lineas: ['frescos'], foto: 'granada',
    meses: [3, 4, 5, 6],
    es: { nombre: 'Granada', resumen: 'Grano rojo intenso y buena vida en anaquel.', variedades: 'Wonderful', presentaciones: 'Caja de 3,8 kg.' },
    en: { nombre: 'Pomegranate', resumen: 'Deep red arils and a long shelf life.', variedades: 'Wonderful', presentaciones: '3.8 kg boxes.' },
  },
  {
    id: 'cacao', lineas: ['cacao'], foto: 'cacao',
    meses: todoElAnio,
    es: { nombre: 'Cacao', resumen: 'Grano fermentado de origen amazónico.', variedades: 'Criollo, CCN-51', presentaciones: 'Grano, nibs, manteca y polvo.' },
    en: { nombre: 'Cacao', resumen: 'Fermented beans of Amazon origin.', variedades: 'Criollo, CCN-51', presentaciones: 'Beans, nibs, butter and powder.' },
  },
];

// Productos que aparecen en el calendario de campaña
export const delCalendario = ['palta', 'arandano', 'uva', 'mango', 'mandarina', 'granada', 'esparrago']
  .map((id) => products.find((p) => p.id === id));
