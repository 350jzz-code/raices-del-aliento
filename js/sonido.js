/* Sonido ambiente, generado al momento (sin archivos). Apagado hasta que se pulsa el altavoz. */
(function(){
const AC=window.AudioContext||window.webkitAudioContext;
// fundamental (Hz) y escala (semitonos) de cada paleta
const M=[0,2,4,7,9],m=[0,3,5,7,10],T={claro:[110,m],noche:[98,M],semilla:[73.4,M],raiz:[65.4,m],tronco:[87.3,M],ramas:[110,M],frio:[123.5,m],suenos:[92.5,M],flor:[116.5,M],fruto:[98,M],bosque:[87.3,M],atajo:[103.8,[0,1,6,7,11]],vertigo:[69.3,[0,1,6]],cabana:[98,M],alba:[110,M]};
function monta(c,sal){
  const g=(v,d)=>{const x=c.createGain();x.gain.value=v;x.connect(d);return x},osc=(t,f,d)=>{const o=c.createOscillator();o.type=t;o.frequency.value=f;o.connect(d);o.start();return o};
  const eco=c.createDelay(2);eco.delayTime.value=.62;const re=g(.42,eco);eco.connect(re);const eS=g(.5,sal);eco.connect(eS);
  const lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=420;lp.Q.value=.4;lp.connect(sal);
  const hal=g(.16,lp),lfo=g(.045,hal.gain);osc("sine",.07,lfo);
  const V=[[1,"triangle",.8],[1.003,"triangle",.8],[1.5,"sine",.55],[2.002,"sine",.35],[.5,"sine",.9]].map(([k,t,v])=>[osc(t,110*k,g(v,hal)),k]);
  const b=c.createBuffer(1,c.sampleRate*4,c.sampleRate),d=b.getChannelData(0);let q=0;for(let i=0;i<d.length;i++){q=.97*q+.03*(Math.random()*2-1);d[i]=q*6}
  const ru=c.createBufferSource();ru.buffer=b;ru.loop=true;const vi=c.createBiquadFilter();vi.type="bandpass";vi.frequency.value=420;vi.Q.value=.7;const gV=g(0,sal);ru.connect(vi);vi.connect(gV);const l2=g(170,vi.frequency);osc("sine",.11,l2);
  const ll=c.createBiquadFilter();ll.type="highpass";ll.frequency.value=2200;const gL=g(0,sal);ru.connect(ll);ll.connect(gL);ru.start();
  const nota=(f,t,v)=>{const e=c.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+.03);e.gain.exponentialRampToValueAtTime(.0001,t+3.6);e.connect(sal);e.connect(eco);[[1,1],[2.01,.22]].forEach(([k,a])=>{const o=c.createOscillator();o.frequency.value=f*k;const x=g(a,e);o.connect(x);o.start(t);o.stop(t+3.8)})};
  return{ajusta(P,t0){const[f]=T[P.pal]||T.claro;V.forEach(([o,k])=>o.frequency.setTargetAtTime(f*k,t0,1.4));gV.gain.setTargetAtTime(.02+.16*P.viento,t0,1.5);gL.gain.setTargetAtTime(P.aire==="lluvia"?.5:0,t0,1.2)},
    toca(P,t0){const[f,e]=T[P.pal]||T.claro;nota(f*(Math.random()<.5?2:4)*Math.pow(2,e[Math.random()*e.length|0]/12),t0,.045+Math.random()*.03)}};
}
let c=null,s=null,mas=null,P=null,rel=0;
const bucle=()=>{if(P&&c.state==="running")s.toca(P,c.currentTime+.05);rel=setTimeout(bucle,2600+Math.random()*4200)};
window.RDA_SONIDO={hay:!!AC,monta,
 enciende(p){P=p||P;if(!c){c=new AC();mas=c.createGain();mas.gain.value=0;const k=c.createDynamicsCompressor();mas.connect(k);k.connect(c.destination);s=monta(c,mas)}c.resume();s.ajusta(P,c.currentTime);mas.gain.setTargetAtTime(.8,c.currentTime,1.2);clearTimeout(rel);bucle()},
 apaga(){if(!c)return;mas.gain.setTargetAtTime(0,c.currentTime,.4);clearTimeout(rel);setTimeout(()=>{if(mas.gain.value<.02)c.suspend()},2500)},
 plano(p){P=p;if(c&&s)s.ajusta(p,c.currentTime)}};
document.addEventListener("visibilitychange",()=>{if(c&&mas.gain.value>.02){document.hidden?c.suspend():c.resume()}});
})();
