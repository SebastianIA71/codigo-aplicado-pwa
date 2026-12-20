# Del código a la aplicación

[Leer e instalar el manual](https://sebastiania71.github.io/codigo-aplicado-pwa/)

Seis etapas y 24 lecciones sobre desarrollo web, IA y publicación móvil. Sin dependencias ni compilación.

## Ejecutar en local

Desde esta carpeta ejecuta `python -m http.server 8080 --bind 127.0.0.1` y abre http://localhost:8080/ en Chrome. Para instalar en un teléfono utiliza el enlace HTTPS publicado.

## Modificar

- curso.js contiene el texto. Una línea con @ separa lecciones. # introduce un título, > código, | una tabla, ? una instrucción copiable y ! un enlace.
- guia-v4.js contiene navegación, ilustración, ejercicios y laboratorios. estilo-v4.css define la interfaz.
- despensa.html funciona por separado como ejemplo local. No incluye cuentas ni sincronización.
- app.webmanifest y sw.js definen instalación y caché. Al modificar recursos cambia la versión de caché en sw.js. Cierra todas las ventanas de la versión anterior para activar la nueva.
- En GitHub Pages se publica la raíz de main. En Vercel importa esta carpeta como proyecto estático sin comando de compilación.

## Comprobar

Abre una lección, márcala y recarga. Añade un producto en la demo. Tras el aviso de disponibilidad sin conexión en Inicio, desconecta la red y recarga la lección. El progreso y los productos se guardan en localStorage del navegador. Borrar los datos del sitio los elimina. No hay analítica ni servicios externos de ejecución.
