const $=s=>document.querySelector(s);
const mb=$('.menu'),ul=$('#links');
mb.onclick=()=>mb.setAttribute('aria-expanded',ul.classList.toggle('open'));
if($('#pal')){const B=[['Hierba','linear-gradient(#6ab04c 45%,#8b5e3c 45%)'],['Tierra','#8b5e3c'],['Piedra','#8a8d91'],['Arena','#e8d58c'],['Nieve','#f4f8fc'],['Hielo','#a8dcf5'],['Oro','#ecc231'],['Carbón','#313136'],['Cristal brillante','#4fd0ff'],['Lava','#ff6a1f'],['Agua','#4381d8'],['TNT','#d63426'],['Obsidiana','#170f2a'],['Cristal mágico','#9a78f5'],['Ladrillo','#a85543'],['Tablones','#c8975a'],['Mármol','#ecedf1'],['Lana rosa','#ff88bb'],['Lana azul','#3a52d0'],['Cactus','#3e8b43'],['Hormigón verde','#2eaa44'],['Cristal violeta','#7a3fd6'],['Jukebox','#70309a'],['Trampolín','#3366e8'],['Portal','#4fdcff'],['Hibisco','#ff6a3a'],['Lirio de cueva','#b060f5'],['Flor de escarcha','#c0f0ff']];
$('#pal').innerHTML=B.map(b=>`<li><i style="background:${b[1]}"></i>${b[0]}</li>`).join('')}
if($('.gal')){const d=$('dialog'),im=d.querySelector('img'),c=d.querySelector('p');
document.querySelectorAll('.gal a').forEach(a=>a.onclick=e=>{e.preventDefault();im.src=a.href;im.alt=c.textContent=a.dataset.t;d.showModal()});
d.onclick=()=>d.close()}
if($('#stage')){const st=$('#stage'),cv=$('#cover'),msg=$('#msg'),fs=$('#fs'),rl=$('#rl');let fr;
$('#play').onclick=async()=>{msg.textContent='Cargando…';
try{const r=await fetch('demo/index.html',{method:'HEAD'});if(!r.ok)throw 0}catch(e){msg.textContent='La demo todavía no está disponible.';return}
fr=document.createElement('iframe');fr.src='demo/index.html';fr.title='Cubic Mines (demo)';fr.allow='fullscreen; autoplay; gamepad';
st.appendChild(fr);cv.hidden=true;fs.disabled=rl.disabled=false;fr.focus()};
fs.onclick=()=>st.requestFullscreen&&st.requestFullscreen();rl.onclick=()=>{if(fr)fr.src=fr.src}}
if($('#cat')){const d=$('#catd');$('#cat').onclick=e=>{e.preventDefault();d.showModal()};d.onclick=()=>d.close()}
