/* Motor de la historia: seis capítulos (js/capitulos.js). Un solo camino: «Continuar». */
(function(){
const R=()=>window.RDA,esc=t=>R().esc(t),H=()=>window.HIST;
const order=()=>Object.keys(H());
const S=()=>{const s=R().S;s.h=s.h||{};const h=s.h;if(!h.c){h.c="c1";h.s="inicio"}h.notes=h.notes||{};if(typeof h.done!=="object"||h.done===null||h.done===true)h.done=h.done===true?{c1:true}:{};return h};
let timer=null;
const rootsOf=c=>{const cap=(window.CAPS||[]).find(x=>x.id===c);return cap?cap.raices:[]};
const paras=(sc,h)=>sc.txt.map(p=>typeof p==="function"?p(h):p).filter(Boolean).map(p=>`<p>${p}</p>`).join("");
function recap(h,k){const ch=H()[k];const body=ch.recap?ch.recap(h):`<p><b>Tu línea del cuaderno:</b> ${h.notes[k]?"«"+esc(h.notes[k])+"»":"(en blanco)"}</p>`;
 const nxt=order().find(o=>!h.done[o]);
 return `<p class="mut"><a href="#/">← Inicio</a> · ${esc(ch.t)} · <b>Ya lo hiciste</b></p><div class="card hist-scene"><h2>Recordatorio</h2>${body}${nxt?`<p><button class="btn" data-hnext="${nxt}">Continuar la historia (${esc(H()[nxt].t)}) →</button></p>`:`<p>Has terminado los seis capítulos.</p>`}<p><button class="btn sec" data-hredo="${k}">Repasar este capítulo entero</button></p></div>`}
function render(){const h=S();
 if(h.recap&&h.done[h.recap])return recap(h,h.recap);
 const ch=H()[h.c]||H().c1,sc=ch.sc[h.s]||ch.sc[ch.ini],o=order(),i=o.indexOf(h.c);
 let b=`<p class="mut"><a href="#/">← Inicio</a> · Capítulo ${i+1} de ${o.length} · ~${ch.min||5} min · <b>${esc(sc.t)}</b></p><div class="card hist-scene">${paras(sc,h)}`;
 if(sc.vid)b+=`<div class="card vid"><b>🎬 Para ver</b><p><a class="btn" href="${sc.vid.u}" target="_blank" rel="noopener">${esc(sc.vid.t)}</a></p><p class="mut"><small>${esc(sc.vid.n)} Se abre en otra pestaña; vuelve aquí cuando termines.</small></p></div>`;
 if(sc.nota)b+=`<details class="xtra"><summary>ⓘ Una cosa más</summary><p>${sc.nota}</p></details>`;
 if(sc.ex)b+=`<div class="card"><p><button class="btn" id="h-timer" data-s="${sc.ex}">Empezar ${Math.round(sc.ex/60)} min</button> <span id="h-clock" class="mut"></span></p><p id="h-cue"></p></div>`;
 if(sc.diary)b+=`<label>Tu línea de hoy</label><textarea id="h-note" rows="3">${esc(h.notes[h.c]||"")}</textarea>`;
 const cs=sc.ch||[];b+=cs.map((c,j)=>`<button class="${cs.length===1?"btn big":"choice"}" data-hgo="${c[1]}" data-hef="${c[2]||""}">${esc(c[0])}</button>`).join("")+"</div>";
 if(sc.fin){h.done[h.c]=true;R().save();const nx=o[i+1];
  if(!ch.v2){const rs=rootsOf(h.c);if(rs.length)b+=`<details class="xtra"><summary>ⓘ Una cosa más (opcional, no hace falta)</summary>${rs.map(r=>`<p><a href="#/r/${r.id}"><b>${esc(r.t)}</b></a><br><small class="mut">${esc(r.d||"")}</small></p>`).join("")}</details>`}
  b+=`<p class="mut">Sugerencia: un capítulo al día. Puedes seguir cuando quieras.</p>`;
  b+=nx?`<p><button class="btn big" data-hnext="${nx}">Continuar: ${esc(H()[nx].t)} →</button></p>`:`<div class="card"><b>Has llegado al final de la historia.</b><p>Ahora el camino es tuyo: tu experimento de ocho semanas, tu cuaderno y la caja «cómo te sientes hoy» en el inicio.</p></div>`}
 return b}
window.RDA_HIST=()=>render();
window.RDA_HIST_LIST=()=>{const h=S(),o=order(),cur=o.find(k=>!h.done[k]);return `<div class="camino">${o.map(k=>{const t=H()[k].t;return h.done[k]?`<a class="paso hecho" href="#/historia" data-hjump="${k}">✓ ${esc(t)}</a>`:k===cur?`<span class="paso actual">${esc(t)}</span>`:`<span class="paso">${esc(t)}</span>`}).join("")}</div>`};
window.RDA_HIST_CTA=()=>{const h=S(),o=order(),cur=o.find(k=>!h.done[k]);const started=h.s&&(h.s!=="inicio"||h.c!=="c1"||Object.keys(h.done).length);return started?"Continuar":"Empezar"};
window.RDA_HIST_POS=()=>{const h=S(),o=order();return "Capítulo "+(o.indexOf(h.c)+1)+" de "+o.length};
document.addEventListener("click",e=>{const t=e.target.closest?e.target.closest("[data-hgo],[data-hnext],[data-hjump],[data-hredo],#h-timer"):null;if(!t)return;const h=S();
 if(t.dataset.hjump){h.recap=t.dataset.hjump;R().save();return}
 if(t.dataset.hredo){h.c=t.dataset.hredo;h.s=H()[h.c].ini;h.recap=null;R().save();window.scrollTo(0,0);R().render();return}
 if(t.dataset.hnext){h.recap=null;h.c=t.dataset.hnext;h.s=H()[h.c].ini;R().save();window.scrollTo(0,0);R().render();return}
 if(t.dataset.hgo){const ef=t.dataset.hef;if(ef&&ef.includes(":")){const k=ef.indexOf(":");h.notes[ef.slice(0,k)]=ef.slice(k+1)}const n=document.getElementById("h-note");if(n)h.notes[h.c]=n.value;h.recap=null;h.s=t.dataset.hgo;R().save();window.scrollTo(0,0);R().render();return}
 if(t.id==="h-timer"&&!timer){let sec=+t.dataset.s||180;const c=document.getElementById("h-clock");const total=sec,P=((H()[S().c].sc[S().s]||{}).pautas)||[];const tick=()=>{if(!document.getElementById("h-clock")){clearInterval(timer);timer=null;return}c.textContent=Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");const el=total-sec;let cue="";for(const q of P)if(q[0]<=el)cue=q[1];const cu=document.getElementById("h-cue");if(cu)cu.textContent=cue;if(sec--<=0){clearInterval(timer);timer=null;c.textContent="Terminado. Puedes seguir."}};tick();timer=setInterval(tick,1000)}
});
document.addEventListener("input",e=>{if(e.target&&e.target.id==="h-note"){const h=S();h.notes[h.c]=e.target.value;R().save()}});
})();
