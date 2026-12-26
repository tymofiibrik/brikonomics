// Спільне: екранування, підказка, головні убори
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const num=x=>String(x).replace('.',',');
const plural=(n,a,b,c)=>n%10==1&&n%100!=11?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;
const median=a=>{const b=[...a].sort((x,y)=>x-y),m=b.length>>1;return b.length%2?b[m]:(b[m-1]+b[m])/2};
// Підказка для всього, що має data-tip: миша, дотик, клавіатура
(()=>{const t=document.createElement('div');t.id='tip';t.setAttribute('role','status');document.body.append(t);
const show=(el,x,y)=>{t.textContent=el.dataset.tip;t.classList.add('on');const r=t.getBoundingClientRect();t.style.left=Math.max(8,Math.min(innerWidth-r.width-8,x+12))+'px';t.style.top=(y-r.height-12<8?y+18:y-r.height-12)+'px'};
const hide=()=>t.classList.remove('on');
document.addEventListener('pointermove',e=>{const el=e.target.closest?.('[data-tip]');el?show(el,e.clientX,e.clientY):hide()});
document.addEventListener('pointerdown',e=>{const el=e.target.closest?.('[data-tip]');el?show(el,e.clientX,e.clientY):hide()});
document.addEventListener('focusin',e=>{const el=e.target.closest?.('[data-tip]');if(el){const r=el.getBoundingClientRect();show(el,r.left+r.width/2,r.top)}else hide()});
document.addEventListener('focusout',hide);addEventListener('scroll',hide,{passive:true})})();
// Мальований головний убір за описом обкладинки. Кольори приблизні
const hat=(kind,c)=>{const o='stroke="#12162b" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"',[a,b]=c||[];
const g=kind=='cap'?`<path d="M10 40C10 18 24 9 39 9s28 10 28 31z" fill="${a}" ${o}/><path d="M36 40c12-4 38-5 53 5-15 5-38 5-53 0z" fill="${b}" ${o}/><path d="M39 9c-7 8-9 19-9 31" fill="none" ${o} opacity=".45"/><circle cx="39" cy="8" r="3" fill="${b}" ${o}/>`
:kind=='hat'?`<path d="M26 38c0-20 4-27 12-27 5 0 6 3 10 3s5-3 10-3c8 0 12 7 12 27z" fill="${a}" ${o}/><path d="M26 32h44v7H26z" fill="${b}" ${o}/><ellipse cx="48" cy="42" rx="41" ry="7" fill="${a}" ${o}/>`
:kind=='ushanka'?`<path d="M18 30C18 13 32 7 48 7s30 6 30 23z" fill="${a}" ${o}/><path d="M14 24h68v13H14z" fill="${b}" ${o}/><path d="M14 35h13v17H17zM82 35H69v17h10z" fill="${b}" ${o}/>`
:`<path d="M20 44C20 20 32 10 48 10s28 10 28 34" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="1 7" stroke-linecap="round" opacity=".55"/>`;
return `<svg viewBox="0 0 96 56" aria-hidden="true">${g}</svg>`};
