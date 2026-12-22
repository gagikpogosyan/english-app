/* перевод вопроса по нажатию; переводы в tests_ru.js (составил ИИ) */
const tqKey=s=>s.toLowerCase().replace(/_{2,}|\.{3,}|…+/g,'_').replace(/[^a-z0-9_]+/g,' ').trim();
document.addEventListener('click',e=>{
 const el=e.target.closest('.tqq .tqt, .tqq .tqm>div:first-child');if(!el||typeof TQRU==='undefined')return;
 const card=el.closest('.tqq'),next=el.nextElementSibling;
 if(next&&next.classList.contains('tqru'))return next.remove();
 const item=el.closest('.tqm')||card,done=!!(item.querySelector('select:disabled')||card.matches('.tqm')||card.querySelector('.tqw'))&&(item===card||!!item.querySelector('select:disabled'));
 const x=card.id.startsWith('tqxc')?TQX[card.id.slice(4)]:null;let en;
 if(x&&x.k==='w'){if(!done)return toast('Перевод откроется после ответа');en=x.a[0]}
 else if(x)en=x.q;
 else{const id=(item.id||'').match(/^tq(\d+)$/);if(!id)return;en=TQ[+id[1]][0]}
 const ru=TQRU[tqKey(en)];if(!ru)return;
 const about=((x&&x.h)||'')+' '+((card.querySelector('.tqhint,.tqt')||{}).textContent||'')+' '+en;
 if(!done&&(/synonym|antonym|definition|meaning|match|plural|синоним|антоним|определение/i.test(about)||en.trim().split(/\s+/).length<3&&!en.includes('_')))return toast('Перевод откроется после ответа');
 const d=document.createElement('div');d.className='tqru';d.textContent=item===card?ru:ru.replace(/^[^:]{0,90}: /,'');el.after(d)});
