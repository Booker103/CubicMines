const lang=()=>document.documentElement.getAttribute('data-lang')==='en'?'en':'es';
const TX={es:{load:'Cargando…',nodemo:'La demo todavía no está disponible.',top:'Volver arriba'},en:{load:'Loading…',nodemo:'The demo is not available yet.',top:'Back to top'}};
const L=k=>TX[lang()][k];
const BN=['Grass','Dirt','Stone','Sand','Snow','Ice','Gold','Coal','Bright crystal','Lava','Water','TNT','Obsidian','Magic crystal','Brick','Planks','Marble','Pink wool','Blue wool','Cactus','Green concrete','Violet crystal','Jukebox','Trampoline','Portal','Hibiscus','Cave lily','Frost flower'];
(()=>{const h=document.documentElement,T0=document.title,mt=document.querySelector('meta[name=description]'),D0=mt?mt.content:'';
function setLang(l,save){h.setAttribute('data-lang',l);h.lang=l;h.removeAttribute('data-ask');if(save){try{localStorage.setItem('cm_lang',l)}catch(e){}}
document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
['alt','aria-label'].forEach(a=>document.querySelectorAll('[data-en-'+a+']').forEach(e=>e.setAttribute(a,e.getAttribute('data-'+(l==='en'?'en':'es')+'-'+a))));
document.title=l==='en'&&h.dataset.titleEn?h.dataset.titleEn+' · Cubic Mines':T0;if(mt)mt.content=l==='en'&&h.dataset.descEn?h.dataset.descEn:D0;
dispatchEvent(new Event('cm-lang'))}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l,true));
const ask=h.hasAttribute('data-ask');setLang(lang(),false);
if(ask){const d=document.createElement('dialog');d.id='langd';d.innerHTML='<h2>Elige tu idioma · Choose your language</h2><div class="cta"><button class="btn g" data-l="es" type="button">Español</button><button class="btn b" data-l="en" type="button">English</button></div>';
d.querySelectorAll('button').forEach(b=>b.onclick=()=>{setLang(b.dataset.l,true);d.close()});d.addEventListener('cancel',e=>e.preventDefault());document.body.append(d);d.showModal()}})();
const $=s=>document.querySelector(s);
const mb=$('.menu'),ul=$('#links');
mb.onclick=()=>mb.setAttribute('aria-expanded',ul.classList.toggle('open'));
if($('#pal')){const B=[['Hierba','linear-gradient(#6ab04c 45%,#8b5e3c 45%)'],['Tierra','#8b5e3c'],['Piedra','#8a8d91'],['Arena','#e8d58c'],['Nieve','#f4f8fc'],['Hielo','#a8dcf5'],['Oro','#ecc231'],['Carbón','#313136'],['Cristal brillante','#4fd0ff'],['Lava','#ff6a1f'],['Agua','#4381d8'],['TNT','#d63426'],['Obsidiana','#170f2a'],['Cristal mágico','#9a78f5'],['Ladrillo','#a85543'],['Tablones','#c8975a'],['Mármol','#ecedf1'],['Lana rosa','#ff88bb'],['Lana azul','#3a52d0'],['Cactus','#3e8b43'],['Hormigón verde','#2eaa44'],['Cristal violeta','#7a3fd6'],['Jukebox','#70309a'],['Trampolín','#3366e8'],['Portal','#4fdcff'],['Hibisco','#ff6a3a'],['Lirio de cueva','#b060f5'],['Flor de escarcha','#c0f0ff']];
const rp=()=>{$('#pal').innerHTML=B.map((b,i)=>`<li><i style="background:${b[1]}"></i>${lang()==='en'?BN[i]:b[0]}</li>`).join('')};rp();addEventListener('cm-lang',rp)}
if($('.gal')){const d=$('dialog:not(#langd):not(#catd)'),im=d.querySelector('img'),c=d.querySelector('p');
document.querySelectorAll('.gal a').forEach(a=>a.onclick=e=>{e.preventDefault();im.src=a.href;im.alt=c.textContent=a.innerText.trim();d.showModal()});
d.onclick=()=>d.close()}
if($('#stage')){const st=$('#stage'),cv=$('#cover'),msg=$('#msg'),fs=$('#fs'),rl=$('#rl');let fr;
$('#play').onclick=async()=>{msg.textContent=L('load');
try{const r=await fetch('demo/index.html',{method:'HEAD'});if(!r.ok)throw 0}catch(e){msg.textContent=L('nodemo');return}
fr=document.createElement('iframe');fr.src='demo/index.html';fr.title='Cubic Mines (demo)';fr.allow='fullscreen; autoplay; gamepad';
st.appendChild(fr);cv.hidden=true;fs.disabled=rl.disabled=false;fr.focus()};
fs.onclick=()=>st.requestFullscreen&&st.requestFullscreen();rl.onclick=()=>{if(fr)fr.src=fr.src}}
if($('#cat')){const d=$('#catd');$('#cat').onclick=e=>{e.preventDefault();d.showModal()};d.onclick=()=>d.close()}
/* detalles: barra de progreso, volver arriba, aparicion suave y chispas al pulsar */
(()=>{const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pg=document.createElement('div');pg.id='pg';document.body.append(pg);
const tp=document.createElement('button');tp.id='top';tp.type='button';tp.setAttribute('aria-label',L('top'));addEventListener('cm-lang',()=>tp.setAttribute('aria-label',L('top')));tp.textContent='▲';document.body.append(tp);
tp.onclick=()=>scrollTo({top:0,behavior:rm?'auto':'smooth'});
let t=0;addEventListener('scroll',()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;const h=document.documentElement,m=h.scrollHeight-innerHeight;pg.style.width=(m>0?scrollY/m*100:0)+'%';tp.classList.toggle('on',scrollY>700)})},{passive:true});
if(!rm&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.sec,.band,.stats,.strip,.pillars,.ph .wrap').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*.9)return;el.classList.add('r');io.observe(el)})}
if(!rm&&matchMedia('(hover:hover) and (pointer:fine)').matches)addEventListener('pointerdown',e=>{const c=['#ffc83d','#43d3ff','#a45af0','#ffffff','#ff9a1f'];
for(let i=0;i<8;i++){const s=document.createElement('i');s.className='spark';s.style.cssText=`left:${e.clientX-3}px;top:${e.clientY-3}px;background:${c[i%5]}`;document.body.append(s);
const a=i/8*6.283,d=18+Math.random()*16;s.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(.3)`,opacity:0}],{duration:520,easing:'ease-out'}).onfinish=()=>s.remove()}});
})();
