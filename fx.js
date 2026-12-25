/* Конфетти за верные ответы и плавный счётчик чисел. */
(()=>{
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const COLORS=['#ffffff','#a9f0d0','#b3d0ff','#ffcdb5','#dacdff'];
let px=innerWidth/2,py=innerHeight/2;
addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY},{capture:true,passive:true});

function burst(x,y,n,power){if(calm()||!document.body.animate)return;
 for(let i=0;i<n;i++){const b=document.createElement('i');b.className='fx-bit';
  b.style.cssText=`left:${x-4}px;top:${y-6}px;background:${COLORS[i%COLORS.length]}`;document.body.appendChild(b);
  const a=Math.random()*Math.PI*2,d=power*(.4+Math.random()*.6),dx=Math.cos(a)*d,dy=Math.sin(a)*d-power*.5,r=Math.random()*540-270;
  b.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${dx}px,${dy}px) rotate(${r/2}deg)`,opacity:1,offset:.55},
   {transform:`translate(${dx*1.15}px,${dy+power}px) rotate(${r}deg)`,opacity:0}],{duration:650+Math.random()*450,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>b.remove()}}

/* числа в статистике набегают от нуля */
function count(){if(calm())return;document.querySelectorAll('#view .stats b,#view .stat b').forEach(el=>{
 if(el.children.length)return;const text=el.textContent,m=text.match(/^(\d+)(\D*)$/);if(!m||+m[1]<2)return;const to=+m[1],t0=performance.now();
 const step=t=>{const k=Math.min(1,(t-t0)/600);el.textContent=k<1?Math.round(to*(1-Math.pow(1-k,3)))+m[2]:text;if(k<1&&el.isConnected)requestAnimationFrame(step)};
 requestAnimationFrame(step);setTimeout(()=>{el.textContent=text},800)})}

const wrap=(name,before,after)=>{const f=window[name];if(typeof f!=='function')return;
 window[name]=function(...args){const c=before&&before(...args);const r=f.apply(this,args);after&&after(c,...args);return r}};

/* sfx вызывается при каждом ответе: здесь же отключаем повторное «появление» страницы */
wrap('sfx',ok=>{const v=document.getElementById('view');if(v)v.classList.remove('in');if(ok)burst(px,py,14,70)});
wrap('finish',null,()=>{if(document.querySelector('#lb .done'))[.25,.5,.75].forEach((k,i)=>setTimeout(()=>burst(innerWidth*k,innerHeight*.3,30,150),i*160))});
wrap('go',null,count);
count();
})();
