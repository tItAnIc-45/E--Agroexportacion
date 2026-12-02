# Revisión del código

## Corregido

| Archivo | Problema | Solución |
| --- | --- | --- |
| `Contact.jsx`, `Footer.jsx` | Escribir durante el envío permitía enviar dos veces | Se conserva el estado "enviando" |
| `Footer.jsx` | El boletín mostraba el error del formulario de cotización | Mensaje propio |
| `Hero.jsx` | La foto saltaba al pausar o cambiar | El zoom se pausa donde está |
| `index.css` | El texto de portada no se leía sobre fotos claras | Velo más oscuro, medido con foto blanca |
| `Foto.jsx` | Las miniaturas descargaban fotos de 480 px | Se agregaron tamaños de 120 y 240 px |
| `send.js` | Un envío podía quedar esperando sin fin | Límite de 15 segundos |
| `Contact.jsx` | Se perdían los datos al cerrar la pestaña | Aviso antes de salir |
| `Products.jsx` | Una línea sin productos quedaba en blanco | Mensaje |
| `Hero.jsx` | El botón de WhatsApp tapaba los controles de las fotos | Se dejó espacio a su lado |
| `Header.jsx` | En celular el menú abierto pegaba la marca al borde | Margen en la cabecera |
| `index.css` | La tarjeta quedaba marcada después de tocarla | El contorno sale solo al usar teclado |
| Varios | Pautas de Vercel: marcas sin traducir, idioma del navegador, puntos suspensivos, estados al pasar el cursor | Aplicadas |

## Pendiente

| Dónde | Pendiente | Cuándo |
| --- | --- | --- |
| `src/data/photos.js` | Las fotos dependen del servidor de Unsplash | Antes de publicar, copiarlas a `public/img` |
| `src/components/send.js` | Sin protección contra envíos automáticos (spam) | Al conectar `formEndpoint` |
| `src/App.jsx`, `src/components/Products.jsx` | El idioma y el filtro no quedan en la dirección de la página | Si se quieren compartir enlaces |
| `index.html` | Las letras no se precargan | Optimización |
| `src/components/Footer.jsx` | El aviso "enlace por configurar" solo aparece con el cursor | Se resuelve al llenar `config.js` |
| `src/styles/index.css` | Algunos cambios de color tienen transición (las pautas prefieren mover y desvanecer) | Opcional |
| Proyecto | No incluye pruebas automáticas | Si la plantilla va a crecer |

## Reglas de las pautas que no se siguieron

Comillas curvas (el equipo usa rectas) y mayúscula en cada palabra de los títulos (en español no se usa).

## Qué está bien

No usa `dangerouslySetInnerHTML`, el enlace de correo codifica los datos, no hay claves en el código y los formularios tienen etiquetas, errores junto al campo y foco en el primero.

## Cómo se probó

Anchos de 375, 768, 1024 y 1280 px: sin desborde, sin zonas de toque pequeñas y sin fallas en axe (revisión automática de accesibilidad). Las pruebas usaron imágenes de relleno porque el entorno no podía descargar las fotos reales.
