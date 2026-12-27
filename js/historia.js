/* Motor de la historia: seis capítulos (js/capitulos.js). Una escena a la vez, con decisiones y un ejercicio real. */
(function(){
const R=()=>window.RDA,esc=t=>R().esc(t),H=()=>window.HIST;
const order=()=>Object.keys(H());
const S=()=>{const s=R().S;s.h=s.h||{};const h=s.h;if(!h.c){h.c="c1";h.s="inicio"}h.crit=h.crit||0;h.notes=h.notes||{};if(typeof h.done!=="object"||h.done===null)h.done={};if(h.done===true)h.done={c1:true};return h};
let timer=null;
const rootsOf=c=>{const cap=(window.CAPS||[]).find(x=>x.id===c);return cap?cap.raices:[]};
function render(){const h=S(),ch=H()[h.c]||H().c1,sc=ch.sc[h.s]||ch.sc[ch.ini];
 let b=`<p class="mut"><a href="#/">← Volver</a> · ${esc(ch.t)} · <b>${esc(sc.t)}</b></p><div class="card hist-scene">${sc.txt.map(p=>`<p>${p}</p>`).join("")}`;
 if(sc.ex)b+=`<div class="card"><p><button class="btn" id="h-timer" data-s="${sc.ex}">Empezar ${Math.round(sc.ex/60)} min</button> <span id="h-clock" class="mut"></span></p></div>`;
 if(sc.diary)b+=`<label>Tu línea de hoy</label><textarea id="h-note" rows="3">${esc(h.notes[h.c]||"")}</textarea>`;
 b+=(sc.ch||[]).map(c=>`<button class="choice" data-hgo="${c[1]}" data-hef="${c[2]||""}">${esc(c[0])}</button>`).join("")+"</div>";
 if(sc.fin){h.done[h.c]=true;R().save();const o=order(),i=o.indexOf(h.c),nx=o[i+1];
  b+=`<div class="banner">Criterio ganado en este capítulo: <b>${h.crit}</b>. Te sugerimos un capítulo al día para que dé tiempo a asentar lo que notas, pero puedes seguir cuando quieras.</div>`;
  const rs=rootsOf(h.c);if(rs.length)b+=`<h3>Para saber más (raíces)</h3>${rs.map(r=>`<a class="choice" href="#/r/${r.id}" style="text-decoration:none"><b>${esc(r.t)}</b><small>${esc(r.d||"")}</small></a>`).join("")}`;
  b+=nx?`<p><button class="btn" data-hnext="${nx}">Ir al capítulo siguiente →</button></p>`:`<div class="card"><b>Has llegado al final de la historia.</b><p>Ahora el camino es tuyo: tu experimento de ocho semanas, tu cuaderno y tu caja «cómo te sientes hoy». Puedes volver a cualquier capítulo desde el inicio.</p></div>`;
  b+=`<p><a href="#/">Volver al inicio</a></p>`}
 return b}
window.RDA_HIST=()=>render();
window.RDA_HIST_LIST=()=>{const h=S();return order().map(k=>`<a class="node" href="#/historia" data-hjump="${k}" style="--ac:#d6b25e"><b>${h.done[k]?"✓ ":""}${esc(H()[k].t)}</b></a>`).join("")};
window.RDA_HIST_STARTED=()=>{const h=S();return h.s&&(h.s!=="inicio"||h.c!=="c1"||Object.keys(h.done).length)};
document.addEventListener("click",e=>{const t=e.target.closest?e.target.closest("[data-hgo],[data-hnext],[data-hjump],#h-reset,#h-timer"):null;if(!t)return;const h=S();
 if(t.dataset.hjump){h.c=t.dataset.hjump;h.s="inicio";h.crit=0;R().save();return}
 if(t.dataset.hnext){h.c=t.dataset.hnext;h.s=H()[h.c].ini;h.crit=0;R().save();window.scrollTo(0,0);R().render();return}
 if(t.dataset.hgo){const ch=H()[h.c],ef=t.dataset.hef;if(ef==="c+1")h.crit++;else if(ef&&ef.startsWith("motiv:"))h.notes.motiv=ef.slice(6);const nx=ch.sc[t.dataset.hgo];if(nx&&nx.crit)h.crit+=nx.crit;const n=document.getElementById("h-note");if(n)h.notes[h.c]=n.value;h.s=t.dataset.hgo;R().save();R().render();return}
 if(t.id==="h-timer"&&!timer){let sec=+t.dataset.s||180;const c=document.getElementById("h-clock");const tick=()=>{if(!document.getElementById("h-clock")){clearInterval(timer);timer=null;return}c.textContent=Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");if(sec--<=0){clearInterval(timer);timer=null;c.textContent="Terminado. Puedes seguir."}};tick();timer=setInterval(tick,1000)}
});
document.addEventListener("input",e=>{if(e.target&&e.target.id==="h-note"){const h=S();h.notes[h.c]=e.target.value;R().save()}});
})();
