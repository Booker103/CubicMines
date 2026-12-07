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
/* detalles: barra de progreso, volver arriba, aparicion suave y chispas al pulsar */
(()=>{const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pg=document.createElement('div');pg.id='pg';document.body.append(pg);
const tp=document.createElement('button');tp.id='top';tp.type='button';tp.setAttribute('aria-label','Volver arriba');tp.textContent='▲';document.body.append(tp);
tp.onclick=()=>scrollTo({top:0,behavior:rm?'auto':'smooth'});
let t=0;addEventListener('scroll',()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;const h=document.documentElement,m=h.scrollHeight-innerHeight;pg.style.width=(m>0?scrollY/m*100:0)+'%';tp.classList.toggle('on',scrollY>700)})},{passive:true});
if(!rm&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.sec,.band,.stats,.strip,.pillars,.ph .wrap').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*.9)return;el.classList.add('r');io.observe(el)})}
if(!rm&&matchMedia('(hover:hover) and (pointer:fine)').matches)addEventListener('pointerdown',e=>{const c=['#ffc83d','#43d3ff','#a45af0','#ffffff','#ff9a1f'];
for(let i=0;i<8;i++){const s=document.createElement('i');s.className='spark';s.style.cssText=`left:${e.clientX-3}px;top:${e.clientY-3}px;background:${c[i%5]}`;document.body.append(s);
const a=i/8*6.283,d=18+Math.random()*16;s.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(.3)`,opacity:0}],{duration:520,easing:'ease-out'}).onfinish=()=>s.remove()}});
})();
