# Emprendimiento I · Repaso por semana (S09–S15)

App de estudio para el examen de **Emprendimiento I (UTEC)**, organizada por semana:

| Semana | Tema |
|---|---|
| S09 | Propuesta de valor que se entiende sola (fórmula de 3 partes, lista negra, prueba con desconocidos) |
| S10 | MVP: la forma más barata de responder tu duda (papel, landing, concierge, video) |
| S11 | El negocio en seis casillas, casilla roja, quién usa / decide / paga |
| S12 | Experimentos y evidencia + margen unitario, punto de equilibrio y pricing |
| S13 | El pitch: hook, problema, persona, solución, evidencia y llamada a la acción |
| S14 | Persuasión: ethos, pathos, logos, 7 C, regla 7-38-55, lenguaje corporal |
| S15 | Capstone CleanStart (MIT Sloan): caja, precio, equipo, compensación y financiamiento |

Cada semana trae **resumen**, **flashcards** y **quiz** con explicación. Además: **simulacro de examen** (20 preguntas al azar, sin ver respuestas hasta el final), **repaso de errores** y una **calculadora de punto de equilibrio** con prueba de estrés (S12). El progreso se guarda en el navegador.

## Usarla
- Abre `docs/index.html` en el navegador (funciona sin internet), o
- Activa GitHub Pages: *Settings → Pages → Branch `main` / carpeta `/docs`*, o
- Despliega en Vercel: `vercel.json` ya indica que la app está en `docs/`.

## Editar el contenido
Todo el contenido está en `src/data.js`. Después de editar, ejecuta `python3 build.py` para regenerar `docs/index.html`.
