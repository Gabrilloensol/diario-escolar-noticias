# Integracion en la web institucional

Recurso: **Diario Escolar | Taller de periodismo**

URL publica: <https://diario-escolar-noticias.vercel.app/>

Institucion: Escuela Rural Pullinque, Panguipulli.

Responsable: profesor Gabriel Vergara.

## Opcion recomendada: ficha con enlace

Esta opcion funciona bien en telefonos y evita que los editores de contenido bloqueen el guardado local dentro de un marco.

```html
<article class="recurso-aprendizaje">
  <h2>Diario Escolar</h2>
  <p>
    Taller interactivo para investigar, redactar, revisar y diagramar
    noticias escolares. El progreso se guarda en el dispositivo utilizado.
  </p>
  <a href="https://diario-escolar-noticias.vercel.app/" target="_blank" rel="noopener noreferrer">
    Abrir Diario Escolar
  </a>
</article>
```

Texto breve para la ficha:

> Crea una noticia escolar paso a paso: investiga los hechos, organiza tus fuentes, escribe con coherencia, revisa con evidencias y prepara tu propia edicion del diario.

## Opcion alternativa: insercion

Usar solo si el gestor de la web institucional admite `iframe`. Mantener tambien el enlace directo como alternativa accesible.

```html
<div style="width:100%;min-height:760px;border:1px solid #d7ddd9;background:#f4f6f5;">
  <iframe
    src="https://diario-escolar-noticias.vercel.app/"
    title="Diario Escolar, taller interactivo de noticias"
    loading="lazy"
    style="display:block;width:100%;height:850px;border:0;"
    allow="clipboard-write"
  ></iframe>
</div>
<p>
  <a href="https://diario-escolar-noticias.vercel.app/" target="_blank" rel="noopener noreferrer">
    Abrir Diario Escolar en una ventana nueva
  </a>
</p>
```

## Recomendaciones de publicacion

- Ubicarlo en **Recursos de aprendizaje > Lenguaje y Comunicacion**.
- Indicar que esta orientado principalmente a 6.° basico y apoya OA 15 y OA 18.
- No prometer evaluacion automatica: las misiones registran acciones del proceso.
- Informar que el borrador se guarda en el navegador del dispositivo y no se sincroniza.
- En equipos compartidos, usar "Nueva noticia" al terminar para retirar el borrador local.
- Verificar teclado, lectura movil y apertura del correo institucional desde la pagina publicada.
