# Validacion del rediseño editorial

## Mesa de escritura y concentracion (segunda iteracion, 2026-09-08)

Nuevos: `src/components/WritingDesk.jsx`, `src/writing.css`. Modificados: `src/EditorialStudio.jsx`, `src/components/Newspaper.jsx`, `src/main.jsx`, `README.md` y este informe.

Se reemplaza el formulario largo de Redactar por seis apartados con un campo visible. Se agregan seleccion sincronizada con la vista previa, lapices para mas secciones del diario, lectura desde la mesa, consulta del reporteo, ayudas de cohesion seleccionables y modo concentracion. Las celebraciones flotan sin desplazar el documento.

Verificacion manual en navegador:

- Escritura en los seis apartados, conservacion al navegar y persistencia tras recargar.
- Entrada y desarrollo conservan los parrafos originales; la mision de escritura se sigue activando.
- Seleccionar Desarrollo resalta el cuerpo en la vista previa y enfoca su campo. El lapiz de Bajada abre su apartado.
- Lectura ampliada desde la mesa: Escape cierra solo el dialogo y devuelve el foco a "Leer mi noticia", conservando concentracion.
- Escape fuera de un dialogo y "Volver al taller" abandonan concentracion. Ir a Revisar desde el ultimo apartado tambien restaura el taller.
- Una sola superficie editable visible, controles sin desbordamiento horizontal en escritorio y vista estrecha. Lectura ampliada movil sin desbordamiento de contenido.
- Las ayudas de Contraste muestran su explicacion sin modificar el texto.
- La entrega conserva el titular y pie escritos con el nuevo editor; no se abrio ni envio ningun correo.
- Se retiraron los seis textos ficticios y se comprobo que todos los apartados quedaron vacios, sin reiniciar otros datos.
- Consola final sin errores ni advertencias. Las 23 pruebas existentes siguen aprobadas y la compilacion se verifica con `runner`.

Se mantienen los limites anteriores: sin calificacion semantica, sin prueba con lector de pantalla real, y PDF/cliente institucional pendientes de validacion externa. El modo concentracion no se persiste; recargar vuelve al taller, conservando el texto.

## Identidad, entrega y movimiento (2026-09-08)

- Logos originales de Escuela Rural Pullinque y SLEP Valdivia incorporados mediante archivos locales, con `object-fit: contain`. Carga comprobada en cabecera y diario.
- Escuela, comuna y credito del profesor Gabriel Vergara presentes en interfaz y composicion compartida para impresion.
- Dialogo de entrega con destinatario fijo, vista previa completa, pauta opcional, copia, enlace mailto y descarga EML. No envia mensajes por si mismo ni afirma recepcion.
- Credencial personalizada, seis nodos de mision, aparicion escalonada de tarjetas y celebracion finita de sello con ocho particulas. Comprobados el disparo del sello, el nombre de su animacion y una sola iteracion en las seis tarjetas.
- CSS y Framer Motion respetan movimiento reducido. La regla CSS fue inspeccionada; falta prueba con la preferencia del sistema activada y un lector de pantalla real.
- Pruebas de navegador: borrador vacio deshabilita la entrega; borrador corto produce mailto completo; texto extenso conserva mas de 5.000 caracteres en la vista previa y omite el cuerpo del enlace; pauta opcional visible; Escape cierra y devuelve el foco; acceso desde el cierre de actividad operativo.
- Vista estrecha y escritorio sin desbordamiento horizontal del documento. Logos sin recorte, dialogo con desplazamiento vertical. La navegacion de etapas tiene desplazamiento horizontal propio en movil.
- Se retiraron titular, entrada y desarrollo ficticios usados en QA. La noticia queda vacia como estaba antes de las pruebas, sin reiniciar otros datos guardados.
- 23 pruebas automaticas aprobadas: 6 editoriales, 9 de misiones y 8 de entrega. Incluyen cuerpo largo completo en MIME, Unicode, plegado de cabeceras, ausencia de inyeccion de cabeceras y ausencia de mutaciones.
- Build de produccion correcto con el cargador `runner`. Hubo un error transitorio del WebSocket de Vite al conectar inicialmente; no aparecieron nuevos errores o advertencias tras la recarga final.

Archivos nuevos: `src/data/institution.js`, `src/components/InstitutionBrand.jsx`, `src/components/DeliveryDialog.jsx`, `src/utils/delivery.js`, `src/institutional.css`, `tests/delivery.test.js` y dos originales en `public/logos`.

Archivos modificados en este hito: `src/EditorialStudio.jsx`, `src/components/Newspaper.jsx`, `src/components/MissionDesk.jsx`, `src/main.jsx`, `README.md` y este informe.

Pendiente de validacion externa: apertura del EML en el cliente institucional, entrega real consentida y paginacion del PDF en Chrome/Edge. No se envio ningun correo de prueba. Los puntos no certifican dominio curricular, veracidad ni mejora semantica.

## Evolucion visual y misiones

Se agrega una identidad de sala de redaccion con acento carmesi, credencial de prensa, seis sellos de proceso y tres retos sobre fuentes, entrada y cohesion. Los sellos se reflejan tambien en el resumen descargable. No se instalaron dependencias.

Nuevos archivos: `src/components/MissionDesk.jsx`, `src/utils/missions.js`, `src/newsroom.css` y `tests/missions.test.js`. Se actualizan `src/EditorialStudio.jsx`, `src/main.jsx`, `src/utils/progress.js` y la documentacion.

Quince pruebas automaticas aprobadas: las seis editoriales anteriores y nueve sobre reglas de misiones. Se comprueba que navegar o recargar no acumula puntos, que se requieren evidencias, que retirar datos revierte el sello y que no se exigen fotografias ni datos personales.

Prueba de navegador: respuesta incorrecta con pista, tres respuestas correctas, sello de 15 puntos, recarga sin duplicacion ni nueva celebracion, reintentos, accesos que cierran la coleccion y vista estrecha sin desbordamiento. Se retiraron las respuestas de prueba. Consola sin errores ni advertencias durante estas comprobaciones.

Los puntos se basan en acciones y presencia de datos, no en una evaluacion semantica del texto. Los retos son fijos y sus respuestas no certifican dominio curricular. Se mantiene pendiente la validacion del PDF fuera del navegador integrado.

## Alcance

Se conserva la version `diario-escolar-noticias-profesional`. La copia compacta tiene 29 archivos de proyecto identicos al ZIP de respaldo. La eliminacion de esa carpeta fue rechazada por la politica de ejecucion; no se elimino.

## Cambios

- `src/App.jsx`: entrada unica a la nueva interfaz.
- `src/EditorialStudio.jsx` (nuevo): seis etapas, mesa de edicion, lectura ampliada, persistencia y fotografia local.
- `src/components/Newspaper.jsx` (nuevo): composicion compartida de noticia, modelo, lectura e impresion.
- `src/editorial.css` (nuevo): sistema visual editorial y adaptacion responsive/A4.
- `src/styles.css`: base simplificada; se retiran los efectos decorativos anteriores.
- `src/main.jsx`: carga los estilos editoriales.
- `src/utils/editorial.js` (nuevo): transferencia de datos sin invenciones, criterios con evidencias y herramientas de cohesion.
- `src/utils/progress.js`: exportacion de evidencias y credito fotografico.
- `src/data/learningPath.js`: modelo ficticio corregido y textos de actividad.
- `tests/editorial.test.js` (nuevo), `package.json`, `README.md`: pruebas y documentacion.

## Verificado

- Compilacion con `npm run build -- --configLoader runner`.
- Seis pruebas con el ejecutor nativo de Node: datos vacios, preservacion de texto, atribucion de citas, datos esenciales, ausencia de mutaciones y claves de revision compatibles.
- Vista Clasica en dos columnas en escritorio y Revista en una; tamano de lectura ampliado.
- Pantalla estrecha sin desbordamiento horizontal del documento.
- Modo lectura: apertura, cierre y retorno del foco al boton de origen.
- Una evidencia habilita su casilla; modificar la noticia desmarca la revision sin borrar la evidencia. Borrar la evidencia deshabilita su casilla.
- Persistencia de texto, fotografia y metadatos tras recargar.
- Importacion de PNG local mediante el selector, visualizacion completa sin recorte y retirada de la imagen de prueba.
- Cierre con texto vacio muestra "En proceso", no "Listo para publicar".
- Sin errores ni advertencias en la consola durante la comprobacion final del navegador.
- Se retiraron todos los textos y la imagen temporales usados para las pruebas.

## Limites de esta validacion

La impresion A4 tiene estilos especificos, pero el navegador integrado no expuso la vista previa ni el PDF resultante. Falta comprobar paginacion de textos largos y fotografia en la impresion de Chrome o Edge. No se realizaron pruebas con un lector de pantalla real ni con todos los formatos/tamaños de imagen. El progreso mide actividad completada, no dominio curricular ni veracidad automatica de una noticia.
