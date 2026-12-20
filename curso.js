const etapas=['El entorno','De local a Internet','Dentro de la aplicación','Del navegador al móvil','Desarrollar con IA','Proyecto y evolución']
const curso=`
El nuevo escenario
El cambio técnico más importante es que un modelo puede actuar sobre un proyecto mediante herramientas. Le das contexto, un objetivo y permisos. El agente propone cambios y ejecuta pruebas. Tú defines los criterios de aceptación y decides qué se integra.
Usaremos MiDespensa como caso de estudio. Pasar de un inventario local a uno compartido obliga a resolver identidad, permisos y sincronización. Los avisos de caducidad permiten practicar con reglas de negocio y pruebas de frontera.
#Qué ha cambiado
Un editor integrado, el control de versiones, el despliegue automatizado y los agentes de programación permiten a una persona asumir tareas antes repartidas entre varios perfiles. Tu conocimiento de redes, bases de datos y sistemas te ayudará a detectar cuándo una solución aparentemente correcta falla en producción.
Piensa en dos personas que marcan a la vez el último cartón de leche como consumido. La interfaz puede funcionar perfectamente y el inventario acabar en −1. Definir qué debe ocurrir es una decisión de ingeniería.
@
El mapa de herramientas
Cada pieza resuelve un problema diferente. Esta selección permite arrancar con poco presupuesto. El propio manual usa HTML, CSS y JavaScript sin dependencias de ejecución para que puedas inspeccionarlo entero.
|Herramienta|Responsabilidad
|VS Code|Editar, ejecutar y depurar
|Git · GitHub|Historial local y colaboración remota
|Node.js · npm|Ejecutar JavaScript e instalar dependencias
|TypeScript · React|Tipos y componentes visuales
|Next.js|Rutas, renderizado y lógica de servidor
|Supabase · PostgreSQL|Identidad, datos y servicios gestionados
|Vercel · DNS|Despliegue y dirección pública
|ChatGPT · Claude|Análisis, alternativas y revisión
|Codex · Claude Code|Actuar sobre el proyecto con permisos
|PWA|Instalación y capacidades web avanzadas
#Una primera decisión
Un prototipo personal puede guardar datos en el navegador. Si dos teléfonos deben ver el mismo inventario, necesitarás un servicio compartido. Elegir tecnología empieza por entender esa diferencia.
@
Visual Studio Code
VS Code es el editor gratuito de Microsoft para Windows, macOS y Linux. Integra explorador de archivos, terminal, depurador, pruebas y control de versiones. Las extensiones añaden soporte para lenguajes y agentes.
#Abre una carpeta completa
En un proyecto Next.js, app/page.tsx puede representar la portada. Las carpetas productos y compra contienen rutas. En components situamos Menu.tsx, Producto.tsx y Calendario.tsx. La comunicación con los datos puede vivir en lib/database.ts, los recursos en public y las pruebas en tests.
package.json enumera dependencias y scripts. Revisa esos scripts antes de ejecutar código ajeno. Las credenciales de servidor en .env.local deben quedar fuera del repositorio y del código enviado al navegador.
#Primera ejecución
Instala Node.js y abre la terminal integrada en la raíz de un proyecto de confianza con package.json y un script dev.
>npm install
>npm run dev
El primer comando instala dependencias. El segundo inicia el servidor de desarrollo. Visita la URL que muestra la terminal, normalmente http://localhost:3000. Guarda un cambio y observa la actualización. Con un punto de interrupción puedes inspeccionar los valores antes de guardar un producto.
!Visual Studio Code|https://code.visualstudio.com/features/code-editing
@
Git y GitHub
Git conserva un historial distribuido. Un commit registra una instantánea. Una rama permite trabajar de forma independiente. GitHub aloja repositorios públicos o privados, gestiona permisos, incidencias, documentación, revisiones y automatizaciones. Su plan gratuito permite repositorios privados ilimitados con prestaciones sujetas al plan.
#Un cambio reversible
Partimos de un repositorio clonado, con main actualizada. Crea una rama, modifica el componente, revisa las diferencias y registra únicamente el archivo pertinente.
>git switch -c avisos-caducidad
>git diff
>git add components/Producto.tsx
>git commit -m "Destacar alimentos próximos a caducar"
>git push -u origin avisos-caducidad
Abre una pull request en GitHub. Explica qué cambia, adjunta pruebas y solicita revisión. Tras aprobarla, un merge integra los cambios. Pull incorpora cambios remotos a tu rama local. Revert crea un commit que deshace otro y conserva el historial.
Con un agente que modifica veinte archivos en segundos, git status y el diff son esenciales. Revisa también archivos nuevos y migraciones antes de integrar.
!Planes de GitHub|https://docs.github.com/en/get-started/learning-about-github/githubs-plans
@
Anatomía de una aplicación
Al pulsar «Añadir leche», el frontend recoge la cantidad, la API recibe la petición, el backend comprueba permisos y reglas, y la base de datos conserva el resultado. Una respuesta permite actualizar la pantalla.
#Frontend y backend
HTML estructura el contenido, CSS define su presentación y JavaScript gestiona la interacción. TypeScript añade comprobaciones de tipos. React o Vue permiten dividir una interfaz en componentes. El servidor aplica las reglas, coordina avisos y conecta servicios externos.
#Un contrato de API
>GET /api/productos
>POST /api/productos
>DELETE /api/productos/25
Estas operaciones consultan, crean y solicitan eliminar un producto. El servidor debe verificar cada petición, incluida la pertenencia del producto a la familia. Ocultar un botón en pantalla es insuficiente.
#Datos persistentes
|Tabla|Qué guarda
|Usuarios|Identidad de cada persona
|Familias y miembros|Grupos y roles de acceso
|Productos|Catálogo de alimentos
|Inventario|Producto, familia, lote, cantidad y fecha
|Compras|Artículos pendientes
|Avisos|Preferencias y envíos
Dos lotes de leche pueden caducar en días diferentes. Guardar la fecha en el lote evita sobrescribir la anterior. Una API común permite servir a web, Android e iOS desde el mismo backend.
@
Vercel y el despliegue
Localhost apunta a tu propio equipo. Para que otros accedan necesitas un servidor alcanzable. Vercel puede instalar dependencias, compilar el proyecto, distribuir recursos, ejecutar funciones, gestionar HTTPS y conservar registros y versiones.
#Primer despliegue
1. Sube el proyecto a GitHub. En Vercel elige Add New → Project y autoriza solo el repositorio necesario.
2. Importa el repositorio, selecciona la carpeta raíz y revisa el framework detectado. Para este manual estático basta la carpeta que contiene index.html, sin compilación.
3. Configura las variables de entorno por separado para pruebas y producción. Comprueba qué valores serán visibles en el navegador.
4. Pulsa Deploy. Revisa el registro de compilación y abre la dirección asignada, por ejemplo mi-despensa.vercel.app. Prueba también desde otro dispositivo.
#Integración y entrega continuas
Con la integración Git, cada rama puede generar una preview. Al integrar en la rama de producción, normalmente main, se genera la versión pública. Configura comprobaciones obligatorias para impedir que una prueba fallida llegue a producción.
Hobby es gratuito para proyectos personales no comerciales dentro de sus límites. Pro parte de 20 USD mensuales y puede generar cargos adicionales por usuarios o consumo. Revisa los límites y configura alertas.
!Despliegues desde Git|https://vercel.com/docs/git
!Precios de Vercel|https://vercel.com/pricing
@
Dominio, DNS y HTTPS
El dominio es el nombre que registras y renuevas. El DNS indica dónde encontrar cada servicio. Puedes contratar el dominio, alojar la web y gestionar el correo con tres proveedores diferentes.
#Elegir y registrar
Busca un nombre disponible en Cloudflare Registrar, Porkbun, Namecheap, DonDominio, OVHcloud o Vercel. Compara renovación, impuestos y periodo mínimo. Regístralo a nombre del titular adecuado, protege la cuenta y configura avisos de renovación.
|Extensión|Estimación anual en euros
|.es|6–15
|.com|10–20
|.net|12–25
|.org|10–25
|.app|15–30
|.ai|70–150 o más
Son presupuestos para nombres ordinarios. Los premium pueden costar miles. Como referencia, Porkbun anunciaba .com desde 11,81 USD al preparar el manual. Comprueba la tarifa actual antes de pagar.
#Conectar sin afectar al correo
En Vercel abre Settings → Domains → Add Domain. Añade el nombre raíz y www. Elige el principal y redirige el otro. En el proveedor DNS copia exactamente los valores mostrados por Vercel.
|Registro habitual|Uso
|A · raíz (@)|Dirección IPv4 indicada para el proyecto
|CNAME · www|Nombre de destino indicado
|TXT|Prueba de propiedad cuando se solicite
Conserva MX y los registros de correo SPF, DKIM y DMARC. Cambiar servidores de nombres afecta a toda la zona. Para enlazar la web suele bastar con editar sus registros.
#Comprobar el resultado
>nslookup midespensa.com
>nslookup www.midespensa.com
Sustituye el ejemplo por tu dominio. Las cachés DNS pueden tardar minutos u horas en renovarse. Espera la validación y la emisión automática del certificado. Abre ambas variantes por HTTPS y verifica la redirección. HTTPS cifra el transporte, pero el control de acceso sigue siendo responsabilidad de la aplicación.
!Conectar un dominio|https://vercel.com/docs/domains/working-with-domains/add-a-domain
!Consultar tarifas|https://porkbun.com/products/domains/com
@
Cómo modificar una web publicada
Antes de abrir el editor, identifica qué debe cambiar. Si cada precio requiere intervención de un programador, probablemente falte una herramienta de administración.
#Tres caminos
|Cambio|Dónde se hace
|Color o distribución del menú|Componente o tema visual
|Nuevo producto|Formulario que actualiza la base de datos
|Noticia o fotografía|CMS y almacenamiento
|Regla de caducidad|Lógica de negocio y pruebas
|Sistema de pagos|Integración, backend e interfaz
Un CMS es un gestor de contenidos. Un empleado autorizado puede mantener textos, tarifas, promociones y catálogos desde un panel. Según la arquitectura, publicar puede invalidar una caché o provocar una nueva compilación automática.
#Ensayo práctico
Cambia «Compra» por «Lista de la compra» en una rama. Ejecuta las pruebas, abre la preview en el móvil, revisa la navegación e integra. Después añade leche desde el formulario. Observa qué operación ha creado una versión nueva y cuál ha añadido un registro.
@
PWA · Una web instalable
Una Progressive Web App utiliza capacidades del navegador para ofrecer una experiencia de aplicación. Puede tener icono propio, ventana independiente, almacenamiento local, cámara, geolocalización, contenido compartido y notificaciones, según el dispositivo y los permisos.
#Cuatro piezas
Una interfaz responsive se adapta a la pantalla. HTTPS proporciona el contexto seguro que necesitan muchas API. El manifiesto describe la instalación. Un service worker permite interceptar peticiones y definir una estrategia de caché y actualización.
>{
>  "name": "MiDespensa",
>  "short_name": "Despensa",
>  "start_url": "./",
>  "display": "standalone",
>  "background_color": "#ffffff",
>  "theme_color": "#18483d",
>  "icons": [
>    {"src":"icon-192.png","sizes":"192x192","type":"image/png"},
>    {"src":"icon-512.png","sizes":"512x512","type":"image/png"}
>  ]
>}
#Instalar y actualizar
En Android abre el enlace en Chrome y busca Instalar aplicación o Añadir a pantalla de inicio. En iPhone, Safari → Compartir → Añadir a pantalla de inicio. Activa Abrir como app web si aparece. En escritorio utiliza el icono de instalación de un navegador compatible.
La primera visita requiere conexión. Para consultar la compra sin cobertura guarda una copia local. Para editarla, añade una cola de operaciones y define cómo resolver conflictos al reconectar. Instalar la web no implementa por sí solo esa lógica.
Una versión nueva puede quedar esperando mientras haya ventanas abiertas. Versiona las cachés, evita mezclar recursos incompatibles y comunica cuándo conviene reabrir la aplicación. Prueba este manual en modo avión después de completar la descarga.
!Instalación de PWA|https://web.dev/learn/pwa/installation
@
Android, iOS o multiplataforma
Para inventarios, educación, reservas, catálogos, herramientas familiares y paneles internos suele bastar una PWA compartida por enlace o QR. Elige una vía nativa cuando el hardware, la distribución o la actividad en segundo plano lo justifiquen.
#Android
Kotlin y Jetpack Compose son una combinación habitual. Instala Android Studio y el SDK, define identificador y versión, compila y prueba en emuladores y teléfonos. Protege las claves de firma. Un APK firmado permite instalación directa sujeta a restricciones. Para nuevas apps de Google Play prepara un Android App Bundle firmado.
Abre Play Console, verifica identidad y dispositivo cuando proceda, completa ficha, capturas, privacidad y seguridad de datos. Prueba y solicita publicación. El alta cuesta 25 USD una vez. Para cuentas personales creadas después del 13 de noviembre de 2023 se exige una prueba cerrada con al menos 12 inscritos continuos durante 14 días antes de solicitar acceso a producción.
#iPhone y iPad
Swift y SwiftUI son opciones nativas. Necesitarás Xcode en macOS local o remoto para compilar, identificador, certificados y aprovisionamiento. Prueba en simulador y dispositivo. Sube una compilación a App Store Connect, distribuye una beta con TestFlight, completa privacidad y ficha y solicita revisión.
Una cuenta gratuita permite pruebas limitadas. Apple Developer Program cuesta 99 USD anuales o el equivalente local para la distribución estándar.
#Compartir código
React Native combina JavaScript o TypeScript con componentes nativos. Expo facilita su desarrollo y distribución. Flutter utiliza Dart. Capacitor permite reutilizar una web en un contenedor nativo con plugins. La adaptación requiere pruebas y cumplir las políticas de las tiendas. Una envoltura mínima puede ser rechazada.
|Criterio|PWA|Multiplataforma|Nativa
|Coste relativo|Bajo|Medio|Alto
|Velocidad inicial|Alta|Alta|Variable
|Código compartido|Muy alto|Alto|Menor
|Distribución|Enlace|Tiendas u otras vías|Según plataforma
|Hardware|Variable|Amplio|Muy amplio
|Segundo plano|Limitado|Según sistema|Según sistema
|Actualización|Web y caché|Parcial o tienda|Normalmente tienda
|Mantenimiento|Bajo|Medio|Alto
Para MiDespensa validaría primero la PWA. Mediría el uso real y probaría las limitaciones en los teléfonos del público antes de financiar otra versión.
!Alta en Google Play|https://support.google.com/googleplay/android-developer/answer/6112435
!Pruebas obligatorias|https://support.google.com/googleplay/android-developer/answer/14151465
!Apple Developer|https://developer.apple.com/get-started/
@
Qué es un modelo de lenguaje
Un gran modelo de lenguaje o LLM aprende patrones a partir de datos de entrenamiento. Divide el contexto en unidades llamadas tokens y estima qué tokens pueden continuar la secuencia. Esa capacidad permite explicar código, proponer estructuras y generar programas. Una respuesta fluida puede contener una API inexistente.
GPT, de OpenAI, y Claude, de Anthropic, son familias de modelos. ChatGPT y Claude ofrecen entornos de conversación que pueden incorporar herramientas. El modelo puede trabajar con requisitos, código, documentación, SQL, datos estructurados y registros de errores. Algunos modelos también interpretan imágenes y diagramas.
#Contexto y evidencia
El modelo solo puede utilizar lo que recibe o consulta mediante herramientas habilitadas. Si no ve tu esquema de datos puede imaginar columnas. Dale el contrato real, un ejemplo anonimizado y el resultado esperado. Comprueba después la propuesta en un entorno de prueba.
@
ChatGPT y Claude como colaboradores
Antes de programar, utiliza la conversación para descubrir ambigüedades. Un buen análisis de requisitos evita rehacer pantallas y tablas.
?Quiero controlar las existencias, las caducidades y la compra compartida de una familia. Identifica usuarios, casos de uso, decisiones pendientes y fallos posibles. Separa hechos de suposiciones. Todavía no escribas código.
#Las preguntas que importan
¿Puede una persona pertenecer a dos familias? ¿Quién puede invitar o expulsar miembros? ¿Qué sucede con dos cambios simultáneos? ¿Cómo se comparan gramos y kilos? ¿Debemos conservar historial? ¿Qué ocurre si se pierde la conexión?
#A lo largo del proyecto
Pide comparar modelos de datos, diagramas, contratos de API, autenticación, caché, escalabilidad y costes con criterios comunes. Para programar, proporciona las interfaces reales. Para depurar, adjunta el error anonimizado y una reproducción mínima.
?Explica este error. Enumera causas por probabilidad, qué observación descartaría cada una y la corrección mínima. Propón una prueba de regresión y señala qué información falta.
Tras validar la solución, pide actualizar el manual de usuario, las decisiones de arquitectura y los pasos de despliegue. Contrasta los comandos documentados con una instalación limpia.
@
Codex y Claude Code
Un agente combina un modelo con herramientas y un ciclo de trabajo. Lee archivos, propone una acción, ejecuta comandos autorizados, observa el resultado y decide el siguiente paso. Puede detenerse por falta de permisos o contexto.
Codex, de OpenAI, y Claude Code, de Anthropic, permiten trabajar sobre bases de código desde distintos entornos, como terminal, editor, escritorio o servicios remotos. Las capacidades efectivas dependen del entorno, la cuenta y los permisos.
#Primer encargo
Abre el repositorio en una rama limpia. Comprueba el directorio de trabajo. Empieza por una lectura y solicita el plan antes de conceder escritura.
?Analiza MiDespensa y localiza los archivos que habría que modificar para admitir una fecha opcional por lote. Muestra en naranja los próximos siete días y en rojo los caducados. Mantén los productos anteriores. No edites nada. Presenta riesgos, migración y pruebas.
#De la propuesta al cambio
El agente puede encontrar componentes, crear una migración, modificar formularios y consultas, implementar indicadores, ejecutar pruebas y documentar. Revisa el diff, la compatibilidad con los datos anteriores y la evidencia de ejecución. Publicar es una decisión separada.
!Codex|https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
!Claude Code|https://code.claude.com/docs/en/overview
@
Cuánto tiempo puedes ahorrar
El ahorro depende de la claridad de la tarea, el código existente y tu experiencia revisándolo. Este supuesto didáctico permite explorar cómo cambia el resultado si aumenta el tiempo de revisión.
|Trabajo|Manual|Con agente
|Análisis|45 min|20 min
|Implementación|180 min|45 min
|Pruebas|60 min|30 min
|Correcciones|45 min|25 min
|Documentación|30 min|10 min
|Total|6 h|2 h 10 min
#Dónde suele ayudar
El potencial es muy alto en estructuras iniciales, formularios repetitivos, altas, consultas, modificaciones y bajas (CRUD), y documentación. También puede acelerar SQL habitual, pruebas, diseño responsive, diagnóstico de errores y refactorizaciones conocidas.
Integraciones externas, concurrencia y arquitectura crítica tienen resultados más variables. Las decisiones de negocio requieren dirección humana. La seguridad exige comprobaciones específicas.
Para medir productividad real compara tareas equivalentes desde el análisis hasta la aceptación. Incluye revisión, errores posteriores, consumo y mantenimiento. Una implementación rápida puede resultar más costosa si obliga a rehacer la arquitectura.
@
Planificar antes de ejecutar
«Hazme una aplicación de gestión de alimentos» deja abiertas decisiones sobre tecnología, datos, privacidad, diseño, servicios de pago y despliegue. Cada decisión implícita aumenta la posibilidad de tener que rehacer trabajo.
#Siete fases
|Fase|Resultado verificable
|1 · Definición|Problema, usuarios y límites
|2 · Análisis|Contexto, contradicciones e incógnitas
|3 · Plan|Tareas, dependencias, riesgos y aceptación
|4 · Aprobación|Decisiones relevantes resueltas
|5 · Ejecución|Cambios pequeños y revisables
|6 · Verificación|Pruebas y revisión de diferencias
|7 · Despliegue|Versión publicada, monitorizada y documentada
?Actúa como desarrollador senior. Analiza el código existente sin modificar archivos. Para incorporar caducidades, presenta situación actual, objetivo, archivos afectados, cambios de datos, dependencias, riesgos, alternativas, pruebas, criterios de aceptación y reversión. Señala las decisiones que me corresponden y espera mi aprobación.
#Una regla comprobable
Definimos «hoy» en el calendario local de la familia. Una fecha anterior aparece en rojo. De hoy a siete días inclusive aparece en naranja con texto. A ocho días o sin fecha no hay aviso. Esta precisión evita que cada componente interprete la regla de forma distinta.
?Ejecuta exclusivamente el plan aprobado, por fases. Comprueba cada bloque antes de continuar. Informa de los archivos modificados, pruebas ejecutadas y limitaciones. Detente si hay que alterar el alcance. No publiques en producción.
@
Contexto que sobrevive al chat
Para continuar mañana con otro agente, guarda las decisiones importantes en el proyecto. El historial de una conversación puede quedar incompleto o desactualizado.
>mi-despensa/
>├── README.md
>├── AGENTS.md
>├── CLAUDE.md
>├── docs/
>│   ├── arquitectura.md
>│   ├── requisitos.md
>│   ├── decisiones.md
>│   ├── base-de-datos.md
>│   ├── despliegue.md
>│   └── pruebas.md
>├── tareas/
>│   └── T001.md
>└── src/
README explica cómo empezar. AGENTS.md para Codex y CLAUDE.md para Claude Code pueden remitir a las mismas normas de arquitectura, dependencias, pruebas, archivos delicados, seguridad y despliegue. Evita duplicar reglas contradictorias.
#Ejemplo de traspaso
T005 · Caducidades. Se decidió almacenar una fecha opcional por lote. La lógica está probada con ayer, hoy y mañana. Falta validar los límites de siete y ocho días y el comportamiento en iPhone. Siguiente paso: ejecutar esos casos antes de integrar.
@
Cómo probar una aplicación
Compilar comprueba una parte de la implementación. Para aceptar el producto necesitamos evidencias sobre su comportamiento, sus límites y las funciones anteriores que podrían haberse roto.
#Pruebas unitarias
Aísla la función que calcula días restantes. Fija el reloj y usa fechas de calendario. Incluye cambio de mes, año bisiesto y horario de verano. Vitest, Jest o Pytest permiten automatizar estos casos.
|Entrada|Resultado
|Mañana|1 día
|Hoy|0 días
|Ayer|−1 día
|Sin fecha|Sin caducidad definida
#Integración y recorrido completo
Comprueba el paso por validación, almacenamiento, API y pantalla. Después, con Playwright o Cypress, inicia sesión, añade leche, introduce fecha, guarda, recarga, verifica persistencia, elimina y confirma que desaparece.
#Visual, accesibilidad y permisos
Revisa orientación, resoluciones, teclado móvil, tamaño táctil, textos largos, navegación por teclado y contraste. Añade etiquetas a los colores. Comprueba con cuentas de prueba que cada familia solo accede a sus datos, incluidos los cambios y borrados.
#Dispositivos reales
En Android y iPhone verifica apertura, instalación, inicio y persistencia de sesión, modo avión, reconexión, actualización de versión, notificaciones y cámara si proceden. Registra dispositivo, versión, pasos, esperado y observado. Una emulación no sustituye a esa prueba.
?Ejecuta compilación, tipos, pruebas unitarias, integración y recorridos de usuario disponibles. Añade casos límite. Distingue pruebas superadas, fallidas, bloqueadas y pendientes de comprobación manual. Incluye evidencia y no declares validado lo que no hayas podido comprobar.
@
Entornos y producción
|Entorno|Finalidad
|Development|Desarrollo local con datos de prueba
|Preview|Revisar el cambio de una rama
|Staging|Validar una versión en condiciones parecidas a las reales
|Production|Atender a usuarios reales
Una preview permite compartir un enlace antes de integrar. Configura su acceso. Utiliza credenciales y datos independientes. Una URL difícil de adivinar no garantiza privacidad.
#Publicar y poder volver
Ejecuta las pruebas en la rama, revisa la preview y aprueba el cambio. Tras integrar, comprueba los recorridos críticos y observa errores, latencia y consumo. Registra la versión desplegada.
Un rollback puede recuperar el código anterior. Si la nueva versión eliminó una columna, el programa antiguo seguirá fallando. Para cambios de datos prepara una copia restaurable y una migración compatible. Añade primero, migra los registros, comprueba y retira lo antiguo después.
@
Permisos y responsabilidad
Un agente puede modificar archivos, instalar paquetes, ejecutar programas, acceder a servicios, consumir créditos y publicar versiones cuando dispone de los permisos adecuados. Limita el alcance de cada encargo.
#Antes de empezar
Usa Git desde el primer cambio y mantén copias independientes. Separa pruebas y producción. Concede solo el acceso necesario y revisa dependencias nuevas. Reserva las operaciones destructivas para una aprobación explícita.
#Durante la ejecución
Mantén secretos en gestores de credenciales o variables de servidor. Excluye archivos locales sensibles del repositorio. Incluso un repositorio privado puede compartirse por error. Cualquier clave incluida en el JavaScript público queda al alcance del navegador.
#Antes de publicar
Revisa las diferencias, solicita una comprobación independiente, valida permisos y límites de consumo. Ensaya la restauración de una copia. Si se ha publicado una credencial, revócala y sustitúyela. Borrar la línea del último commit deja intacto el historial.
@
Presupuesto y consumo
Para aprender puedes combinar VS Code, Git, GitHub Free, Node.js, React, Next.js, Vercel Hobby para uso personal y una base de datos dentro de su nivel gratuito. El dominio propio es opcional, unos 10–20 € al año para un .com corriente.
#Aplicación comercial pequeña
|Concepto|Estimación mensual
|Alojamiento|20–40 €
|Base de datos|0–30 €
|Dominio prorrateado|1–2 €
|Herramienta de IA|20–100 €
|Correo y auxiliares|0–20 €
|Total|41–192 €
Son escenarios orientativos sin horas de desarrollo, impuestos, equipamiento, compilación remota ni mantenimiento móvil. Google Play añade 25 USD una vez y Apple 99 USD por año en sus programas estándar. Evita sumar divisas sin convertirlas.
#Dos costes de IA
Puedes usar un agente para programar y entregar una aplicación que funciona sin IA. Si MiDespensa analiza fotos para recomendar recetas, cada operación puede generar un cargo de API independiente de tu suscripción de desarrollo.
Calcula usuarios activos por peticiones mensuales por coste medio de operación. Mide el volumen de texto e imágenes, el modelo y los reintentos. Establece límites y avisos. Prueba diferentes hipótesis en la calculadora.
@
MiDespensa de principio a fin
Primera versión: registro de alimentos, cantidades, caducidades, compra y usuarios familiares. Dejamos el reconocimiento de imágenes y las recomendaciones para después de validar la utilidad del inventario.
#Decisión técnica
Para el producto compartido proponemos VS Code, TypeScript, React, Next.js, PostgreSQL con Supabase, GitHub, Vercel y distribución PWA. Codex o Claude Code ayudarán en tareas acotadas. El prototipo descargable reduce el alcance al inventario local para que puedas inspeccionarlo en minutos.
#Del repositorio al usuario
Crea la estructura, configura dependencias, documenta la ejecución y divide el trabajo en tareas. Utiliza la lista del laboratorio para seguirlas. Cada una debe incluir alcance, implementación y comprobación.
Abre una preview, pruébala en varios dispositivos y corrige incidencias. Configura dominio, datos, variables y seguimiento en producción. Tras aprobar la versión, distribuye el enlace o un QR y explica la instalación.
Recoge incidencias con pasos reproducibles, prioriza mejoras y repite el ciclo. Si los usuarios olvidan registrar cantidades, valida primero una entrada más rápida antes de invertir en reconocimiento fotográfico.
@
Trabajar con varios agentes
Puedes encargar la implementación a Codex y la revisión a Claude Code, invertir los papeles o utilizar sesiones independientes de la misma herramienta. Separar contextos ayuda a cuestionar las decisiones del primer agente.
|Rol|Entrega
|Analista|Requisitos y casos límite
|Arquitecto|Solución y alternativas
|Desarrollador|Cambios y pruebas
|Revisor|Hallazgos sobre el diff
|QA|Evidencia funcional
|Documentalista|Guías actualizadas
|Responsable de despliegue|Publicación y reversión
Define un responsable por tarea, utiliza una fuente de documentación común y ramas o directorios independientes cuando se edite en paralelo. Acordad contratos antes de repartir los componentes. Una persona debe decidir qué se integra.
?Revisa el cambio sin editar archivos. Contrasta cada criterio de aceptación con el diff y las pruebas. Señala fallos reproducibles, riesgos de regresión y lagunas. Clasifica los hallazgos por impacto. Distingue observaciones de hipótesis.
Dos agentes pueden coincidir en un error. Comprueba la regla con datos conocidos y una prueba que hubiera fallado antes de la corrección.
@
Mapa de aprendizaje
#Nivel 1 · Entorno
Practica VS Code, terminal, Git, GitHub, Node.js y dependencias. Objetivo: ejecutar un proyecto existente, cambiar un texto y recuperar la versión anterior.
#Nivel 2 · Desarrollo completo
Estudia HTML, CSS, JavaScript, TypeScript, React, API, SQL, autenticación y arquitectura. Objetivo: seguir un dato desde el formulario hasta la base de datos y de vuelta.
#Nivel 3 · Publicación
Practica Vercel, DNS, HTTPS, variables de entorno, CI/CD, monitorización y copias. Objetivo: desplegar una versión, detectar un fallo y recuperarte.
#Nivel 4 · Desarrollo asistido
Compara ChatGPT, Claude, Codex y Claude Code. Practica contexto, planes, revisión y pruebas. Objetivo: dirigir una funcionalidad completa con criterios verificables.
#Nivel 5 · Ingeniería con agentes
Profundiza en arquitectura, automatización, API de modelos, coordinación, permisos, evaluación y costes. Objetivo: mantener un proyecto con varias líneas de trabajo y responsabilidad técnica clara.
@
El nuevo papel del informático
La IA reduce el esfuerzo de traducir algunas necesidades a código. Aumenta la importancia de entender el problema, formular requisitos, decidir la arquitectura, dividir el trabajo, anticipar riesgos y evaluar alternativas.
Un desarrollador que comprende redes, sistemas y datos puede detectar cuándo el código cumple el ejemplo y falla en el mundo real. La calidad también incluye despliegue, mantenimiento, coste y recuperación.
#Tu prueba final
Descarga MiDespensa. Pide a un agente que añada una cantidad por lote. Antes de ejecutar, decide qué hacer con los registros antiguos, los valores negativos y los productos que ya están en la compra. Define tres casos de aceptación. Revisa el diff y comprueba la persistencia tras cerrar y abrir.
#Inspecciona este mismo manual
Abre el código fuente. Busca el manifiesto, el registro del service worker y la caché. Identifica dónde se guarda el progreso. Desconecta la red, recarga y abre otro capítulo. Ya estás examinando el ciclo completo de una PWA.
La competencia profesional consiste en convertir una necesidad en un sistema útil, mantenible, seguro y verificable. Puedes delegar parte de la implementación y seguir siendo responsable del resultado.

`.trim().split(/\r?\n@\r?\n/).map(x=>x.split(/\r?\n/))
