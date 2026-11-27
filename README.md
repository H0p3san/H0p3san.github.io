# El Hope-san

El bazar de mods de El Hope-san: https://h0p3san.github.io

Sitio estático servido por GitHub Pages. Los votos del depósito y los bocetos van a un contador público
(Abacus) desde `js/votos.js`. Las claves `data-clave` identifican los contadores existentes.

## Agregar una ficha

1. Copiá una de las fichas en `mods/` a `mods/<nombre>/index.html`.
2. Editá el encabezado, la descripción, capturas, requisitos y enlaces. Si cambiás un texto con `data-i18n`,
   actualizá su versión en inglés en el bloque JSON `traducciones-pagina` de esa ficha.
3. Actualizá la URL canónica y agregá el enlace en `index.html`. Las fichas cargan el CSS, el idioma y la radio
   que comparten con la portada.
