# Sistema de diseño

Los valores viven en `src/styles/tokens.css`. Para cambiar la marca se edita ese archivo.

## Tokens

| Grupo | Nombres | Uso |
| --- | --- | --- |
| Base (60 %) | `--blanco` | Fondo de la página |
| Superficies (30 %) | `--superficie`, `--borde`, `--oscuro`, `--oscuro-2` | Secciones alternas, marcos, cabecera de tablas, pie |
| Acento (10 %) | `--acento`, `--acento-oscuro`, `--acento-suave`, `--acento-claro` | Botones, enlaces, campaña y foco |
| Texto | `--tinta`, `--tinta-suave`, `--texto-inverso` | Lectura |
| Estado | `--error`, `--borde-campo` | Formularios |
| Velos | `--velo-portada`, `--velo-pie`, `--velo-seccion` | Texto sobre foto |
| Letra | `--titulo`, `--cuerpo`, pesos 400, 500 y 600 | Archivo y Source Sans 3 |
| Tamaños | `--t-meta` (12 px) a `--t-h1` | 12 px solo para las letras de los meses |
| Espacio | `--e-1` a `--e-16`, `--e-seccion` | Múltiplos de 4 px |
| Forma | `--r-control` (4 px), `--r-caja` (6 px), `--sombra` | Botones, campos, cajas |
| Movimiento | `--d-rapido`, `--d-medio`, `--d-lento`, `--curva` | Transiciones |

## Componentes

| Componente | Variantes | Estados |
| --- | --- | --- |
| Botón (`.boton`) | principal, claro, borde, línea | normal, cursor encima, presionado, foco |
| Filtro | línea de producto | normal, cursor encima, elegido, foco |
| Tarjeta de producto | con foto y meses de campaña | normal, cursor encima, foco |
| Foto (`Foto.jsx`) | decorativa, con descripción | cargada, falló (muestra dibujo o color) |
| Portada (`Hero.jsx`) | una o varias fotos | en movimiento, en pausa, movimiento reducido |
| Tabla (`.tabla`) | calendario, mercados | se desplaza dentro de su marco en pantallas angostas |
| Calendario | por mes | mes elegido, en campaña, fuera de campaña |
| Ficha (`ProductDialog.jsx`) | diálogo nativo | abierta, cerrada con Esc, botón o fondo |
| Campo de formulario | texto, correo, lista, área | normal, cursor encima, foco, error |

El botón de enviar nunca se desactiva: al tocarlo con errores lleva al primer campo pendiente.

## Reglas

- Una acción conserva el mismo nombre en toda la página ("Pedir cotización").
- Texto sobre foto siempre con velo.
- Con movimiento reducido no hay zoom, conteo ni cambio automático.
- La numeración solo se usa en el proceso, porque es una secuencia.
- Un solo color de acento. Los bordes separan antes que las sombras.
- Tres cortes de pantalla: 1180, 1024 y 640 px.

## Auditoría (noviembre de 2026)

| Revisión | Resultado |
| --- | --- |
| Colores sueltos en `index.css` | Ninguno, todos pasaron a tokens |
| Pesos de letra | Tres (400, 500, 600) |
| Colores en `Art.jsx` | 46, propios de los dibujos de respaldo |
| Medidas en px escritas a mano en `index.css` | 86, tamaños de piezas (fotos, columnas, iconos) |
| `index.html` | El ícono y el color del navegador repiten valores porque no leen CSS |
