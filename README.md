# Diario Escolar | Redaccion de noticias

Aplicacion EdTech para guiar a estudiantes en la escritura de una noticia escolar. El recorrido combina modelamiento, reporteo, redaccion, revision formativa, insignias y cierre metacognitivo.

Aplicacion publicada: <https://diario-escolar-noticias.vercel.app/>

Repositorio: <https://github.com/Gabrilloensol/diario-escolar-noticias>

## Para docentes

1. Inicie la actividad desde la pantalla de proposito.
2. Pida al curso leer el modelo antes de escribir.
3. En la etapa de reporteo, cada estudiante debe reunir datos reales y una fuente.
4. En Redactar, "Usar mis datos" completa solo apartados vacios con informacion del reporteo. No inventa declaraciones ni reemplaza el texto del estudiante.
5. En Revisar, cada casilla requiere una evidencia escrita. Una nueva modificacion del texto reinicia las marcas, conservando las evidencias para revisarlas.
6. En Mi edicion, el estudiante reflexiona y descarga un resumen con sus evidencias. "Ver mi diario" abre la diagramacion y "Imprimir / PDF" imprime exclusivamente la noticia.

## Habilidades que refuerza

- Planificacion de escritura.
- Identificacion de estructura periodistica.
- Seleccion de informacion relevante.
- Redaccion clara y objetiva.
- Revision con criterios.
- Metacognicion y comunicacion de avances.

## Requisitos

- Node 20.19 o superior.
- npm 10 o superior.

## Desarrollo local

```bash
npm install
npm run dev
```

Luego abra la URL local que muestre la terminal.

Si Windows impide que esbuild acceda a una carpeta superior al proyecto, use el cargador de configuracion de Vite:

```bash
npm run dev -- --configLoader runner --host 127.0.0.1 --port 5173
```

## Build de produccion

```bash
npm run build
```

La carpeta generada para publicar es `dist`.
El mismo cargador alternativo se puede usar con `npm run build -- --configLoader runner`.

## Edicion del diario

- Cabecera, titular, bajada, firma, entrada, desarrollo por parrafos y fuentes.
- Composicion Clasica (dos columnas en escritorio) y Revista (una columna).
- Vista previa en vivo, edicion desde titular/entrada y lectura ampliada con cierre por Escape.
- Fotografia opcional JPG, PNG o WebP de hasta 8 MB; se reduce localmente a un maximo de 1600 px. Incluye descripcion accesible, pie y credito.
- Impresion A4 sin controles del taller; "Guardar como PDF" depende del dialogo de impresion del navegador.
- Borrador local compatible con la clave de almacenamiento v3. No hay servidor, cuentas ni sincronizacion entre dispositivos.
- Animaciones breves que respetan la preferencia de movimiento reducido.

## Misiones de redaccion

El pase de prensa muestra seis misiones y hasta 100 puntos de proceso. Los puntos se calculan a partir del estado actual: no aumentan al navegar, recargar ni repetir una accion. No son una nota ni certifican la veracidad o calidad del texto. Retirar datos puede dejar una mision pendiente.

En "Leer un modelo", tres retos trabajan atribucion de fuentes, informacion esencial y cohesion. Ofrecen pistas, explicaciones y reintentos sin limite de tiempo. Las respuestas se guardan junto al borrador local. "Ver misiones" muestra los requisitos y lleva a la etapa correspondiente.

La logica esta en `src/utils/missions.js`, las interacciones en `src/components/MissionDesk.jsx` y la evolucion visual en `src/newsroom.css`. Se agregan nueve pruebas de gamificacion en `tests/missions.test.js`, ademas de las seis pruebas editoriales.

## Identidad y entrega institucional

La cabecera y el diario incorporan los logos originales de la Escuela Rural Pullinque y SLEP Valdivia, sin recortes ni recoloracion. Se identifica Panguipulli y se acredita: "Aplicación elaborada por el profesor Gabriel Vergara." La configuracion esta en `src/data/institution.js`; los originales estan en `public/logos`.

"Entregar al profesor" y "Preparar entrega" abren una vista previa dirigida a `gabriel.vergara@eduvaldivia.gob.cl`. El estudiante puede copiar el texto, abrir su cliente de correo o descargar un borrador `.eml`. Para textos largos, el enlace abre solamente destinatario y asunto; el texto completo permanece disponible para copiar o descargar. Nunca se recorta silenciosamente.

La pauta y sus evidencias se incluyen solo si se selecciona la casilla. La reflexion personal, los puntos y la fotografia no se adjuntan. El estudiante confirma el envio fuera de la app: no hay servidor de correo, confirmacion de recepcion ni recompensa por abrirlo. Para entregar la diagramacion, debe guardar el PDF y adjuntarlo manualmente.

## Mesa de escritura

En Redactar, la noticia se trabaja por apartados: titular, bajada, entrada, desarrollo, cierre y pie de fotografia. Solo se muestra un campo a la vez; cambiar de apartado conserva los demas textos. Las marcas indican presencia de texto, no calidad ni aprobacion.

La vista previa destaca el apartado activo. Los lapices de la noticia abren el campo correspondiente; el pie se edita desde la imagen cuando hay fotografia. "Leer mi noticia" abre una lectura limpia, sin resaltados editoriales.

"Concentrarme" despeja la interfaz y mantiene el guardado visible. Se sale con "Volver al taller" o Escape. Cerrar primero una lectura ampliada con Escape no abandona la concentracion. En movil, el diario completo queda disponible desde el boton de lectura.

El cuaderno de reporteo se consulta al pie de la mesa. Las ayudas de conexion permiten explorar tiempo, adicion, contraste, causa y referentes sin insertar ejemplos en la noticia. "Usar mis datos" conserva su comportamiento: completa solo campos vacios.

Esta interfaz vive en `src/components/WritingDesk.jsx` y `src/writing.css`. No cambia el formato de guardado ni las reglas de misiones y entrega. Las celebraciones aparecen como avisos temporales para no desplazar la hoja al escribir.

## Recompensas visuales

La credencial personalizada, la ruta de seis misiones y los sellos crean una progresion visual. Las tarjetas aparecen de forma escalonada; cada nuevo sello activa una celebracion breve con estampado y particulas. Los efectos son finitos y se desactivan con la preferencia de movimiento reducido. No hay sonidos, destellos repetidos, clasificacion publica ni presion de tiempo.

Los estilos institucionales y de movimiento estan en `src/institutional.css`. Las ocho pruebas de `tests/delivery.test.js` se suman a las quince editoriales y de misiones: 23 pruebas en total.

## Verificacion local

```bash
npm test
npm run build -- --configLoader runner
```

Prueba manual: escribe titular, entrada y varios parrafos; abre "Ver mi diario"; cambia composicion y tamano; abre/cierra lectura ampliada; vuelve a redactar. Recarga y confirma que el borrador continua. Prueba una fotografia autorizada y revisa la vista previa de impresion antes de guardar el PDF.

Para la entrega, comprueba destinatario, contenido y pauta opcional antes de abrir el correo. Ensaya tambien un texto largo y verifica el archivo `.eml` en el cliente institucional. No uses noticias reales de estudiantes en pruebas de envio.

## Despliegue en Netlify

El proyecto incluye `netlify.toml` con el comando de build y la carpeta de publicacion. En Netlify use Node 20 o superior.

## Despliegue en Vercel

El proyecto incluye `vercel.json` con deteccion de Vite, compilacion mediante el cargador `runner`, salida `dist`, rutas SPA y cabeceras basicas. La carpeta `.vercel` se mantiene fuera de Git.

La incorporacion en `www.escuelaruralpullinque.cl` esta documentada en `INTEGRACION-INSTITUCIONAL.md`. Se recomienda una ficha que abra el recurso en una pestana nueva; el iframe queda como alternativa cuando el gestor institucional lo admita.

## Contenidos editables

La interfaz activa esta en `src/EditorialStudio.jsx`; `src/App.jsx` es su punto de entrada.

La composicion compartida por vista previa, lectura e impresion esta en `src/components/Newspaper.jsx`; sus estilos estan en `src/editorial.css`.

Los pasos, temas sugeridos, fuentes, modelo e insignias se editan en `src/data/learningPath.js`. Los criterios con evidencias y herramientas de cohesion estan en `src/utils/editorial.js`.

La logica de progreso, conteo, retroalimentacion e insignias esta en `src/utils/progress.js`.

## Cambios principales

- Migracion desde HTML/CSS/JS monolitico a Vite + React.
- Tailwind CSS como sistema visual.
- Lucide React para iconografia consistente.
- Framer Motion en transiciones de etapa.
- Persistencia con `localStorage`.
- Ruta de escritura con progreso de actividad y resumen final.
- Revision con evidencias y comparacion antes/despues; no se atribuye una calificacion automatica al texto.
- Interfaz mobile-first y accesible.
