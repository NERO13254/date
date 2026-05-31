# Documentación del proyecto: simple time

Descripción
- Proyecto pequeño para mostrar una implementación riesgosa de manejo de fechas en HTML/CSS.
- Archivos principales: [index.html](index.html), [style.css](style.css)

Estructura de archivos
- [index.html](index.html): contiene el marcado y un ejemplo de manipulación de fecha mostrado como texto.
- [style.css](style.css): estilos para presentación del contenido en una tarjeta central.

Explicación del código (index.html)
- Encabezado: `h1` con título y subtítulo describiendo la demostración.
- Bloque de código simulado en `p`: usa `span` con clases (`var`, `txt`, `prop`, `key`) para colorear fragmentos de código y mostrar una manipulación de fecha:
  - Se presenta `let date = "29/2/2024".split("/");` (separación por `/`).
  - Luego se arma `newDate` usando plantillas literales: `${date[0]}/${date[1]}/${date[2]+1}` — esta operación es riesgosa porque asume que `date` tiene partes válidas y que sumar `1` a la parte del año es correcto.

Riesgos y casos de error
- Campos vacíos: `""/""/""`.
- Formato inválido: `xyz / F / L65`.
- Valores negativos o ceros: `-5/-0/10`.
- Días fuera de rango: `48/5/2026`.
- Fecha inexistente: por ejemplo `29/2/2024` (2024 es bisiesto, 29/2/2024 sí es válida, pero el ejemplo ilustra que sin validación pueden aparecer combinaciones inválidas).

Recomendaciones de mejora
1. Validar la estructura antes de parsear: comprobar que la cadena tenga exactamente dos `/` y que cada segmento sea numérico.
2. Convertir los componentes a `Number` y validar rangos: `día` entre 1 y 31, `mes` entre 1 y 12, `año` razonable (p. ej. 1000-9999).
3. Validar días por mes (febrero y años bisiestos). Usar un mapa de días por mes y lógica para bisiestos.
4. Usar objetos Date nativos para validar: crear `new Date(year, month-1, day)` y comprobar que sus componentes coincidan con los valores originales.
5. Manejar errores y comunicar al usuario (mensajes claros o UI que impida enviar datos inválidos).

CSS (style.css)
- Variables CSS: `--bg-color` definida como `orange` en `:root`.
- `containerAll`: tarjeta centrada con `grid` y sombreados.
- Clases de presentación usadas en `index.html`:
  - `.var` color para variables (naranja oscuro).
  - `.txt` color para texto normal.
  - `.prop` color para propiedades (deeppink).
  - `.key` color para valores clave (azul).
