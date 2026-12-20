const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),num=n=>String(n).padStart(2,'0'),url='https://github.com/SebastianIA71/codigo-aplicado-pwa'
const groups=[[1,2,3,4],[6,7,8],[5],[9,10],[11,12,13,14,15,16,17,18,19],[20,21,22,23,24]]
// Los identificadores conservan la numeración del texto original.
const order=groups.flat(),get=n=>curso[n-1],data=JSON.parse(localStorage.getItem('manual-v1')||'{"done":[],"tasks":[]}'),save=()=>localStorage.setItem('manual-v1',JSON.stringify(data))
const colors=['#dedaff','#c8f3da','#ffe1b9','#d5eaff','#f5d9ff','#fecebd'],symbols=['>_','↗','{ }','▣','✳','✓'],desc=['VS Code, Git y GitHub','Vercel, dominios y cambios','Frontend, API y datos','PWA, Android e iOS','Agentes, planes y pruebas','Costes, prototipo y práctica']
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const art=`<svg viewBox="0 0 450 410" aria-hidden="true"><defs><pattern id="dots" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.3" fill="#aaa6e4"/></pattern><g id="layer" stroke="#1b2640" stroke-width="3" stroke-linejoin="round"><path d="M58 226L211 144 386 223V242L232 325 58 246Z" fill="#17253c"/><path d="M58 226L211 144 386 223 232 305Z"/><path d="M248 307l28-15" stroke="#bafab0" stroke-width="5"/></g></defs><rect x="30" y="24" width="390" height="350" fill="url(#dots)"/><use href="#layer" y="49" fill="#ab9dfb"/><use href="#layer" y="20" fill="#b9f4ab"/><use href="#layer" y="-10" fill="#fdfdff"/><g transform="matrix(1 .36 0 1 98 50)" stroke="#17253c" stroke-width="4"><rect x="-7" y="7" width="208" height="158" rx="12" fill="#17253c"/><rect width="208" height="158" rx="12" fill="#7364ed"/><path d="M0 31H208"/><path d="M72 69L42 95 72 120M136 69L166 95 136 120M115 58L93 131" stroke="white" fill="none" stroke-width="10"/><path d="M17 16h6m7 0h6m7 0h6" stroke="#fff" stroke-width="6"/></g><g transform="matrix(1 -.42 0 1 269 139)" stroke="#17253c" stroke-width="4"><rect x="7" y="6" width="92" height="158" rx="15" fill="#17253c"/><rect width="92" height="158" rx="15" fill="white"/><rect x="13" y="31" width="66" height="62" rx="9" fill="#bef9ad"/><path d="M32 60l10 11 20-23M15 111h60m-60 12h42m-24 21h26M33 14h26" fill="none" stroke-width="6"/></g><path d="M335 21q0 38 34 39-34 2-34 39-3-37-35-39 33-1 35-39M62 105q0 27 24 28-24 1-24 28-2-26-24-28 23-1 24-28" fill="#ffb255" stroke="#17253c" stroke-width="3"/></svg>`
function nav(n){
 $('#score').textContent=data.done.length+' / 24';$('progress').value=data.done.length
 $('nav').innerHTML='<a href="#inicio" class="'+(!n?'on':'')+'">⌂　Inicio</a>'+groups.map((g,i)=>'<details '+(g.includes(n)?'open':'')+'><summary><i>'+num(i+1)+'</i>'+etapas[i]+'</summary>'+g.map(k=>'<a class="sub '+(k===n?'on':'')+'" href="#c'+k+'">'+(data.done.includes(k)?'✓ ':num(order.indexOf(k)+1)+' · ')+get(k)[0]+'</a>').join('')+'</details>').join('')+'<hr><a href="#glosario">Aa　Glosario</a><a href="#c20">€　Calculadora</a><a href="#c21">▤　MiDespensa</a><a href="'+url+'" target="_blank" rel="noopener">↗　Código fuente</a>'
}
function home(){
 let k=order.find(n=>!data.done.includes(n))||1
 main.innerHTML='<div><div class="hero"><div><small>MANUAL INTERACTIVO　/　01</small><h1>Del código<br>a la aplicación</h1><p>Construye, prueba y publica una aplicación con ayuda de la IA. Sigue el recorrido de MiDespensa, desde el editor hasta el móvil.</p><a class="btn primary" href="#c'+k+'">'+(data.done.length?'Continuar':'Empezar')+' el recorrido　→</a></div>'+art+'</div><h2>Tu ruta de aprendizaje</h2><div class="grid">'+groups.map((g,i)=>'<a class="card" href="#c'+(g.find(n=>!data.done.includes(n))||g[0])+'"><span>↗</span><div class="tile" style="background:'+colors[i]+'">'+symbols[i]+'</div><small>ETAPA '+num(i+1)+'　·　'+g.length+(g.length===1?' LECCIÓN':' LECCIONES')+'</small><h3>'+etapas[i]+'</h3><p>'+desc[i]+'</p></a>').join('')+'</div><h2>Practica mientras lees</h2><div class="row"><a class="btn" href="#c3">Explorar VS Code</a><a class="btn" href="#c6">Simular despliegue</a><a class="btn" href="#c14">Medir el ahorro</a><a class="btn" href="#c21">Abrir MiDespensa</a></div><p id="offline"></p></div>'
 if('serviceWorker'in navigator)navigator.serviceWorker.ready.then(()=>{if($('#offline'))$('#offline').textContent='✓ Manual disponible sin conexión · Progreso guardado en este navegador.'})
}
function body(lines){
 let html=''
 for(let i=1;i<lines.length;i++){
 let s=lines[i],c=s[0],t=esc(s.slice(1))
 if(c==='>'||c==='|'){
 let a=[s.slice(1)]
 while(lines[i+1]?.startsWith(c))a.push(lines[++i].slice(1))
 html+=c==='>'?'<pre>'+esc(a.join('\n'))+'</pre>':'<div class="scroll"><table>'+a.map((r,j)=>'<tr>'+r.split('|').map(v=>j?'<td>'+esc(v)+'</td>':'<th>'+esc(v)+'</th>').join('')+'</tr>').join('')+'</table></div>'
 }else if(c==='#')html+='<h2>'+t+'</h2>'
 else if(c==='?')html+='<blockquote><span>'+t+'</span><button onclick="copyPrompt(this)">Copiar instrucción</button></blockquote>'
 else if(c==='!'){let [label,link]=t.split('|');html+='<a class="btn" target="_blank" rel="noopener" href="'+link+'">'+label+' ↗</a> '}
 else html+='<p>'+esc(s)+'</p>'
 }return html
}
async function copyPrompt(b){try{await navigator.clipboard.writeText(b.previousSibling.textContent);b.textContent='Copiado ✓'}catch{getSelection().selectAllChildren(b.previousSibling);b.textContent='Texto seleccionado · Copia con el menú'}}
const practice=['Escribe el requisito que evitaría un inventario negativo cuando dos personas consumen la última unidad.','Separa las herramientas que se usan durante el desarrollo de las que necesita el usuario final.','Encuentra el componente de producto y el comando que inicia el servidor en el simulador.','Crea una rama de ensayo y comprueba el diff antes de registrar un cambio.','Sigue el viaje de un producto. ¿Dónde se debe comprobar la pertenencia a una familia?','Simula una publicación y localiza el paso en que aparece una dirección de prueba.','Dibuja los registros del dominio principal y de www. Identifica cuáles debes conservar para el correo.','Clasifica tres cambios de tu propia web en código, datos o contenidos.','Instala este manual y vuelve a abrirlo sin conexión tras la primera carga.','Elige la vía de distribución de una app familiar y de otra con uso intensivo de Bluetooth. Justifica qué probarías.','Pide una consulta SQL sin facilitar el esquema y comprueba qué columnas ha supuesto el modelo.','Compara las preguntas del agente con las seis decisiones sobre familias y datos.','Solicita un plan de lectura. Comprueba con git status que no haya cambiado archivos.','Mueve el control hasta que la revisión adicional elimine el ahorro.','Define los resultados para ayer, hoy, siete y ocho días.','Redacta un traspaso que otro agente pueda verificar sin leer el chat.','Añade una fecha de ayer en MiDespensa y comprueba la etiqueta tras recargar.','Describe qué pasaría si reviertes el código tras eliminar una columna.','Clasifica los permisos necesarios para revisar, editar y publicar.','Duplica los usuarios y observa qué costes se mantienen fijos.','Añade tres productos, marca uno para comprar y vuelve a abrir la demo.','Entrega la misma tarea a un revisor independiente con criterios precisos.','Elige un nivel y escribe qué evidencia mostraría que lo dominas.','Descarga la demo y prepara el cambio de cantidad por lote.']
function render(){
 document.body.classList.remove('open');dlg.close()
 const n=Number(location.hash.slice(2)),stage=groups.findIndex(g=>g.includes(n)),idx=order.indexOf(n)
 nav(n);window.scrollTo(0,0)
 if(location.hash==='#glosario')return glossary()
 if(stage<0)return home()
 const lines=get(n)
 main.innerHTML='<article><small>ETAPA '+num(stage+1)+'　/　'+etapas[stage].toUpperCase()+'　 ·　'+num(idx+1)+' DE 24</small><h1>'+lines[0]+'</h1>'+body(lines)+'<div id="lab"></div><div class="panel"><small>EJERCICIO　/　'+num(idx+1)+'</small><p>'+practice[n-1]+'</p><button id="done"></button></div><div class="row"><a class="btn" href="'+(idx?'#c'+order[idx-1]:'#inicio')+'">← Anterior</a><a class="btn primary" href="'+(idx===23?'#inicio':'#c'+order[idx+1])+'">'+(idx===23?'Volver al inicio':get(order[idx+1])[0])+' →</a></div></article>'
 const mark=()=>$('#done').textContent=data.done.includes(n)?'✓ Completado · Desmarcar':'Marcar como completado'
 mark();$('#done').onclick=()=>{data.done=data.done.includes(n)?data.done.filter(x=>x!==n):data.done.concat(n);save();mark();nav(n)}
 lab(n)
}
function lab(n){
 let box=$('#lab')
 function set(title,content){box.innerHTML='<div class="panel"><small>LABORATORIO INTERACTIVO</small><h3>'+title+'</h3>'+content+'</div>'}
 if([3,5,6,15].includes(n)){
 const [title,steps,notes]={
 3:['VS Code · Simulación',['Explorador','Producto.tsx','Terminal','Control de versiones'],['app/\n  page.tsx\ncomponents/\n  Producto.tsx\npackage.json','function Producto({nombre}) {\n  return <li>{nombre}</li>\n}','$ npm run dev\n→ http://localhost:3000\n✓ Servidor iniciado','Rama: avisos-caducidad\nM components/Producto.tsx\n+ <li>{nombre}</li>']],
 5:['El viaje de una petición',['Pantalla','API','Servidor','Datos','Respuesta'],['Añadir leche · 1 litro','POST /api/productos\n{"nombre":"Leche","cantidad":1}','Validar sesión, familia y cantidad.','Guardar el lote en una transacción.','201 Created · Mostrar leche en el inventario.']],
 6:['Simular un despliegue',['Editar','Commit','Push','Preview','Pruebas','Producción'],['Cambio local en Producto.tsx','Git registra los cambios en la rama.','GitHub recibe la versión.','Vercel crea una URL de prueba para la rama.','Ejecutar pruebas y revisar en móvil.','Tras aprobar e integrar en main se publica la versión.']],
 15:['Del requisito al seguimiento',['Definir','Analizar','Planificar','Aprobar','Ejecutar','Verificar','Publicar'],['Ver próximos vencimientos.','Hay registros sin fecha.','Añadir fecha opcional y etiquetas.','Confirmar límites y zona horaria.','Implementar por bloques.','Probar fechas límite y datos antiguos.','Desplegar, observar errores y documentar.']]
 }[n]
 set(title,'<div class="row">'+steps.map(x=>'<button>'+x+'</button>').join('')+'</div><pre class="screen" style="white-space:pre-wrap"></pre><button id="forward">Paso siguiente →</button>')
 const btns=box.querySelectorAll('.row button');let current=0
 function show(i){current=i;btns.forEach((b,j)=>b.classList.toggle('sel',i===j));$('.screen').textContent=num(i+1)+' / '+num(steps.length)+'\n\n'+notes[i];$('#forward').textContent=i===steps.length-1?'Reiniciar ↺':'Paso siguiente →'}
 btns.forEach((b,i)=>b.onclick=()=>show(i));$('#forward').onclick=()=>show((current+1)%steps.length);show(0)
 }
 if(n===14){set('¿Cuánto cuesta revisar?','Manual · 360 min<div class="bar"></div>Con agente<div class="bar" id="compare" style="background:#138060"></div><label>Revisión adicional en minutos <input type="range" min="0" max="230" value="0"></label><output></output>')
 let x=box.querySelector('input');x.oninput=()=>{$('#compare').style.width=(130+Number(x.value))/3.6+'%';$('output').textContent=x.value+' min extra · Ahorro de '+(230-x.value)+' minutos'};x.oninput()}
 if(n===20){set('Coste mensual en euros',['Alojamiento','Datos','Dominio anual','Agente','Otros','Usuarios activos','Peticiones por usuario','Precio por petición'].map((x,i)=>'<label class="row">'+x+' <input style="width:100px" type="number" min="0" step="any" value="'+[20,0,12,20,0,100,10,.002][i]+'"></label>').join('')+'<output></output><small>HIPÓTESIS EDITABLES · SIN IMPUESTOS NI TIENDAS</small>')
 box.oninput=()=>{let [a,b,c,d,e,f,g,h]=Array.from(box.querySelectorAll('input'),x=>Math.max(0,+x.value));let fixed=a+b+c/12+d+e,api=f*g*h;$('output').textContent='Fijo '+fixed.toFixed(2)+' € + API '+api.toFixed(2)+' € = '+(fixed+api).toFixed(2)+' €/mes'};box.oninput()}
 if(n===21){set('Prueba MiDespensa','<iframe title="MiDespensa local" src="despensa.html"></iframe><div class="row"><a href="despensa.html" target="_blank">Abrir demo ↗</a><a download href="despensa.html">Descargar proyecto HTML ↓</a></div><h3>Plan del producto completo</h3>'+['Estructura y navegación','Autenticación','Familias y permisos','Registro de productos','Caducidades','Lista de compra','Diseño móvil','Instalación PWA','Modo sin conexión','Pruebas y revisión','Despliegue y dominio'].map((x,i)=>'<label><input type="checkbox" '+(data.tasks[i]?'checked':'')+'> T'+num(i+1)+' · '+x+'</label>').join(''));box.querySelectorAll('input').forEach((el,i)=>el.onchange=()=>{data.tasks[i]=el.checked;save()})}
 if(n===24)set('Código abierto','<a href="'+url+'">Explorar el repositorio ↗</a> · <a href="'+url+'/archive/refs/heads/main.zip">Descargar fuentes ↓</a>')
}
const terms={'API':'Contrato que define cómo se comunican dos programas.','Backend':'Servicios que procesan datos y reglas en el servidor.','Branch':'Rama de desarrollo en Git.','Caché':'Copia reutilizable de recursos o respuestas.','CI/CD':'Integración continua y entrega o despliegue continuo.','CMS':'Gestor de contenidos para editar una web desde un panel.','Commit':'Instantánea registrada en Git.','CRUD':'Crear, leer, actualizar y eliminar registros.','DNS':'Sistema que resuelve nombres de dominio.','E2E':'Prueba de un recorrido completo de usuario.','Frontend':'Interfaz que utiliza la persona.','Git':'Control de versiones distribuido.','HTTPS':'HTTP protegido mediante TLS.','LLM':'Modelo de lenguaje de gran tamaño.','Localhost':'Nombre que apunta al propio dispositivo.','Manifest':'Archivo que describe nombre, iconos e inicio de una aplicación web.','Merge':'Integración de ramas.','PWA':'Aplicación web progresiva.','Pull request':'Solicitud para revisar e integrar cambios.','Rollback':'Vuelta a una versión anterior.','SDK':'Kit de desarrollo para una plataforma.','Service worker':'Proceso web orientado a eventos que puede atender peticiones sin red.','Staging':'Entorno de validación previo a producción.','Token':'Unidad de texto procesada por un modelo.'}
function glossary(){main.innerHTML='<article><small>CONSULTA RÁPIDA</small><h1>Glosario</h1><input id="filter" placeholder="Filtrar términos" aria-label="Filtrar términos"><div id="list"></div></article>'
 $('#filter').oninput=e=>$('#list').innerHTML=Object.entries(terms).filter(x=>x.join(' ').toLowerCase().includes(e.target.value.toLowerCase())).map(([k,v])=>'<p><b>'+k+'</b> · '+v+'</p>').join('')||'Sin resultados';$('#filter').dispatchEvent(new Event('input'))}
function popup(t){$('dialog section').innerHTML=t;dlg.showModal()}
$('#find').onclick=()=>{popup('<h2>Buscar en el manual</h2><input id="query" placeholder="Ej. caducidad" aria-label="Buscar en el manual"><div id="result"></div>');let q=$('#query'),norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();q.oninput=()=>$('#result').innerHTML=order.filter(n=>norm(get(n).join(' ')).includes(norm(q.value))).map(n=>'<a href="#c'+n+'">'+get(n)[0]+'</a>').join('')||'Sin resultados';q.oninput();q.focus()}
$('#menu').onclick=()=>document.body.classList.toggle('open')
document.addEventListener('click',e=>{if(e.target.closest('a')){dlg.close();document.body.classList.remove('open')}if(e.target.closest('main'))document.body.classList.remove('open')})
let pending
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pending=e})
$('#install').onclick=async()=>{if(pending){await pending.prompt();pending=null;return}
popup('<h2>Instalar el manual</h2><p><b>iPhone o iPad</b> · En Safari pulsa Compartir → Añadir a pantalla de inicio. Activa Abrir como app web si aparece.</p><p><b>Android</b> · En Chrome abre el menú ⋮ → Instalar aplicación o Añadir a pantalla de inicio.</p><p><b>Ordenador</b> · Abre el enlace HTTPS en Chrome o Edge y busca Instalar en la barra de direcciones o el menú de aplicaciones.</p><p>Espera el aviso de disponibilidad sin conexión al pie de Inicio. El progreso se guarda en este navegador. Los enlaces externos necesitan red.</p>')}
window.onhashchange=render
render()
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(console.error)
