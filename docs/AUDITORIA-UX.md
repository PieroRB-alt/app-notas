# Auditoría y Rediseño UX/UI — app-notas

## 1. Auditoría con las 5 heurísticas de Nielsen

| Heurística | Problema en la pantalla original | Solución aplicada |
| :--- | :--- | :--- |
| **Visibilidad del estado** | Al agregar o eliminar una nota no aparecía ningún mensaje confirmando la acción ni el total de notas visibles. | Se agregó un contenedor de estado con `role="status"` que informa cada acción («Nota agregada», «Nota eliminada», «Todas las notas eliminadas») y un contador dinámico de notas. |
| **Coincidencia con el mundo real** | Botones genéricos o técnicos y falta de contexto claro sobre cómo clasificar las notas. | Se reemplazaron textos por acciones claras en lenguaje natural («Agregar nota», «Eliminar», «Vaciar notas») y categorías cotidianas (Estudios, Personal, Trabajo). |
| **Control y libertad** | Al pulsar eliminar una nota o limpiar la lista, la acción se ejecutaba de golpe sin opción de cancelar ni recuperar el contenido. | Se añadió un diálogo de confirmación antes de vaciar todas las notas y una opción inmediata de «Deshacer» al eliminar una nota individual. |
| **Prevención de errores** | Era posible presionar el botón de agregar con el campo vacío o solo con espacios, generando notas vacías o errores posteriores. | El botón «Agregar nota» permanece deshabilitado (`disabled`) mientras el título o el contenido estén vacíos, evitando el error antes de que ocurra. |
| **Reconocer, no recordar** | Los campos dependían solo de `placeholder` que desaparecía al escribir y todas las notas aparecían mezcladas sin distinción. | Se agregaron etiquetas `<label>` permanentes vinculadas por `for`/`id`, ejemplos de formato y etiquetas visuales de categoría en cada nota. |

## 2. Leyes de UX aplicadas

* **Ley de Fitts:** El botón principal «Agregar nota» ocupa el ancho disponible (`flex: 1`) con una altura táctil mínima de `44px`, y está separado `24px` de las acciones destructivas («Vaciar notas») para facilitar el clic deseado y evitar borrados accidentales.
* **Ley de Hick:** En lugar de mostrar múltiples controles sueltos, se limitó la clasificación y el filtro a 3 categorías claras (`Estudios`, `Personal`, `Trabajo`) más la vista `Todas`, reduciendo el tiempo de decisión.
* **Ley de Miller:** La interfaz se dividió en dos bloques numerados y visualmente separados (`1. Nueva nota` y `2. Tus notas`) para reducir la carga cognitiva en lugar de presentar todos los controles mezclados.

## 3. Principios visuales y accesibilidad

* Paleta definida en `:root` con contraste mínimo superior a 4.5:1 (`#1f2933` sobre `#ffffff` > 14:1; `#ffffff` sobre `#0b5cad` > 6.9:1).
* Jerarquía clara con un único `<h1>`, tipografía base de `16px` (`line-height: 1.5`) y escala de espaciado en múltiplos de 8 (`8px`, `16px`, `24px`, `32px`).
* Navegación completa por teclado con `:focus-visible` naranja de `3px`, campos con `<label>`, imagen con atributo `alt` descriptivo y controles de al menos `44px` de alto.

## 4. Comparativa Antes y Después

### Antes del rediseño
![Interfaz original de app-notas](img/antes-interfaz.png)
![Lighthouse antes del rediseño](img/antes-lighthouse.png)

### Después del rediseño
![Interfaz rediseñada de app-notas](img/despues-interfaz.png)
![Lighthouse después del rediseño](img/despues-lighthouse.png)