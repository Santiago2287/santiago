# Reporte MIPS · Backyardigans CUCEI

Esta versión de la página se encuentra en `docs/`. Está hecha con HTML, CSS y JavaScript, y la carpeta se puede servir como sitio estático. El reporte sigue el commit `6cc70a3` de la rama `feature/datapath-monociclo` del repositorio de simulación.

## Abrir la página

Abre `docs/index.html` en un navegador. La tabla, las rutas de ejemplo, la galería y los enlaces a las evidencias usan archivos incluidos en el proyecto.

## Completar los datos de los integrantes

En `docs/index.html` busca `id="equipo"`. En cada una de las cuatro fichas escribe el nombre, la aportación y la conclusión personal dentro de los elementos `dd` con el atributo `data-team`. Los campos se dejaron en blanco para que los complete el equipo. Incluyan la aportación real de cada persona.

## Publicar en GitHub Pages

1. Descomprime el paquete. Copia la carpeta `docs/` completa a la raíz del repositorio de la página y súbela a la rama que tenga la versión evaluable. La carpeta incluye `.nojekyll`, los estilos y todas las evidencias.
2. En GitHub abre **Settings → Pages**. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Elige la rama donde subiste el reporte y selecciona **/docs**. Guarda. GitHub muestra el enlace después de publicar.
4. Comprueba en la página publicada que abren el diagrama, las capturas y la tabla CSV. En Classroom entreguen el enlace a la página y el enlace al código de simulación.

## Archivos incluidos

| Ruta | Contenido |
| --- | --- |
| `docs/index.html` | Secciones, textos y tabla de validación. |
| `docs/estilos.css` | Diseño y versiones de pantalla. |
| `docs/reporte.js` | Rutas de instrucciones, filtros y visor de evidencias. |
| `docs/assets/datapath.png` | Croquis de las conexiones de la rama evaluada. |
| `docs/evidencias/capturas/` | Las 24 capturas PNG originales de ModelSim. |
| `docs/evidencias/miniaturas/` | Versiones ligeras para la galería. |
| `docs/evidencias/onda-*.png` | Gráficas R, I y J trazadas a partir del VCD de Icarus Verilog 12.0. |
| `docs/evidencias/validacion.csv` | Los 19 ciclos, con código de 32 bits y controles esperados y observados. |
| `docs/evidencias/datapath-6cc70a3.vcd` | Traza de la comprobación del procesador. |
| `docs/evidencias/transcript-icarus.txt` | Salida del testbench integrado en Icarus. |

La sección **Cómo correr la prueba** del sitio indica cómo reproducir la simulación en ModelSim desde el repositorio de Verilog.
