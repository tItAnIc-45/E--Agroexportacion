# Plantilla libre de agroexportación

Página para una empresa agroexportadora, en español e inglés. Hecha con React y Vite. La marca "AgroDemo" y todos los datos son de ejemplo.

## Cómo usarla

Necesitas Node.js 20.19, 22.12 o una versión posterior.

```bash
npm install
npm run dev       # ver en tu computadora
npm run build     # crea la carpeta dist para publicar
```

Para publicar sube el repositorio a Vercel o Netlify. El comando es `npm run build` y la carpeta de salida es `dist`.

## Qué editar

| Quiero cambiar | Archivo |
| --- | --- |
| Marca, correo, teléfono, WhatsApp y enlaces | `src/config.js` |
| Productos y meses de campaña | `src/data/products.js` |
| Textos, cifras, noticias y certificaciones | `src/data/i18n.js` |
| Sección "Nosotros" y tabla de mercados | `nosotros` y `mercados` en `src/data/i18n.js` |
| Orden del menú | `src/data/sections.js` |
| Colores, letras y espacios | `src/styles/tokens.css` |
| Fotos | `src/data/photos.js` |
| Fotos de la portada | `portada` en `src/config.js` |
| Nombre y descripción para buscadores | `index.html` |
| Titular de la licencia | `LICENSE` |

Los formularios están en modo demostración. Para recibirlos, pon en `formEndpoint` la dirección de un servicio como Formspree o la de tu propia API (interfaz de programación).

## Fotos

La plantilla carga fotos reales desde Unsplash, así que necesita internet. Si una no carga, se muestra un dibujo o un color en su lugar.

Para usar una propia, cópiala a `public/img` y en `src/data/photos.js` cambia `src` por la ruta (por ejemplo `img/campo.jpg`). Actualiza también el autor y la descripción.

## Antes de publicar

- Reemplaza cifras, meses, variedades y noticias por los reales.
- Cambia los textos de "Nosotros" y la tabla de mercados, que son de ejemplo.
- Deja solo las certificaciones vigentes de la empresa.
- Agrega la política de privacidad, porque el formulario pide datos personales.
- Usa fotos propias o con licencia.

## De dónde salió la estructura

| Referencia | Idea que se tomó |
| --- | --- |
| Camposol | Recetas y reporte de sostenibilidad |
| Danper | Compromisos y frase de gerencia |
| Beta | Recorrido del campo al destino y certificaciones |
| Virú | Líneas frescos, congelados y conservas |
| Peru.info | Superalimentos como el arándano y el cacao |
| Agrokasa | Cifras visibles y disponibilidad por mes |
| Machu Picchu Foods | Marca propia, venta a granel y botón de WhatsApp |

No se copiaron textos, fotos ni logotipos de esos sitios. Los dibujos de respaldo son propios de esta plantilla. Las letras (Archivo y Source Sans 3) tienen licencia SIL Open Font License.

Si el posicionamiento en buscadores es la prioridad y habrá muchas páginas, conviene pasarla a Astro, que permite reutilizar estos componentes de React.

## Créditos de las fotos

Tienen la [licencia de Unsplash](https://unsplash.com/license). La licencia MIT cubre el código, no las fotos.

| Clave | Autor | Archivo |
| --- | --- | --- |
| `campo` | Dan Meyers | [ver](https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1200) |
| `vinedo` | Dan Meyers | [ver](https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=1200) |
| `cosecha` | Land O'Lakes, Inc. | [ver](https://images.unsplash.com/photo-1761839259494-71caddcdd6b3?w=1200) |
| `cuadrilla` | alexandr Kornienko | [ver](https://images.unsplash.com/photo-1761634373241-5abcfcaa0c39?w=1200) |
| `tierra` | Gabriel Jimenez | [ver](https://images.unsplash.com/photo-1492496913980-501348b61469?w=1200) |
| `vivero` | Land O'Lakes, Inc. | [ver](https://images.unsplash.com/photo-1761839257946-4616bcfafec7?w=1200) |
| `palta` | Lucas Rosin | [ver](https://images.unsplash.com/photo-1632606325750-5749c9ff78e2?w=1200) |
| `paltaCorte` | Bethany Randall | [ver](https://images.unsplash.com/photo-1597756900679-3aa58197371f?w=1200) |
| `arandano` | Jason Mitrione | [ver](https://images.unsplash.com/photo-1624057855662-4a182579af3b?w=1200) |
| `uva` | You Le | [ver](https://images.unsplash.com/photo-1767416901111-0296234e0f77?w=1200) |
| `mango` | Jacqueline Brandwayn | [ver](https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=1200) |
| `mangoRama` | Allec Gomes | [ver](https://images.unsplash.com/photo-1732472581875-89ff83f18439?w=1200) |
| `mangoPlato` | Desirae Hayes-Vitor | [ver](https://images.unsplash.com/photo-1635716279493-d1e30afc25a0?w=1200) |
| `mandarina` | Jacqueline Brandwayn | [ver](https://images.unsplash.com/photo-1743071877775-87d87793c8b4?w=1200) |
| `esparrago` | Art Rachen | [ver](https://images.unsplash.com/photo-1629875235163-2e52306e4018?w=1200) |
| `granada` | Jonas Renner | [ver](https://images.unsplash.com/photo-1541344999736-83eca272f6fc?w=1200) |
| `cacao` | Aleksandar Popovski | [ver](https://images.unsplash.com/photo-1743252878695-367d69dc87a8?w=1200) |

El sistema de diseño está en [DESIGN.md](DESIGN.md) y la revisión del código en [REVISION.md](REVISION.md).
