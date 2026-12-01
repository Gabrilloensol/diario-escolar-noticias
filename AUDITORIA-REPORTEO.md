# Auditoría del taller de reporteo

Se revisó la versión `diario-escolar-noticias-profesional`, incluido el flujo desde elegir un tema hasta editar, imprimir y preparar la entrega.

## Hallazgos atendidos

- **Autenticidad del reporteo.** Las sugerencias eran temas genéricos sin evidencia verificable. El catálogo incorpora diez actividades seleccionadas de [Noticias y actividades de la Escuela Rural Pullinque](https://escuelaruralpullinque.cl/noticias). Cada ficha conserva la fecha de publicación, un enlace directo y una pregunta abierta de reporteo. El texto y los datos que aporta el estudiante se mantienen al cambiar de ficha.
- **Fotografía y atribución.** Antes solo se podían cargar imágenes propias. La edición ofrece la fotografía oficial de la actividad elegida e incorpora su descripción y procedencia. La foto se añade mediante una acción explícita. El pie sigue siendo editable. Si cambia la actividad, la foto del archivo se retira para evitar asociarla con otra historia.
- **Trazabilidad.** La publicación institucional aparece como referencia en la edición, el resumen y la entrega de texto. Las entrevistas u otras fuentes las registra el estudiante. Elegir una ficha no completa las respuestas ni suma puntos.

## Mejoras priorizadas

1. **Varios borradores por dispositivo.** Se guarda una noticia por navegador. En un laboratorio compartido, conviene ofrecer borradores separados y una forma de exportarlos y recuperarlos para continuar otro día.
2. **Entrega del diseño completo.** La entrega por correo genera texto. Para compartir la diagramación y la fotografía sigue siendo necesario generar un PDF y adjuntarlo manualmente. Conviene acercar la acción «Imprimir / PDF» al diálogo de entrega.
3. **Revisión más precisa.** Editar cualquier parte del texto o del reporteo desmarca todos los criterios, aunque sus evidencias se conservan. Conviene indicar qué criterios requieren volver a revisarse y por qué, sin pedir repetir el resto.
4. **Mantenimiento del archivo escolar.** Los temas se editan en `src/data/schoolActivities.js` y las fotos están en `public/actividades`. Antes de añadir publicaciones, conviene comprobar el enlace, el crédito y la autorización de uso de la imagen para la edición escolar.
