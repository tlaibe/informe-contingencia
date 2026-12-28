# Guía editorial y de producción · Radar Informativo

Esta guía la sigue la tarea automática de cada domingo, y sirve también para quien prepare una edición a mano. Si cambia el criterio editorial, se edita este archivo.

## El producto

- **Qué es:** informe semanal de Ingeniería Institucional para dirigentes sindicales y gremiales, nacionales y regionales, sobre todo del sector público.
- **Bajada:** "Lo que todo dirigente necesita saber para empezar la semana."
- **Formatos:** sitio web (este repositorio, con GitHub Pages) y carrusel de 5 imágenes (1080 × 1350), que también se descarga como un PDF con todas las láminas.
- **Ciclo:** se prepara el domingo y queda listo a las 21:00 como **borrador**. Se publica cuando Tomás Laibe o Andrés Smith lo aprueban, y se distribuye el lunes a primera hora.
- **Secciones, en este orden:**
  1. Datos en fácil (economía sobre todo, pero no solo: también otros datos duros de la semana)
  2. Resumen político
  3. Seguimiento legislativo
  4. Noticias de la semana

## Criterios de escritura

- Español de Chile, claro y directo. El público **no** es experto en economía: cero jerga técnica, sin siglas sin explicar y pocas cifras. Lo que importa es "qué significa para un dirigente".
- Tono serio y responsable, sin consignas ni adjetivos panfletarios. El análisis puede ser crítico, pero siempre debe estar respaldado por datos o hechos verificables.
- Pieza de libre distribución para gremios de distintas sensibilidades: no tomar partido por partidos ni por figuras. Describir lo que hacen el Gobierno, la oposición y el Congreso, y explicar qué implica para los trabajadores.
- **Toda cifra debe tener fuente** (INE, Banco Central, Dipres, Senado o Cámara, encuestas con nombre y fecha, prensa identificada). **Los datos se toman de la fuente primaria** (el comunicado del INE o del Banco Central, el informe de la encuestadora, el comunicado oficial de la organización), no de la prensa que los reproduce; la prensa se cita solo si no hay fuente primaria disponible. Si un dato no se pudo confirmar, no se pone. Se usa la cifra exacta, no aproximaciones del tipo "algo más de".
- **Comparar peras con peras:** no mezclar inflación promedio anual con inflación a diciembre, ni cifras nominales con reales, sin aclararlo.
- Fechas: "9 nov" o "9–12 nov" en el carrusel, y "9 de noviembre" en el sitio.
- **Solo lo nuevo de la semana.** Antes de escribir, leer completa la edición anterior y compararla con lo que se encontró. Cada sección (resumen, frentes, datos y noticias) parte de la pregunta "¿qué pasó o cambió desde el lunes pasado?". No se repite una cifra, un titular, una noticia ni un texto ya publicado, salvo que haya un hecho nuevo, y en ese caso se dice explícitamente qué cambió. Si un tema no tuvo novedades, se acorta o se saca.
- **Priorizar por relevancia, no por volumen.** Se destaca lo que más afecta a los dirigentes esa semana (plazos, votaciones, anuncios, datos que cambian su situación), no lo que más aparece en prensa.

## Fuentes que se revisan cada semana

- **Congreso:** senado.cl y camara.cl (tramitación, tabla de la semana, comisiones, plazos de indicaciones). Durante la discusión del Presupuesto, también la Comisión Especial Mixta y las subcomisiones.
- **Seguimiento legislativo, revisión obligatoria cada semana** (pedido de Tomás, 21 dic 2026). Se revisan siempre estas tres portadas de noticias, buscando lo de los últimos 7 días:
  - Senado: https://www.senado.cl/comunicaciones/noticias
  - Cámara: https://www.camara.cl/prensa/prensa_cms.aspx (las notas quedan en `camara.cl/cms/AAAA/MM/DD/...`; los resúmenes semanales de Sala y comisiones salen los viernes)
  - Diario Constitucional, sección Legislativo: https://www.diarioconstitucional.cl/legislativo (mociones nuevas, leyes publicadas e informes de la Corte Suprema)
  Si una página no carga, se buscan sus notas por título o por dominio y se deja constancia en las dudas del aviso de revisión.
- **Ejecutivo:** Hacienda y Dipres (Presupuesto, Informe de Finanzas Públicas, reajuste), Diario Oficial (leyes publicadas), SII (circulares).
- **Datos:** INE (desempleo de la ENE, IPC; las fechas de publicación están en su calendario), Banco Central (Imacec, IPoM, reuniones de política monetaria, Encuesta de Expectativas Económicas).
- **Encuestas:** Cadem (semanal) y Pulso Ciudadano, entre otras, siempre citando nombre y fecha.
- **Mundo gremial:** Mesa del Sector Público, ANEF, CUT, gremios de salud y educación.
- **Prensa:** La Tercera, Emol, Diario Financiero, BioBioChile, CNN Chile, El Mostrador, Radio U. de Chile, Cooperativa y prensa regional cuando sea relevante.

## Estructura de datos

Cada edición vive en `ediciones/AAAA-MM-DD/edicion.json`. La fecha es el **lunes** en que se distribuye. La lista de ediciones está en `ediciones/index.json`. Una edición con `"archivo": false` no aparece en el selector ni en "Ediciones anteriores", que se oculta si no hay ediciones previas.

Como plantilla se usa la edición anterior: se copia su `edicion.json` y se actualiza todo su contenido. Los campos son:

- `id`, `numero` (correlativo), `estado` (`"borrador"` o `"publicada"`), `rango` (por ejemplo, "9 al 13 de noviembre de 2026").
- `portada.kicker` ("Edición N° 2 · 9 al 13 de noviembre 2026") y `portada.bajada` (se mantiene).
- `resumen.items`: exactamente 3, cada uno con `cifra` (un número llamativo, como "22%"), `etiqueta` (2 a 5 palabras), `titulo` (hasta unos 40 caracteres) y `texto` (hasta unos 230 caracteres, con la fuente entre paréntesis). Además, `resumen.cierre_titulo` ("Lo clave de la semana": la idea que amarra lo más importante de la semana) y `resumen.cierre` (hasta unos 200 caracteres).
- `frentes`: los temas legislativos o administrativos en seguimiento. Cada uno lleva:
  - Para el sitio: `frente`, `pasos` (etapas separadas por `|`), `paso_actual` (empieza en 1), `en_que_va`, `que_viene`, `que_hacer` y `detalle` (opcional, más extenso).
  - Para el carrusel, en `carrusel`: `titulo`, `etiqueta` (la etapa, en pocas palabras), `color` (`"naranjo"` si hay una urgencia o algo en juego esta semana, `"azul"` si está en implementación o estable), `texto` (hasta unos 230 caracteres; se puede usar `**negrita**` en cifras clave) y `proximo` (el próximo hito con fecha).
  - Se arrastran los de la semana anterior: se actualizan, se sacan los cerrados y se agregan los nuevos relevantes para trabajadores del sector público. Máximo 4 con `carrusel`.
- `economia.indicadores` (sección "Datos en fácil"): exactamente 4, en lenguaje simple. **No repetir los datos de la edición anterior**: cada semana se eligen los 4 datos más relevantes de esa semana; un dato ya publicado solo se repite si cambió o si es indispensable, y se explica qué hay de nuevo. Puede llevar `economia.titulo` (título de la lámina; por defecto "Los datos de la semana"). Cada uno con `pregunta`, `valor`, `semaforo` (`rojo`, `amarillo` o `verde`), `estado` (2 a 4 palabras), `texto` (hasta unos 130 caracteres) y `fuente` (corta, hasta unos 45 caracteres, con medio o institución y fecha, por ejemplo "INE, desempleo ago–oct (27 nov)": se muestra al pie de cada recuadro del carrusel, para que se sepa de dónde viene cada dato). Además, `economia.sintesis` (hasta unos 230 caracteres, que amarre los 4 datos) y `economia.fuentes`.
- `noticias`: entre 10 y 18 notas, con `fecha` (AAAA-MM-DD), `tema`, `medio`, `titulo`, `resumen` (una línea propia) y `url` (https). Exactamente 6 llevan `carrusel: true` y `orden_carrusel` del 1 al 6; pueden llevar `titulo_carrusel` si el titular original es muy largo (máximo unos 95 caracteres).

## Producción paso a paso

1. Leer la edición anterior completa y anotar qué se publicó. Luego investigar la semana con las fuentes de arriba: qué pasó, qué viene en los próximos 7 días y qué datos se publicaron. Quedarse solo con lo nuevo o lo que cambió.
2. Crear `ediciones/<lunes>/edicion.json` con `estado: "borrador"` y agregarla a `ediciones/index.json` con el mismo estado.
3. Generar el carrusel con `node scripts/generar-carrusel.js <lunes>`. El script deja los PNG, el PDF (`radar-informativo-<lunes>.pdf`) y la página de descarga. Si avisa de desbordes, acortar los textos indicados y repetir hasta que no haya avisos. Para rehacer solo el PDF de una edición ya publicada, sin tocar sus imágenes: `node scripts/generar-carrusel.js <id> --solo-pdf`.
4. Revisar las imágenes generadas, mirándolas, antes de dar la edición por lista.
5. Hacer commit y push a `main`. El borrador queda visible solo en `?ed=<lunes>`; la portada del sitio sigue mostrando la última edición publicada.
6. Enviar el aviso de revisión, con el link del borrador, las 5 imágenes, un resumen de los cambios respecto de la semana anterior, la lista de lo que se mantuvo de la edición anterior y por qué, y las dudas o datos que no se pudieron confirmar.
7. **Publicar solo con aprobación explícita:** cambiar `estado` a `"publicada"` en `edicion.json` y en `index.json`, y hacer commit y push. Desde ese momento la edición pasa a ser la vigente en la portada.
8. **Al publicar, siempre queda el PDF del carrusel** (`ediciones/<lunes>/carrusel/radar-informativo-<lunes>.pdf`, pedido de Tomás, 28 dic 2026). El PDF es **solo del carrusel** (las 5 láminas), no del sitio completo. Si se cambió algo después de generar el carrusel, volver a correr el script antes de publicar para que PNG y PDF coincidan.

## Registro de correcciones

Cada corrección de fondo que hacen Tomás o Andrés a un borrador se anota aquí como regla, para que no se repita. Antes de preparar una edición, leer esta lista.

- **1 dic 2026:** los borradores repetían información de la semana anterior. Regla: comparar siempre con la edición anterior y publicar solo lo nuevo o lo que cambió (ver "Criterios de escritura").
- **13 dic 2026:** el borrador de la Edición N° 6 volvía a anunciar fechas y montos ya publicados (horario de la votación del 14 dic, bono de $180.000, plazo del 10 de enero, asignación de Juan Fernández) y mantenía en el carrusel un frente sin novedades. Regla: revisar campo por campo, incluidos `que_viene`, `detalle`, `proximo` y los textos del carrusel, contra las ediciones anteriores. Una fecha, un plazo o un monto ya anunciados no se repiten salvo que hayan cambiado, y un frente sin novedades sale del carrusel.

- **21 dic 2026:** el borrador de la Edición N° 7 repetía noticias del mismo tema (dos sobre no renovación de contratas, dos sobre el Banco Central) e incluía una nota sin relación con el contenido ni información útil (Kast y "no tuvimos paros"). Regla: en `noticias`, **una sola nota por tema**; si hay varias, se elige la más completa o la fuente primaria y el resto del detalle va en el frente o en el resumen. Cada nota debe relacionarse con el contenido del boletín y aportar información útil para un dirigente; las declaraciones sin consecuencias concretas no entran.

## Estadísticas de visitas

- El sitio y las páginas del carrusel cuentan visitas con GoatCounter (sin cookies): https://radar-ii.goatcounter.com
- Las descargas de láminas se registran como `descarga/AAAA-MM-DD/nombre-de-la-lámina`.
- Para saber qué canal funciona mejor, se distribuye un link por canal agregando `?ref=`: por ejemplo `?ref=whatsapp`, `?ref=linkedin`, `?ref=correo`. En una edición específica: `?ed=AAAA-MM-DD&ref=whatsapp`.

## Cambios al diseño del sitio

- Si se modifica `assets/site.css`, `assets/site.js` o `assets/comun.js`, subir la versión `?v=` con que los carga `index.html`. Si no, los navegadores siguen usando la copia antigua y el sitio se ve o funciona mal (pasó el 28 dic 2026 con el botón de descarga).

## Links útiles

- Sitio: https://tlaibe.github.io/informe-contingencia/
- Suscripción: `suscribete/` en el sitio. Es un formulario propio que guarda las respuestas en un Google Form (desde el 28 dic 2026; antes redirigía a Tally, https://tally.so/r/RWzeRj). La dirección del Google Form y los números `entry.` de cada pregunta están al inicio de `suscribete/index.html`. Si se cambia una pregunta u opción en Google, hay que actualizarla también ahí, con el mismo texto exacto. El WhatsApp es obligatorio: sin él no se puede enviar el Radar.
- Una edición: `https://tlaibe.github.io/informe-contingencia/?ed=AAAA-MM-DD`
- Carrusel de una edición: `https://tlaibe.github.io/informe-contingencia/ediciones/AAAA-MM-DD/carrusel/`
- Vista previa de las láminas sin exportar: `plantillas/carrusel.html?ed=AAAA-MM-DD`

## Ediciones especiales

Para temas urgentes que no esperan al lunes (por ejemplo, la edición sobre despidos del 3 de diciembre de 2026).

- Carpeta `ediciones/AAAA-MM-DD-especial/` con un `edicion.json` que lleva `"tipo": "especial"` y los bloques `portada`, `global`, `historias`, `servicio`, `sindical` (opcional), `que_hacer` y `fuentes`. Usa `ediciones/2026-12-03-especial/edicion.json` como modelo.
- En `ediciones/index.json` se agrega con `"tipo": "especial"` y `"tema"`. No reemplaza a la edición semanal vigente: aparece en el selector y en el archivo, y mientras sea la más reciente publicada la portada muestra un aviso que enlaza a ella.
- Carrusel: `node scripts/generar-carrusel.js AAAA-MM-DD-especial` (usa `plantillas/especial.html`, 6 láminas).
- Se publica igual que una semanal: solo con aprobación explícita, cambiando `estado` a `"publicada"` en ambos archivos.
