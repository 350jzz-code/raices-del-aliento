/* «Raíces del Aliento», la película: un árbol de hilos de luz en 3D y una cámara que lo recorre.
   Solo dibuja detrás del texto. El guion (qué se ve en cada página) está en planos.js. */
(function(){
"use strict";
const doc=document,raiz=doc.documentElement,rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const mez=(a,b,t)=>a+(b-a)*t,lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const azar=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ── Dónde está quien lee ── */
const datos=()=>{try{return window.RDA.S}catch(e){return{}}};
function clave(){const p=(location.hash||"#/").split("/");
  if(p[1]==="historia"){const h=datos().h;return"h:"+(h&&h.s||"inicio")}
  if((p[1]==="c"||p[1]==="r")&&p[2])return p[2];return p[1]==="mapa"?"mapa":"home"}

const caja=doc.createElement("div");caja.className="pelicula";caja.setAttribute("aria-hidden","true");
const lz=doc.createElement("canvas");caja.append(lz);doc.body.prepend(caja);
const gl=lz.getContext("webgl",{alpha:false,antialias:true,powerPreference:"high-performance"});
const menos=matchMedia("(prefers-reduced-motion: reduce)");
let quieto=menos.matches;try{const v=localStorage.getItem("rda_movimiento");if(v)quieto=v==="no"}catch(e){}

/* Colores de la página (también sirven si no hay WebGL) */
function tinta(P){const p=PALETAS[P.pal];raiz.style.setProperty("--acc",p.ac);caja.style.background=`linear-gradient(${p.cen},${p.hor})`}
function marca(k){doc.body.dataset.plano=k;doc.body.classList.toggle("en-historia",k.startsWith("h:"));doc.body.classList.toggle("en-mapa",k==="mapa")}
if(!gl){const f=()=>{const k=clave();marca(k);tinta(PLANO(k))};f();new MutationObserver(f).observe(doc.getElementById("app"),{childList:true});return}

/* ── Sombreadores ── */
const RUIDO=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}`;
const COMUN=`uniform mat4 VP;uniform vec2 of;uniform float T,viento,bajo;uniform vec3 ojo;
vec3 aire(vec3 p){float k=smoothstep(3.,24.,p.y)*viento;p.x+=k*(.42*sin(T*.7+p.y*.22+p.z*.3)+.16*sin(T*1.9+p.x*.8+p.y*.5));p.z+=k*.28*cos(T*.6+p.x*.3);return p;}
vec4 pro(vec3 p){vec4 c=VP*vec4(p,1.);c.xy+=of*c.w;return c;}
float capa(float y){return mix(smoothstep(-.12,.05,y),1.-smoothstep(-.7,.5,y),bajo);}`;
function programa(vs,fs){const s=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn("GLSL",gl.getShaderInfoLog(o));return o};
  const p=gl.createProgram();gl.attachShader(p,s(gl.VERTEX_SHADER,"precision highp float;\n"+vs));gl.attachShader(p,s(gl.FRAGMENT_SHADER,"precision highp float;\n"+fs));gl.linkProgram(p);
  const u={},a={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i),q=k.name.replace("[0]","");u[q]=[gl.getUniformLocation(p,k.name),k.type]}
  const m=gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);for(let i=0;i<m;i++){const k=gl.getActiveAttrib(p,i).name;a[k]=gl.getAttribLocation(p,k)}return{p,u,a}}
function pon(P,o){for(const k in o){const q=P.u[k];if(!q)continue;const[l,t]=q,v=o[k];
  if(t===gl.FLOAT)gl.uniform1f(l,v);else if(t===gl.FLOAT_VEC2)gl.uniform2fv(l,v);else if(t===gl.FLOAT_VEC3)gl.uniform3fv(l,v);else if(t===gl.FLOAT_VEC4)gl.uniform4fv(l,v);else if(t===gl.FLOAT_MAT4)gl.uniformMatrix4fv(l,false,v);else gl.uniform1i(l,v)}}

const PLANA="attribute vec2 a;varying vec2 u;void main(){u=a;gl_Position=vec4(a,0.,1.);}";
const pFondo=programa(PLANA,RUIDO+`
varying vec2 u;uniform vec3 F,Ri,Up,ojo,cen,hor,glo,luz;uniform vec2 of;uniform float asp,tn,T,bajo,estrellas,nubes,aurora,luna,sol;uniform vec3 astro;uniform float giroC;
void main(){
  vec2 q=(u-of)*vec2(asp,1.)*tn;vec3 d=normalize(F+q.x*Ri+q.y*Up);float y=d.y;
  float ang=giroC-atan(dot(d,Ri),dot(d,normalize(vec3(F.x,0.,F.z))));
  vec3 c=mix(hor,cen,smoothstep(-.02,.62,y));
  c+=glo*.38*exp(-abs(y-.02)*7.);
  float da=max(dot(d,astro),0.);c+=glo*(sol*(.34*pow(da,60.)+.20*pow(da,8.))+luna*(.35*pow(da,90.)+.16*pow(da,10.)));
  if(estrellas>.01){vec2 g=vec2(ang*46.,asin(clamp(y,-1.,1.))*46.);vec2 id=floor(g),f=fract(g)-.5;float r=h1(id);
    if(r>.80){vec2 o=(vec2(h1(id+3.1),h1(id+7.7))-.5)*.7;float b=(r-.80)*5.;float tw=.7+.3*sin(T*(1.+b*2.)+r*90.);
      c+=mix(vec3(1.,.9,.8),vec3(.8,.9,1.),h1(id+1.7))*estrellas*tw*b*b*smoothstep(.16*b+.05,0.,length(f-o))*smoothstep(.02,.3,y);}
    float v=dot(d,normalize(vec3(.5,.5,-.7)));c+=estrellas*.16*exp(-v*v*14.)*fb(vec2(ang*3.,y*5.))*mix(luz,vec3(.7,.7,1.),.6)*smoothstep(0.,.4,y);}
  if(aurora>.01&&y>0.){float k=0.;for(int i=0;i<3;i++){float fi=float(i);float x=ang*2.2+fi*1.7;float b=.20+.13*fi+.09*sin(x*1.3+T*.10)+.10*ns(vec2(x*1.7+T*.05,fi));
      float z=(y-b);k+=exp(-max(z,0.)*5.5)*smoothstep(-.035,.02,z)*(.45+.55*ns(vec2(x*9.+T*.15,fi*3.)));}
    c+=aurora*k*.34*mix(glo,vec3(.35,1.,.75),smoothstep(.6,.2,y));}
  if(nubes>.01){vec2 k=d.xz/(abs(y)+.22);k=k*.9+T*.008;float f=fb(k+fb(k*1.7)*.8);float e=mix(.78,.34,nubes);float den=smoothstep(e,e+.32,f)*smoothstep(-.02,.12,y);
    float s=fb(k+vec2(.18,.1)+fb(k*1.7)*.8);vec3 nb=mix(cen*1.1,mix(hor,glo,.45),clamp((f-s)*3.+.45,0.,1.));c=mix(c,nb,den*.72);}
  float dm=1.-da;
  if(bajo>.01){vec2 p=vec2(ang*3.2,y*3.+ojo.y*.55);float e=fb(p*vec2(1.2,3.4)+fb(p*1.6)*1.2);
    vec3 s=mix(cen,hor,smoothstep(.25,.8,e)*.75);
    float r=length(q-vec2(0.,-.02));s+=glo*.24*exp(-r*r*7.);
    vec2 id=floor(p*5.),f=fract(p*5.)-.5;float r1=h1(id);if(r1>.80){vec2 o=vec2(h1(id+2.),h1(id+5.))-.5;float pd=length((f-o*.5)*vec2(1.,1.5));s=mix(s,mix(hor,vec3(.5,.45,.4),.22)*(.55+.5*r1),smoothstep(.06+.24*(r1-.8)*4.,.04+.2*(r1-.8)*4.,pd)*.8);}
    float mi=abs(fb(p*2.3+4.)-.5);s+=glo*.10*smoothstep(.018,.0,mi);
    s*=1.-.45*smoothstep(.2,1.2,r);c=mix(c,s,bajo);}
  float mx=max(c.r,max(c.g,c.b));c=mix(c,1.-exp(-c*1.15),smoothstep(.55,1.1,mx));
  c+=vec3(1.,.72,.38)*sol*(1.-bajo)*.30*exp(-dm*260.);c=mix(c,vec3(1.,.95,.80),sol*(1.-bajo)*smoothstep(.0013,.0009,dm)*.96);
  c=mix(c,vec3(1.,.98,.95)*(.74+.34*fb(vec2(dot(d,Ri),dot(d,Up))*48.+3.)),luna*(1.-bajo)*smoothstep(.0034,.0030,dm));gl_FragColor=vec4(c,1.);}`);
const pCopia=programa(PLANA,`varying vec2 u;uniform sampler2D x;void main(){vec2 q=u*.5+.5;gl_FragColor=vec4(texture2D(x,q).rgb+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)/160.,1.);}`);

const pSuelo=programa(COMUN+`attribute vec2 a;varying vec3 w;void main(){w=vec3(a.x,0.,a.y);gl_Position=pro(w);}`,RUIDO+`
varying vec3 w;uniform vec3 suelo,hor,glo,luz,ojo,foco;uniform float bajo,savia,T;uniform vec3 hilo;
void main(){float r=length(w.xz),f=fb(w.xz*.9)*.6+fb(w.xz*5.)*.4;vec3 c=suelo*(.62+.85*f);
  c+=glo*.16*exp(-r*.16)*(.5+f);float df=length(w.xz-foco.xy);c+=luz*.20*exp(-df*df*.10)*(.6+f)*foco.z;
  float ra=abs(sin(atan(w.x,w.z)*5.5+fb(w.xz*.7)*3.));c+=hilo*.5*smoothstep(.10,.0,ra)*exp(-r*.42)*smoothstep(-.5,.1,savia);
  float d=distance(w,ojo);c=mix(c,mix(hor,glo,.12),smoothstep(12.,58.,d)*.92);gl_FragColor=vec4(c,1.-bajo);if(bajo>.98)discard;}`);

const pCinta=programa(COMUN+`attribute vec3 a;attribute vec2 b;varying vec2 v;varying float ds;void main(){v=b;ds=0.;vec3 w=a;gl_Position=pro(w);}`,`
varying vec2 v;uniform sampler2D x;uniform vec3 hor,cen,glo;uniform float bajo,capaT;void main(){float t=texture2D(x,v).a;vec3 c=mix(mix(cen,hor,.55),hor,capaT);c=mix(c,mix(hor,glo,.18),smoothstep(.55,1.,v.y)*.8);gl_FragColor=vec4(c,t*(1.-bajo));if(t<.02||bajo>.98)discard;}`);

const pMadera=programa(COMUN+`attribute vec3 a;attribute vec3 n;attribute float s;varying vec3 N,w;varying float S,al;void main(){w=aire(a);N=n;S=s;al=capa(a.y);gl_Position=pro(w);}`,RUIDO+`
varying vec3 N,w;varying float S,al;uniform vec3 ojo,cen,hor,glo,luz,hilo,Lz,foco;uniform float savia,bajo;
void main(){if(al<.02)discard;vec3 n=normalize(N),v=normalize(ojo-w);float an=atan(n.x,n.z);
  float cz=ns(vec2(an*9.,w.y*1.1))*.6+ns(vec2(an*24.,w.y*2.6))*.4;
  vec3 c=mix(cen*.55,mix(cen,hor,.35)*.8,cz);float l=max(dot(n,Lz),0.);c+=luz*l*.17*(.35+cz);
  float df=distance(w,vec3(foco.x,1.4,foco.y));c+=luz*.16*foco.z*exp(-df*df*.09)*cz;
  float rim=pow(1.-max(dot(n,v),0.),3.);c+=mix(glo,luz,.4)*rim*.26;
  c+=hilo*.10*smoothstep(savia+.05,savia-.12,S);
  float d=distance(w,ojo);vec3 nb=mix(mix(hor,glo,.1),mix(cen,hor,.5),bajo);c=mix(c,nb,smoothstep(mix(16.,8.,bajo),mix(75.,24.,bajo),d)*.85);
  gl_FragColor=vec4(c,al);}`);

const pHilo=programa(COMUN+`attribute vec3 a;attribute vec3 tg;attribute vec4 e;uniform float px,gros;varying float ld,S,R,G,al,ds;
void main(){vec3 w=aire(a);vec3 v=ojo-w;float d=length(v);vec3 n=normalize(cross(tg,v)+1e-5);float g=max(gros,px*d*1.6);w+=n*e.x*g+v/d*.03;ld=e.x;S=e.y;R=e.z;G=e.w;al=capa(a.y)*min(1.,gros*1.15/g+.25);
  float ty=clamp(a.y/11.5,0.,1.);vec2 ej=vec2(.55*sin(ty*3.1),.35*sin(ty*2.2+1.));float ca=dot(normalize(a.xz-ej+1e-4),normalize(v.xz));al*=mix(1.,smoothstep(-.02,.62,ca),smoothstep(.2,1.4,a.y)*smoothstep(11.8,10.,a.y)*smoothstep(2.4,1.6,length(a.xz-ej)));ds=d;gl_Position=pro(w);}`,`
varying float ld,S,R,G,al,ds;uniform float T,savia,rios,bajo,lat;uniform vec3 hilo,pulso;
vec3 rio(float g){return g<.5?vec3(.35,.95,.45):g<1.5?vec3(1.,.36,.30):g<2.5?vec3(1.,.80,.30):g<3.5?vec3(.93,.95,1.):vec3(.30,.58,1.);}
void main(){float x=abs(ld);float f=exp(-x*x*22.)+.22*exp(-x*x*3.5);
  float on=smoothstep(savia+.03,savia-.05,S);float ap=smoothstep(.98,.80,abs(S));
  float p=fract(S*2.2-T*(.075+.05*R+.05*rios)+R*7.);p=pow(1.-p,9.)*smoothstep(0.,.045,p);float p2=fract(S*5.-T*.11+R*13.);p+=.6*pow(1.-p2,14.)*smoothstep(0.,.05,p2);
  float fr=exp(-pow((S-savia)*16.,2.));vec3 c=mix(hilo,rio(G),rios*.92);
  float i=on*(.17+.10*R+.95*p*(.8+lat))+.030+fr*.55*step(-.99,savia)*step(savia,.97);
  vec3 o=(c*i+mix(pulso,c,rios*.5)*p*on*.55)*f*al*ap;o*=mix(1.,.42,rios)*mix(.5,1.,smoothstep(3.,14.,ds));o*=mix(1.,.4,smoothstep(mix(22.,9.,bajo),mix(80.,26.,bajo),ds));gl_FragColor=vec4(o,0.);}`);

const pBrote=programa(COMUN+`attribute vec3 a;attribute vec3 r;uniform float cant,tam,alto,tipo;varying float gi,R,Q,lz;
void main(){vec3 w=aire(a);w+=(r-.5)*vec3(.7,.6,.7);if(tipo>3.5)w.y-=.25;float c=smoothstep(r.x-.02,r.x+.10,cant*1.12);gi=(r.y-.5)*5.+.35*sin(T*(.8+r.z)+r.x*30.)*(.3+viento);if(tipo>3.5)gi=.15*sin(T+r.x*9.);R=r.z;Q=r.x;gl_Position=pro(w);float d=distance(w,ojo);lz=smoothstep(60.,8.,d);gl_PointSize=c*tam*(.65+.7*r.y)*alto/d;if(c<.02)gl_Position=vec4(2.,2.,2.,1.);}`,`
varying float gi,R,Q,lz;uniform sampler2D x;uniform float tipo;uniform vec3 c1,c2,hor,luz;void main(){vec2 p=gl_PointCoord-.5;float s=sin(gi),k=cos(gi);p=mat2(k,-s,s,k)*p;if(max(abs(p.x),abs(p.y))>.49)discard;vec4 t=texture2D(x,vec2((p.x+.5+tipo)/8.,p.y+.5));if(t.a<.05)discard;
  vec3 c=mix(c1,c2,R)*t.rgb;c=mix(mix(hor,c,.45),c,lz)*(.50+.45*Q)*(tipo>3.5?1.35:1.);gl_FragColor=vec4(c*t.a,t.a);}`);

const pAire=programa(COMUN+`attribute vec4 r;uniform vec3 cam,vel;uniform float cant,tam,alto,turb,giro,caja;varying float gi,R,al;
void main(){vec3 b=vec3(caja,caja*.8,caja);vec3 p=(r.xyz-.5)*b+vel*T*(.6+.8*r.w);p.x+=turb*sin(T*(.3+r.x*.5)+r.y*20.);p.y+=turb*.6*sin(T*(.25+r.z*.5)+r.x*20.);p.z+=turb*cos(T*(.28+r.y*.4)+r.w*20.);
  p=mod(p-cam+b*.5,b)-b*.5;if(giro>.0){float an=giro*T*(.25+.5*r.w);float s=sin(an),k=cos(an);p.xz=mat2(k,-s,s,k)*p.xz;}
  vec3 w=p+cam;gl_Position=pro(w);float d=distance(w,ojo);gi=r.x*6.3+T*(r.y-.5)*1.6;R=r.w;float bo=length(p/b)*2.;al=smoothstep(1.,.65,bo)*smoothstep(.5,1.6,d)*step(r.z,cant);
  al*=mix(smoothstep(-.1,.3,w.y),smoothstep(.1,-.4,w.y),bajo);gl_PointSize=min(tam*(.5+r.w)*alto/d,150.);if(al<.01)gl_Position=vec4(2.,2.,2.,1.);}`,`
varying float gi,R,al;uniform sampler2D x;uniform float celda,suma,T,par,rota;uniform vec3 c1,c2;void main(){vec2 p=gl_PointCoord-.5;float g=gi*rota;float s=sin(g),k=cos(g);p=mat2(k,-s,s,k)*p;if(rota>.5)p.y/=(.35+.65*abs(cos(T*.9+R*30.)));if(max(abs(p.x),abs(p.y))>.49)discard;
  vec4 t=texture2D(x,vec2((p.x+.5+celda)/8.,p.y+.5));float b=mix(1.,.25+.75*pow(.5+.5*sin(T*(1.+R*1.5)+R*50.),2.),par);float a=t.a*al*b;gl_FragColor=vec4(mix(c1,c2,R)*t.rgb*a,a*(1.-suma));}`);

const pFig=programa(COMUN+`attribute vec2 a;uniform vec3 pos,Ri;uniform vec2 tam,celda;varying vec2 v;void main(){vec3 w=pos+Ri*(a.x*.5*tam.x)+vec3(0.,(a.y*.5+.5)*tam.y,0.);v=vec2((celda.x+a.x*.499+.5)/4.,(celda.y+.5-a.y*.499)/3.);gl_Position=pro(w);}`,`
varying vec2 v;uniform sampler2D x;uniform float al;uniform vec3 hor;uniform float nb;void main(){vec4 t=texture2D(x,v);if(t.a<.01)discard;vec3 c=mix(t.rgb,hor*t.a,nb);gl_FragColor=vec4(c,t.a)*al;}`);

/* Las figuras simbólicas: una por tema */
const SIGNOS=["","ondas","latido","molecula","espejo","sellos","linea","umbral","ruido","espiral","ocho","seis","cien","pocos","fuentes","apoyo","cinco","gotas","faro","tres"];
const pSigno=programa(PLANA,RUIDO+`
varying vec2 u;uniform vec2 M;uniform float asp,esc,T,Te,al,linea,sube;uniform int tipo;uniform vec3 glo,luz,ac;
#define TAU 6.2831853
float anillo(float r,float R,float g){return exp(-pow((r-R)/g,2.));}
float seg(vec2 p,vec2 a,vec2 b,float g){vec2 q=p-a,k=b-a;float h=clamp(dot(q,k)/dot(k,k),0.,1.);return exp(-pow(length(q-k*h)/g,2.));}
float bola(vec2 p,float R){float d=length(p);return smoothstep(R,R*.82,d)+.45*exp(-pow(d/(R*1.7),2.));}
void main(){vec2 p=(u-M)*vec2(asp,1.)/esc;float r=length(p),an=atan(p.y,p.x);vec3 c=vec3(0.);float s=0.;
  if(tipo==1){for(int i=0;i<5;i++){float f=fract(T*.045+float(i)/5.);s+=anillo(r,f*1.25,.010+.012*f)*sin(f*3.1416)*.8;}c=luz*s+glo*.22*exp(-r*r*5.);}
  else if(tipo==2){float b=fract(T*.85);float k=exp(-b*7.)+.6*exp(-abs(b-.28)*14.);c=vec3(1.,.32,.30)*(.20+.34*k)*exp(-r*r*(5.-k*1.5));for(int i=0;i<3;i++){float f=fract(T*.425+float(i)/3.);c+=vec3(1.,.5,.42)*anillo(r,f*1.2,.012)*(1.-f)*.55;}}
  else if(tipo==3){float g=.016;vec2 q=p*1.15;float w=0.;vec2 a=vec2(-.45,0.);for(int i=0;i<6;i++){float t=float(i)/6.*TAU+.5236,t2=float(i+1)/6.*TAU+.5236;w+=seg(q,a+.30*vec2(cos(t),sin(t)),a+.30*vec2(cos(t2),sin(t2)),g);}
      vec2 b0=a+.30*vec2(cos(-.5236),sin(-.5236)),b1=a+.30*vec2(cos(.5236),sin(.5236));vec2 k1=vec2(.12,.24),k2=vec2(.28,.0),k3=vec2(.12,-.24);w+=seg(q,b1,k1,g)+seg(q,k1,k2,g)+seg(q,k2,k3,g)+seg(q,k3,b0,g);
      vec2 k4=vec2(.36,.44),k5=vec2(.62,.34),k6=vec2(.84,.52);w+=seg(q,k1,k4,g)+seg(q,k4,k5,g)+seg(q,k5,k6,g);
      float du=smoothstep(.30,.62,ns(p*3.2+vec2(T*.22,-T*.13))+.08);c=mix(ac,luz,.4)*min(w,1.3)*du;}
  else if(tipo==4){for(int i=0;i<7;i++){float f=float(i);float t=T*.07*(mod(f,2.)*2.-1.)+f*.45;vec2 q=mat2(cos(t),-sin(t),sin(t),cos(t))*p;float e=length(q*vec2(1.,1.+.25*f*.5));s+=anillo(e,.18+f*.13,.008)*(.85-f*.08);}c=luz*s*.8+glo*.5*exp(-r*r*60.);}
  else if(tipo==5||tipo==19){float n=tipo==5?4.:3.;for(int i=0;i<4;i++){float f=float(i);if(f>=n)break;vec2 o=vec2((f-(n-1.)*.5)*.52,.05*sin(T*.6+f*1.4)+(tipo==19?sube:0.));vec2 q=(p-o)*(tipo==19?1.35:1.);vec3 k=tipo==19?luz:f<.5?vec3(.40,.90,.42):f<1.5?vec3(1.,.80,.28):f<2.5?vec3(1.,.36,.30):vec3(.10,.09,.13);
        float en=tipo==19?smoothstep(f*.8+.6,f*.8+1.8,Te):1.;float b=smoothstep(.17,.155,length(q*vec2(1.,1.12)));c+=k*b*(.42+.42*smoothstep(.2,-.2,length(q-vec2(-.06,.07))))*en*(tipo==19?.35:1.);c+=k*.35*exp(-dot(q,q)*22.)*en;if(f>2.5)c+=vec3(.62,.58,.72)*anillo(length(q*vec2(1.,1.12)),.165,.010);if(tipo==19)c+=luz*anillo(length(q),.165,.010)*en;}}
  else if(tipo==6){p.y-=sube;float x=p.x*.8+.5;float y=.05*sin(x*38.)*(.55+.45*sin(x*13.+1.))+.032*sin(x*71.+2.)+.02*sin(x*6.);float en=smoothstep(linea,linea-.015,x)*step(0.,x);float d=abs(p.y-y)/(1.+.9*abs(cos(x*38.)));c=luz*exp(-pow(d/.011,2.))*en;vec2 pt=vec2((linea-.5)/.8,.05*sin(linea*38.)*(.55+.45*sin(linea*13.+1.))+.032*sin(linea*71.+2.)+.02*sin(linea*6.));c+=ac*(.9*exp(-dot(p-pt,p-pt)*900.)+.3*exp(-dot(p-pt,p-pt)*60.));}
  else if(tipo==7){float n=fb(vec2(cos(an),sin(an))*2.2+T*.12);float R=.78+.06*(n-.5);c=mix(glo,luz,n)*(anillo(r,R,.02)+.55*anillo(r,R+.05,.07)*n);c+=glo*.12*smoothstep(R,0.,r)*fb(p*3.+T*.1);}
  else if(tipo==8){float ca=mix(1.,.10,smoothstep(1.,11.,Te));for(int i=0;i<9;i++){float f=float(i);float y=(f-4.)*.035*(1.+2.*ca)+ca*(.34*(fb(vec2(p.x*2.4+f*3.1,T*.35+f))-.5)+.20*sin(p.x*(5.+f)+T*(.6+f*.13)));s+=exp(-pow((p.y-y)/.0085,2.))*(.35+.05*f);}c=mix(luz,glo,.3)*s*smoothstep(1.05,.4,abs(p.x));}
  else if(tipo==9){float g=sin(an*3.+log(r+.02)*7.-T*.35);c=mix(glo,luz,.4)*smoothstep(.55,1.,g)*.42*smoothstep(1.5,.2,r)*smoothstep(.02,.25,r);}
  else if(tipo==10||tipo==11){float n=tipo==10?8.:6.;for(int i=0;i<8;i++){float f=float(i);if(f>=n)break;float t=1.5708-f/n*TAU;vec2 q=p-.74*vec2(cos(t),sin(t));float k=pow(.5+.5*cos((T*.10-f/n)*TAU),6.);
        float l=length(q);if(tipo==10){float lu=smoothstep(.105,.095,l)*smoothstep(.09,.10,length(q-vec2(.055*cos(f*.8),.055*sin(f*.8))));c+=mix(ac,luz,k)*(lu*(.55+.7*k)+.3*k*exp(-l*l*40.));}
        else{float en=smoothstep(f*.7,f*.7+1.2,Te);c+=mix(ac,luz,k)*en*(smoothstep(.085,.075,l)*(.5+.5*k)+.35*exp(-l*l*45.));}}c+=ac*.20*anillo(r,.74,.006);}
  else if(tipo==12){vec2 g=(p+.8)/1.6*10.;vec2 id=floor(g);if(id.x>=0.&&id.y>=0.&&id.x<10.&&id.y<10.){float k=id.x+id.y*10.;float m=mod(k*37.+11.,100.);float en=smoothstep(m*.02,m*.02+.6,Te);float l=length(fract(g)-.5);bool av=m<8.;vec3 k3=av?vec3(1.,.36,.30):luz*.55;c=k3*en*(smoothstep(.22,.17,l)*(av?1.:.6)+(av?.5:.0)*exp(-l*l*9.));}}
  else if(tipo==13){for(int i=0;i<12;i++){float f=float(i);vec2 o=vec2(h1(vec2(f,3.))-.5,h1(vec2(f,9.))-.5)*1.5;o+=.03*vec2(sin(T*.4+f),cos(T*.35+f*2.));float l=length(p-o);float si=step(8.5,f);c+=mix(luz*.5,ac*1.1,si)*(smoothstep(.040,.032,l)+(.25+.3*si)*exp(-l*l*160.));}c+=ac*.30*anillo(r,.88+.02*sin(an*9.+T*.3),.006);}
  else if(tipo==14){for(int i=0;i<3;i++){float f=float(i);float y=.42-f*.42;float L=f<.5?1.:f<1.5?.46:.12;for(int j=0;j<4;j++){float yy=y-float(j)*.062;float w=(j==3?.55:1.)*.78;float x=(p.x+.78)/1.56;float m=smoothstep(.013,.009,abs(p.y-yy))*step(-.78,p.x)*step(p.x,-.78+1.56*(w+.12));float le=step(x*1.05+float(j)*.02,L*smoothstep(f*.8,f*.8+2.4,Te));c+=m*mix(luz*.16,mix(ac,luz,.5)*.95,le);}}}
  else if(tipo==15){vec2 q=vec2(p.x,(p.y+.62)*3.6);float l=length(q);c=luz*.40*exp(-l*l*2.4);for(int i=0;i<3;i++)c+=luz*.5*anillo(l,.45+.38*float(i),.028)*(.8-.22*float(i));}
  else if(tipo==16){for(int i=0;i<5;i++){float f=float(i);float t=1.5708-f/5.*TAU;float t2=1.5708-(f+1.)/5.*TAU;vec3 k=f<.5?vec3(.35,.92,.45):f<1.5?vec3(1.,.38,.30):f<2.5?vec3(1.,.80,.30):f<3.5?vec3(.94,.96,1.):vec3(.32,.58,1.);vec2 a=.70*vec2(cos(t),sin(t)),b=.70*vec2(cos(t2),sin(t2));c+=k*(bola(p-a,.085)*.9);vec2 q=p-mix(a,b,fract(T*.12+f*.2));c+=k*exp(-dot(q,q)*500.)*.9+k*.16*seg(p,a,b,.008);}}
  else if(tipo==17){for(int i=0;i<4;i++){float f=float(i);float t=T*.22+f*.61;float id=floor(t),k=fract(t);vec2 o=vec2(h1(vec2(id,f))-.5,(h1(vec2(id,f+5.))-.5)*.5-.35)*1.3;float l=length((p-o)*vec2(1.,2.6));c+=luz*(anillo(l,k*.6,.012)+.6*anillo(l,k*.38,.010))*(1.-k)*.8;}}
  else if(tipo==18){float b=.5+.5*sin(T*.5);vec2 q=p-vec2(0.,.05);float l=length(q);c=vec3(1.,.62,.35)*(.75*exp(-l*l*70.)+.30*exp(-l*l*6.)*(.7+.3*b));float y=q.y+.0;c+=vec3(1.,.66,.40)*.12*smoothstep(.55,.0,abs(q.x)/(abs(y)+.12))*smoothstep(1.,0.,-y)*step(y,0.);}
  float fo=(tipo==3||tipo==12||tipo==13||tipo==14)?.62*exp(-pow(r/1.15,4.)):0.;gl_FragColor=vec4(c*al,fo*al);}`);

/* ── Geometría del árbol ── */
const buf=(d)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b};
const ata=(P,b,l,n)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);let o=0;for(const[k,m]of l){const a=P.a[k];if(a!==undefined&&a>=0){gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,m,gl.FLOAT,false,n*4,o*4)}o+=m}};
const movil=Math.min(innerWidth,innerHeight)<600,geo={},cima=[0,24,0];
(function planta(){
  const R=azar(2024),N=[],pun=[],raicesP=[];
  const nor=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)};
  const nodo=(p,r,pa,di)=>{N.push({p,r,pa,di});return N.length-1};
  function crece(ini,dir,largo,r,n,abajo,lista){
    let d=nor(dir),i=ini;const paso=n>3?.62:.5,k=Math.max(3,Math.round(largo/paso));const cur=[R()-.5,R()-.5,R()-.5];
    for(let j=1;j<=k;j++){const t=j/k;d=nor(d.map((v,q)=>v+cur[q]*.10+(R()-.5)*(abajo?.34:.24)));if(abajo){d[1]=mez(d[1],n>3?-.25:-.55,.10)}else d[1]+=n>3?.015:.045;d=nor(d);
      const a=N[i];const p=a.p.map((v,q)=>v+d[q]*largo/k);if(!abajo&&n<5&&p[1]<5)p[1]+=.2;if(abajo&&a.di>2.2)p[1]=Math.min(p[1],-.25);i=nodo(p,r*(1-t*.42),i,a.di+largo/k);
      if(n>1&&j>k*.35&&j<k&&R()<(abajo?.30:.26)){const q=nor([d[0]+(R()-.5)*2.2,d[1]+(R()-.4)*(abajo?-1:1.2),d[2]+(R()-.5)*2.2]);crece(i,q,largo*(.42+R()*.25),N[i].r*.5,n-2,abajo,lista)}}
    if(n<=0){lista.push(i);return}
    const m=R()<.4?3:2,g=R()*6.28;for(let j=0;j<m;j++){const a=g+j/m*6.28,ab=.55+R()*.35;const u=nor([d[1]+.01,-d[0],.3]),w=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];
      crece(i,d.map((v,q)=>v+(u[q]*Math.cos(a)+w[q]*Math.sin(a))*ab),largo*(.66+R()*.18),N[i].r*(m===3?.62:.72),n-1,abajo,lista)}
  }
  // tronco, ligeramente sinuoso y ancho en la base
  let i=nodo([0,-.15,0],1.75,-1,0);const base=i;const alto=11.5,k=22;
  for(let j=1;j<=k;j++){const t=j/k,y=t*alto;const r=1.02-.42*t+.75*Math.pow(1-t,6);i=nodo([.55*Math.sin(t*3.1),y,.35*Math.sin(t*2.2+1)],r,i,y);
    if(j===12||j===15||j===18||j===20){const a=j*2.4;crece(i,[Math.cos(a),.42,Math.sin(a)],4.4-(j-12)*.12,r*.46,3,false,pun)}}
  for(let j=0;j<4;j++){const a=j/4*6.28+.5;crece(i,[Math.cos(a)*.75,.95,Math.sin(a)*.75],4.3,.40,4,false,pun)}
  const m=9;for(let j=0;j<m;j++){const a=j/m*6.28+R()*.3;const n0=nodo([Math.cos(a)*.75,.55,Math.sin(a)*.75],.62,-1,0);const n1=nodo([Math.cos(a)*1.7,.02,Math.sin(a)*1.7],.50,n0,.9);crece(n1,[Math.cos(a),-.32-R()*.5,Math.sin(a)],3.1+R()*1.2,.42,3,true,raicesP)}
  let mU=0,mD=0;pun.forEach(q=>mU=Math.max(mU,N[q].di));raicesP.forEach(q=>mD=Math.max(mD,N[q].di));
  const esR=new Set();raicesP.forEach(q=>{let x=q;while(x>=0){esR.add(x);x=N[x].pa}});N.forEach((o,q)=>{let x=q;if(!esR.has(q)){while(x>=0&&!esR.has(x))x=N[x].pa;if(x>=0)esR.add(q)}});
  N.forEach((o,q)=>o.s=esR.has(q)?-lim(o.di/mD):lim(o.di/mU));
  pun.forEach(q=>{if(N[q].p[1]>(cima.y||0)){cima.y=N[q].p[1];cima[0]=N[q].p[0];cima[1]=N[q].p[1];cima[2]=N[q].p[2]}});
  // madera
  const marco=d=>{const u=nor(Math.abs(d[1])<.9?[d[2],0,-d[0]]:[1,0,0]);return[u,[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]]]};
  const Dn=N.map(o=>o.pa>=0?nor(o.p.map((v,q)=>v-N[o.pa].p[q])):[0,1,0]),M=[];
  N.forEach((o,q)=>{if(o.pa<0)return;const a=N[o.pa],L=o.r>.35?12:o.r>.09?7:4;const[u,w]=marco(Dn[q]),[u0,w0]=a.pa<0||a.r>o.r*1.6?[u,w]:marco(Dn[o.pa]);
    const ra=Math.min(a.r,o.r*1.7);const pt=(b,c,uu,ww,t)=>{const n=uu.map((v,z)=>v*Math.cos(t)+ww[z]*Math.sin(t));const bu=c>.35?1+.10*Math.sin(t*5+1)+.05*Math.sin(t*9):1;return[...b.p.map((v,z)=>v+n[z]*c*bu),...n,b.s]};
    for(let j=0;j<L;j++){const t=j/L*6.2832,t2=(j+1)/L*6.2832;const A=pt(a,ra,u0,w0,t),B=pt(a,ra,u0,w0,t2),C=pt(o,o.r,u,w,t),E=pt(o,o.r,u,w,t2);M.push(...A,...C,...B,...B,...C,...E)}});
  geo.mad=buf(new Float32Array(M));geo.nMad=M.length/7;
  // hilos de savia: de la punta de una raíz a la punta de una rama
  const V=[],cam=q=>{const l=[];while(q>=0){l.push(q);q=N[q].pa}return l},cuantos=movil?300:460;
  for(let h=0;h<cuantos;h++){
    const up=cam(pun[Math.floor(R()*pun.length)]).reverse(),dn=cam(raicesP[Math.floor(R()*raicesP.length)]);const an=R()*6.28,rn=R(),gr=Math.floor(R()*5),tw=(R()-.5)*3,pts=[];
    const pone=(q,j)=>{const o=N[q],[u,w]=marco(Dn[q]),t=an+j*tw*.05,rr=o.r*(1.03+.10*(o.r>.35?1:0))+.012;pts.push([o.p.map((v,z)=>v+(u[z]*Math.cos(t)+w[z]*Math.sin(t))*rr),o.s])};
    dn.forEach((q,j)=>pone(q,j));const sal=pts.length?Math.atan2(pts[pts.length-1][0][2],pts[pts.length-1][0][0]):0;
    up.forEach((q,j)=>{if(q===base)return;const o=N[q];if(j<24&&o.r>.55){const t=sal+(j*tw*.035);const rr=o.r*1.07;pts.push([[o.p[0]+Math.cos(t)*rr,o.p[1],o.p[2]+Math.sin(t)*rr],o.s])}else pone(q,j)});
    // suavizado
    for(let z=0;z<2;z++)for(let j=1;j<pts.length-1;j++)if(pts[j][0][1]<1.4||N.length)pts[j][0]=pts[j][0].map((v,q)=>(pts[j-1][0][q]+v*3+pts[j+1][0][q])/5);
    pts.forEach((p,j)=>{const a=pts[Math.max(0,j-1)][0],b=pts[Math.min(pts.length-1,j+1)][0],tg=nor(b.map((v,q)=>v-a[q]));const f=x=>V.push(...p[0],...tg,x,p[1],rn,gr);if(j===0)f(-1);f(-1);f(1);if(j===pts.length-1)f(1)});
  }
  geo.hil=buf(new Float32Array(V));geo.nHil=V.length/10;
  // hojas, flores y frutos en las puntas
  const B=[];pun.forEach(q=>{let x=q;for(let j=0;j<(movil?5:8)&&x>=0;j++){B.push(...N[x].p,R(),R(),R());if(R()<.5)x=N[x].pa}});geo.bro=buf(new Float32Array(B));geo.nBro=B.length/6;
  const A=[];for(let j=0;j<900;j++)A.push(R(),R(),R(),R());geo.air=buf(new Float32Array(A));geo.nAir=900;
  geo.pla=buf(new Float32Array([-1,-1,3,-1,-1,3]));geo.cua=buf(new Float32Array([-1,-1,1,-1,-1,1,1,1]));
  const G=[];for(let j=0;j<48;j++){const a=j/48*6.2832,b=(j+1)/48*6.2832;G.push(0,0,Math.sin(a)*90,Math.cos(a)*90,Math.sin(b)*90,Math.cos(b)*90)}geo.sue=buf(new Float32Array(G));geo.nSue=G.length/2;
  const cil=(r,h,y,rep)=>{const c=[];for(let j=0;j<64;j++){const a=j/64*6.2832,b=(j+1)/64*6.2832,p=(t,v)=>[Math.sin(t)*r,y+(1-v)*h,Math.cos(t)*r,t/6.2832*rep,v];c.push(...p(a,1),...p(b,1),...p(a,0),...p(a,0),...p(b,1),...p(b,0))}return[buf(new Float32Array(c)),c.length/5]};
  geo.mon=cil(84,20,-1,1);geo.bos=cil(50,8.5,-.6,2);
})();

/* ── Texturas dibujadas a mano ── */
function textura(c,rep){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
  const p=c.width&&!(c.width&c.width-1)&&!(c.height&c.height-1);if(p)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,p?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
const nuevo=(w,h)=>{const c=doc.createElement("canvas");c.width=w;c.height=h;return[c,c.getContext("2d")]};
const tSpr=(()=>{const[c,x]=nuevo(1024,128);const en=(i,f)=>{x.save();x.beginPath();x.rect(i*128,0,128,128);x.clip();x.translate(i*128+64,64);f();x.restore()};
  const halo=(r,a)=>{const g=x.createRadialGradient(0,0,0,0,0,r);a.forEach(([p,o])=>g.addColorStop(p,`rgba(255,255,255,${o})`));x.fillStyle=g;x.fillRect(-64,-64,128,128)};
  en(0,()=>halo(60,[[0,1],[.12,.85],[.3,.28],[1,0]]));
  en(1,()=>{x.fillStyle="#fff";x.beginPath();x.moveTo(-52,8);x.bezierCurveTo(-30,-34,22,-34,54,-4);x.bezierCurveTo(24,26,-24,34,-52,8);x.fill();x.strokeStyle="rgba(0,0,0,.28)";x.lineWidth=3;x.beginPath();x.moveTo(-50,8);x.quadraticCurveTo(0,-4,50,-4);for(let i=-26;i<34;i+=15){x.moveTo(i,2);x.lineTo(i+13,-14);x.moveTo(i,2);x.lineTo(i+13,15)}x.stroke()});
  en(2,()=>{const g=x.createLinearGradient(-40,0,46,0);g.addColorStop(0,"#d9a9bd");g.addColorStop(1,"#fff");x.fillStyle=g;x.beginPath();x.moveTo(-42,0);x.bezierCurveTo(-20,-40,34,-38,46,-10);x.quadraticCurveTo(38,0,46,12);x.bezierCurveTo(30,38,-20,36,-42,0);x.fill()});
  en(3,()=>{for(let i=0;i<5;i++){x.save();x.rotate(i/5*6.283-1.57);const g=x.createLinearGradient(6,0,58,0);g.addColorStop(0,"#c9688f");g.addColorStop(.45,"#f6cfdf");g.addColorStop(1,"#fff");x.fillStyle=g;x.beginPath();x.moveTo(4,0);x.bezierCurveTo(14,-28,50,-28,56,-5);x.quadraticCurveTo(50,0,56,6);x.bezierCurveTo(48,28,14,28,4,0);x.fill();x.strokeStyle="rgba(150,40,90,.25)";x.lineWidth=1.5;x.stroke();x.restore()}x.fillStyle="#ffe08a";for(let i=0;i<9;i++){x.beginPath();x.arc(Math.cos(i*2.4)*(4+i),Math.sin(i*2.4)*(4+i),2.8,0,7);x.fill()}});
  en(4,()=>{const g=x.createRadialGradient(-12,-6,4,0,8,46);g.addColorStop(0,"#fff");g.addColorStop(.35,"#ffd98a");g.addColorStop(1,"#c9551f");x.fillStyle="rgba(255,190,90,.14)";x.beginPath();x.arc(0,8,56,0,7);x.fill();x.fillStyle=g;x.beginPath();x.arc(0,8,38,0,7);x.fill();x.strokeStyle="#5a3a1c";x.lineWidth=5;x.beginPath();x.moveTo(0,-28);x.quadraticCurveTo(2,-46,10,-54);x.stroke();x.fillStyle="#7fae4a";x.beginPath();x.moveTo(3,-38);x.quadraticCurveTo(26,-56,44,-38);x.quadraticCurveTo(24,-26,3,-38);x.fill()});
  en(5,()=>{x.strokeStyle="#fff";x.lineWidth=5;x.lineCap="round";halo(58,[[0,1],[.35,.5],[1,0]]);for(let i=0;i<6;i++){x.save();x.rotate(i*1.0472);x.beginPath();x.moveTo(0,0);x.lineTo(44,0);x.moveTo(26,0);x.lineTo(36,-10);x.moveTo(26,0);x.lineTo(36,10);x.stroke();x.restore()}});
  en(6,()=>{const g=x.createLinearGradient(0,-60,0,60);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(1,"rgba(255,255,255,.9)");x.fillStyle=g;x.beginPath();x.moveTo(-1,-60);x.lineTo(1,-60);x.lineTo(3,56);x.lineTo(-3,56);x.fill()});
  en(7,()=>{x.fillStyle="#fff";x.beginPath();for(let i=0;i<8;i++){const a=i/8*6.283,r=i%2?9:58;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();halo(34,[[0,.9],[1,0]])});
  return textura(c)})();
const tMon=(()=>{const[c,x]=nuevo(2048,256),R=azar(9);[[.55,.34,.5],[.72,.26,1]].forEach(([b,a,o],k)=>{x.fillStyle=`rgba(255,255,255,${o})`;x.beginPath();x.moveTo(0,256);for(let i=0;i<=2048;i+=8){const t=i/2048*6.2832;x.lineTo(i,256*(b-a*(.5*Math.sin(t*3+k*2)+.32*Math.sin(t*7+k)+.18*Math.sin(t*17+k*3)+.06*Math.sin(t*41))*.8))}x.lineTo(2048,256);x.fill()});return textura(c,true)})();
const tBos=(()=>{const[c,x]=nuevo(2048,256),R=azar(31);x.fillStyle="#fff";x.fillRect(0,222,2048,40);for(let k=0;k<2;k++)for(let i=-20;i<2070;){const h=70+R()*120-k*20,w=h*(.24+R()*.12);x.globalAlpha=k?1:.72;for(const dx of[0,2048,-2048]){const X=i+dx;x.beginPath();x.moveTo(X,232-h);let n=7;for(let j=1;j<=n;j++){const y=232-h+h*j/n,ww=w*j/n;x.lineTo(X+ww*.55,y-4);x.lineTo(X+ww*.34,y-7)}x.lineTo(X+3,250);x.lineTo(X-3,250);for(let j=n;j>=1;j--){const y=232-h+h*j/n,ww=w*j/n;x.lineTo(X-ww*.34,y-7);x.lineTo(X-ww*.55,y-4)}x.closePath();x.fill()}i+=w*(.5+R()*.75)}return textura(c,true)})();

/* ── Personajes y objetos (celdas de 320 px, se redibujan a ritmo de animación artesanal) ── */
const K=320,[cFig,f]=nuevo(K*4,K*3);let tFig=null;
const CEL={lin:[0,0,1.95],teo:[1,0,1.75],hombre:[2,0,2.05],tu:[3,0,1.95],sentado:[0,1,1.75],semilla:[1,1,1.7],casa:[2,1,5.2],piedras:[3,1,1.7],teop:[0,2,1.95],negra:[1,2,1.5],apagado:[2,2,2.05],brote:[3,2,.9]};
function dibuja(que,t,P){
  const luz=PALETAS[P].luz,osc="#0d0c14";
  const cap=(c,g,fn)=>{f.strokeStyle=c;f.lineWidth=g;f.lineCap=f.lineJoin="round";f.beginPath();fn();f.stroke()};
  const fig=(c,fn)=>{f.fillStyle=c;f.beginPath();fn();f.fill()};
  const deg=(a,b,x0=60,x1=260)=>{const g=f.createLinearGradient(x0,0,x1,0);g.addColorStop(0,a);g.addColorStop(1,b);return g};
  const borde=(fn,a=.55,g=2.6)=>{f.save();f.globalAlpha=a;cap(luz,g,fn);f.restore()};
  const sombra=(w=80)=>{const g=f.createRadialGradient(160,306,2,160,306,w);g.addColorStop(0,"rgba(0,0,0,.55)");g.addColorStop(1,"rgba(0,0,0,0)");f.save();f.translate(0,306*.86);f.scale(1,.14);f.fillStyle=g;f.fillRect(0,100,320,420);f.restore()};
  f.save();f.beginPath();f.rect(CEL[que][0]*K,CEL[que][1]*K,K,K);f.clip();f.translate(CEL[que][0]*K,CEL[que][1]*K);f.clearRect(0,0,K,K);
  const re=Math.sin(t*1.3)*1.5;
  if(que==="lin"){ // mujer mayor, moño, delantal y escoba
    sombra(90);const b=Math.sin(t*1.5),mx=118+b*16;
    cap("#6b4c31",5,()=>{f.moveTo(150-b*6,112);f.lineTo(mx-28,280)});
    fig("#a8824c",()=>{f.moveTo(mx-34,268);f.lineTo(mx-20,268);f.lineTo(mx-4+b*4,306);f.lineTo(mx-58+b*4,306)});for(let i=0;i<6;i++)cap("rgba(60,38,16,.5)",1.6,()=>{f.moveTo(mx-31+i*2,272);f.lineTo(mx-52+i*9+b*4,304)});
    const cu=()=>{f.moveTo(166,104+re);f.bezierCurveTo(204,100+re,226,132,228,176);f.bezierCurveTo(232,226,244,270,248,304);f.lineTo(146,304);f.bezierCurveTo(152,256,146,214,148,176);f.bezierCurveTo(146,140,148,114,166,104+re)};
    fig(deg("#20243e","#39406a",140,250),cu);fig("#8d7f78",()=>{f.moveTo(150,184);f.quadraticCurveTo(176,194,204,186);f.lineTo(212,296);f.lineTo(150,296);f.closePath()});fig("rgba(20,16,30,.28)",()=>{f.moveTo(186,188);f.lineTo(212,186);f.lineTo(214,296);f.lineTo(196,296)});
    cap("#2c3256",19,()=>{f.moveTo(180,128+re);f.quadraticCurveTo(178,164,150-b*5,160)});cap("#c69a7c",11,()=>{f.moveTo(150-b*5,160);f.lineTo(141-b*6,156)});
    cap("#343b66",18,()=>{f.moveTo(172,130+re);f.quadraticCurveTo(152,150,146-b*5,136)});cap("#c69a7c",10,()=>{f.moveTo(146-b*5,136);f.lineTo(143-b*5,132)});
    fig("#cda184",()=>f.ellipse(160,78+re,21,25,-.15,0,7));fig("#b9b4bf",()=>{f.moveTo(143,66+re);f.bezierCurveTo(144,42+re,186,40+re,188,72+re);f.bezierCurveTo(190,88+re,182,98+re,176,98+re);f.bezierCurveTo(180,80+re,166,62+re,143,66+re)});fig("#cfcad4",()=>f.ellipse(190,60+re,13,12,0,0,7));
    fig("#8c3f3a",()=>{f.moveTo(150,102+re);f.quadraticCurveTo(170,112+re,190,100+re);f.lineTo(196,114+re);f.quadraticCurveTo(172,126+re,150,114+re)});
    cap("#5a3b30",1.8,()=>{f.moveTo(144,80+re);f.quadraticCurveTo(148,82+re,152,80+re);f.moveTo(146,91+re);f.quadraticCurveTo(150,93+re,154,91+re)});
    borde(()=>{f.moveTo(196,66+re);f.quadraticCurveTo(204,60+re,197,50+re);f.moveTo(204,112);f.bezierCurveTo(222,132,228,160,230,184);f.bezierCurveTo(234,228,244,270,249,302)});
  }else if(que==="teo"||que==="teop"){
    sombra(90);const s=que==="teo",e=Math.sin(t*7)*(Math.sin(t*.7)>-.2?2.6:0),y=s?52:0;
    if(s){fig("#3a2a20",()=>{f.moveTo(136,232);f.lineTo(226,232);f.lineTo(234,305);f.lineTo(126,305)});fig("#6b5138",()=>f.ellipse(181,232,45,10,0,0,7));cap("#4b3627",1.6,()=>f.ellipse(181,232,27,5.5,0,0,7))}
    if(s){cap("#1b2030",25,()=>{f.moveTo(178,222);f.lineTo(118,226);f.lineTo(112,288)});cap("#262d42",25,()=>{f.moveTo(184,226);f.lineTo(134,234);f.lineTo(132,292)});cap("#c8c4bd",13,()=>{f.moveTo(112,297);f.lineTo(96,300);f.moveTo(132,299);f.lineTo(114,303)})}
    else{cap("#1b2030",24,()=>{f.moveTo(152,196);f.lineTo(148,288)});cap("#262d42",25,()=>{f.moveTo(176,196);f.lineTo(180,288)});cap("#c8c4bd",13,()=>{f.moveTo(148,298);f.lineTo(134,301);f.moveTo(180,298);f.lineTo(166,301)})}
    fig(deg("#5e3b2a","#96603a",130,215),()=>{f.moveTo(148,98+y+re);f.bezierCurveTo(186,88+y+re,210,104+y,212,140+y);f.lineTo(208,(s?234:206));f.lineTo(144,(s?234:206));f.bezierCurveTo(140,170+y,136,120+y,148,98+y+re)});
    fig("#734a30",()=>f.ellipse(178,98+y+re,30,15,.1,0,7));
    fig("#d3a585",()=>f.ellipse(162,70+y+re,21,24,-.12,0,7));fig("#241a1c",()=>{f.moveTo(140,62+y+re);f.bezierCurveTo(138,36+y+re,186,30+y+re,190,64+y+re);f.bezierCurveTo(194,82+y+re,186,92+y+re,180,92+y+re);f.bezierCurveTo(182,74+y+re,174,62+y+re,164,62+y+re);f.lineTo(156,54+y+re);f.lineTo(150,64+y+re)});
    cap("#3b2620",1.8,()=>{f.moveTo(144,74+y+re);f.lineTo(151,74+y+re);f.moveTo(147,85+y+re);f.lineTo(154,84+y+re)});
    f.save();f.translate(s?118:120,s?194:142);f.rotate(-.28);fig("#2f63a8",()=>f.roundRect?f.roundRect(-24,-20,46,36,4):f.rect(-24,-20,46,36));fig("#efe8d6",()=>f.rect(-20,-22,40,32));for(let i=0;i<4;i++)cap("rgba(40,50,80,.5)",1.4,()=>{f.moveTo(-15,-15+i*7);f.lineTo(i===3?0:13,-15+i*7)});f.restore();
    cap("#83532f",17,()=>{f.moveTo(196,120+y);f.quadraticCurveTo(196,166+y*.9,146+e,(s?194:140))});cap("#d3a585",10,()=>{f.moveTo(146+e,(s?194:140));f.lineTo(137+e,(s?191:137))});cap("#f0cf6a",3.4,()=>{f.moveTo(146+e,(s?176:122));f.lineTo(128+e,(s?196:144))});
    borde(()=>{f.moveTo(192,58+y+re);f.quadraticCurveTo(196,76+y+re,188,88+y+re);f.moveTo(206,112+y);f.quadraticCurveTo(216,130+y,213,(s?230:204))});
  }else if(que==="hombre"||que==="apagado"){ // el Atajo y su chaqueta
    sombra(90);const on=que==="hombre",g=on?Math.sin(t*2.2)*7:0;
    cap("#16131f",27,()=>{f.moveTo(148,196);f.lineTo(142,288)});cap("#1f1b2b",27,()=>{f.moveTo(178,196);f.lineTo(184,288)});cap(on?"#f3efe6":"#8f8a88",13,()=>{f.moveTo(142,299);f.lineTo(122,302);f.moveTo(184,299);f.lineTo(166,302)});
    const ch=()=>{f.moveTo(132,102+re);f.bezierCurveTo(150,90+re,184,90+re,200,102+re);f.bezierCurveTo(212,130,208,176,212,214);f.lineTo(122,214);f.bezierCurveTo(122,176,118,132,132,102+re)};
    const gr=f.createLinearGradient(110,90,215,214);(on?["#ffe96a","#ff5fc4","#7a4bff","#4be0ff"]:["#6a6470","#575062","#4a4456","#524c60"]).forEach((c,i)=>gr.addColorStop(i/3,c));fig(gr,ch);
    f.save();f.beginPath();ch();f.clip();const R=azar(5);for(let i=0;i<120;i++){const X=112+R()*108,Y=92+R()*124,q=on?Math.pow(.5+.5*Math.sin(t*3+R()*40),5):.06;f.fillStyle=`rgba(255,255,255,${q})`;f.fillRect(X,Y,3,3)}f.restore();
    fig("#efe9f2",()=>{f.moveTo(150,96+re);f.lineTo(180,96+re);f.lineTo(166,136)});cap(on?"#ffe04a":"#7d7780",3,()=>{f.moveTo(151,100+re);f.quadraticCurveTo(166,150,181,100+re)});
    cap(gr,20,()=>{f.moveTo(138,116);f.quadraticCurveTo(100,146,on?92:120,on?120-g:180)});cap("#c99a78",12,()=>{f.moveTo(on?92:120,on?120-g:182);f.lineTo(on?86:122,on?106-g:192)});if(on)for(let i=0;i<4;i++)cap("#c99a78",4.4,()=>{f.moveTo(86,106-g);f.lineTo(74+i*7,90-g-(i%3)*3)});
    cap(gr,20,()=>{f.moveTo(196,116);f.quadraticCurveTo(230,150,on?214:206,184)});cap("#c99a78",12,()=>{f.moveTo(on?214:206,184);f.lineTo(on?206:202,192)});
    fig("#c99a78",()=>f.ellipse(166,66+re,23,27,0,0,7));fig("#1a1420",()=>{f.moveTo(142,62+re);f.bezierCurveTo(136,24+re,196,22+re,192,64+re);f.bezierCurveTo(182,46+re,158,46+re,142,62+re)});
    fig("#17121c",()=>{f.ellipse(156,66+re,9,6,0,0,7);f.moveTo(185,66+re);f.ellipse(176,66+re,9,6,0,0,7)});
    if(on)fig("#fff",()=>{f.moveTo(151,78+re);f.quadraticCurveTo(166,84+re,181,78+re);f.quadraticCurveTo(166,95+re,151,78+re)});else cap("#6b4636",2.4,()=>{f.moveTo(156,84+re);f.quadraticCurveTo(166,79+re,176,84+re)});
  }else if(que==="tu"){ // tú, de espaldas, con mochila
    sombra(80);cap("#141826",25,()=>{f.moveTo(148,196);f.lineTo(146,290)});cap("#1a2032",25,()=>{f.moveTo(174,196);f.lineTo(177,290)});cap("#0b0c12",13,()=>{f.moveTo(142,300);f.lineTo(150,300);f.moveTo(173,300);f.lineTo(181,300)});
    fig(deg("#1d2a3a","#34516a",120,205),()=>{f.moveTo(130,106+re);f.bezierCurveTo(146,94+re,178,94+re,194,106+re);f.bezierCurveTo(202,140,198,180,200,210);f.lineTo(124,210);f.bezierCurveTo(126,180,122,140,130,106+re)});
    cap("#223345",19,()=>{f.moveTo(134,118);f.quadraticCurveTo(116,158,124,200)});cap("#34516a",19,()=>{f.moveTo(192,118);f.quadraticCurveTo(208,158,201,200)});
    fig("#7b3f35",()=>f.roundRect?f.roundRect(136,112+re,52,72,14):f.rect(136,112+re,52,72));fig("#96544a",()=>f.roundRect?f.roundRect(142,146+re,40,30,8):f.rect(142,146+re,40,30));
    fig("#1c1518",()=>{f.moveTo(140,66+re);f.bezierCurveTo(138,34+re,186,34+re,186,66+re);f.bezierCurveTo(188,90+re,178,100+re,163,100+re);f.bezierCurveTo(148,100+re,138,90+re,140,66+re)});
    borde(()=>{f.moveTo(184,54+re);f.quadraticCurveTo(190,76+re,180,92+re);f.moveTo(192,106+re);f.bezierCurveTo(210,136,212,170,208,204)});borde(()=>{f.moveTo(141,58+re);f.quadraticCurveTo(137,76+re,144,90+re);f.moveTo(130,108+re);f.quadraticCurveTo(114,150,116,196)},.28);
  }else if(que==="sentado"){
    sombra(120);fig(deg("#1a2436","#33506a",110,215),()=>{f.moveTo(130,168+re);f.bezierCurveTo(146,156+re,180,156+re,194,168+re);f.bezierCurveTo(208,200,206,240,210,272);f.lineTo(116,272);f.bezierCurveTo(118,240,116,200,130,168+re)});
    cap("#1d2438",31,()=>{f.moveTo(134,276);f.quadraticCurveTo(84,276,92,290);f.lineTo(172,293)});cap("#262f47",31,()=>{f.moveTo(188,276);f.quadraticCurveTo(240,276,232,290);f.lineTo(150,295)});
    cap("#223345",18,()=>{f.moveTo(134,182);f.quadraticCurveTo(108,226,116,268)});cap("#34516a",18,()=>{f.moveTo(192,182);f.quadraticCurveTo(218,226,210,268)});cap("#cda184",11,()=>{f.moveTo(116,269);f.lineTo(119,273);f.moveTo(210,269);f.lineTo(207,273)});
    fig("#cda184",()=>f.ellipse(162,130+re,21,25,0,0,7));fig("#1c1518",()=>{f.moveTo(139,132+re);f.bezierCurveTo(134,94+re,190,94+re,186,132+re);f.bezierCurveTo(180,112+re,150,110+re,139,132+re)});
    cap("#4a3028",2,()=>{f.moveTo(148,132+re);f.quadraticCurveTo(153,135+re,157,132+re);f.moveTo(167,132+re);f.quadraticCurveTo(172,135+re,176,132+re);f.moveTo(157,144+re);f.quadraticCurveTo(162,146+re,167,144+re)});
    borde(()=>{f.moveTo(187,120+re);f.quadraticCurveTo(188,140+re,178,152+re);f.moveTo(194,170+re);f.bezierCurveTo(216,200,222,236,216,262)});
  }else if(que==="semilla"){
    const p=.5+.5*Math.sin(t*.7);let g=f.createRadialGradient(160,170,6,160,170,150);g.addColorStop(0,`rgba(214,255,150,${.42+.14*p})`);g.addColorStop(.4,`rgba(160,220,90,${.13+.05*p})`);g.addColorStop(1,"rgba(140,210,80,0)");f.fillStyle=g;f.fillRect(0,0,K,K);
    for(let i=0;i<7;i++){const a=(i-3)*.32,l=52+((i*37)%34);cap(`rgba(235,240,190,${.85-.07*Math.abs(i-3)})`,3.4-.45*Math.abs(i-3),()=>{f.moveTo(160,208);f.bezierCurveTo(160+a*30,232,160+a*70+Math.sin(t*.6+i)*3,240,160+a*95+Math.sin(t*.5+i)*5,212+l)})}
    g=f.createRadialGradient(140,146,6,160,172,66);g.addColorStop(0,"#ffe9b0");g.addColorStop(.4,"#c98a48");g.addColorStop(1,"#5b3218");fig(g,()=>{f.moveTo(160,112);f.bezierCurveTo(214,120,220,204,160,220);f.bezierCurveTo(100,204,106,120,160,112)});
    for(let i=-2;i<3;i++)cap("rgba(60,28,10,.35)",2,()=>{f.moveTo(160,114);f.quadraticCurveTo(160+i*30,166,160,218)});
    cap(`rgba(240,255,190,${.75+.25*p})`,4.5,()=>{f.moveTo(162,114);f.quadraticCurveTo(172,140,160,160);f.quadraticCurveTo(152,176,163,192)});
    cap("#b7e87a",6,()=>{f.moveTo(162,116);f.bezierCurveTo(160,96,176,86,168,66+Math.sin(t*.6)*2)});for(const s of[-1,1]){f.save();f.translate(168,66+Math.sin(t*.6)*2);f.scale(s,1);f.rotate(-.35+Math.sin(t*.8)*.05);fig("#cdf58c",()=>{f.moveTo(0,0);f.bezierCurveTo(6,-20,30,-22,36,-8);f.bezierCurveTo(26,6,10,8,0,0)});f.restore()}
  }else if(que==="casa"){
    f.save();f.translate(160,308);f.scale(.98,.98);const v=.85+.15*Math.sin(t*3.1)*Math.sin(t*1.7);
    fig("#1f1a22",()=>{f.moveTo(-104,-104);f.lineTo(104,-104);f.lineTo(104,0);f.lineTo(-104,0)});for(let i=0;i<8;i++){fig(i%2?"#2d2429":"#332930",()=>f.rect(-104,-104+i*13,208,12))}
    fig("#15121b",()=>{f.moveTo(-126,-96);f.lineTo(-8,-190);f.lineTo(8,-190);f.lineTo(126,-96);f.lineTo(112,-90);f.lineTo(0,-176);f.lineTo(-112,-90)});fig("#241d26",()=>{f.moveTo(-112,-98);f.lineTo(0,-180);f.lineTo(112,-98)});for(let i=1;i<6;i++)cap("rgba(0,0,0,.35)",2,()=>{f.moveTo(-112+i*18,-98-i*0);f.lineTo(112-i*18,-98)});
    fig("#1a151d",()=>f.rect(54,-196,22,46));for(let i=0;i<5;i++){const k=(t*.12+i/5)%1;f.globalAlpha=.20*(1-k);fig("#cfd3e6",()=>f.arc(66+Math.sin(k*5+i)*10*k+k*16,-200-k*92,7+k*17,0,7))}f.globalAlpha=1;
    fig("#120e14",()=>f.rect(26,-74,46,74));fig(`rgba(255,180,90,${.5*v})`,()=>f.rect(30,-70,38,66));cap("#120e14",3,()=>{f.moveTo(49,-70);f.lineTo(49,-4)});
    let g=f.createRadialGradient(-42,-54,6,-42,-54,96);g.addColorStop(0,`rgba(255,196,110,${.75*v})`);g.addColorStop(1,"rgba(255,170,80,0)");f.fillStyle=g;f.fillRect(-150,-160,220,165);
    fig("#ffd58c",()=>f.rect(-72,-80,58,46));fig("rgba(255,150,60,.35)",()=>f.rect(-72,-52,58,18));cap("#1a1419",5,()=>{f.rect(-72,-80,58,46);f.moveTo(-43,-80);f.lineTo(-43,-34);f.moveTo(-72,-57);f.lineTo(-14,-57)});
    borde(()=>{f.moveTo(126,-96);f.lineTo(8,-190)},.4,2.5);f.restore();
  }else if(que==="piedras"){
    [["#7fdc7a","#2e6b33"],["#f6cc5a","#8a641a"],["#f0705c","#7c2620"],["#3b3744","#0a090e"]].forEach(([a,b],i)=>{const X=46+i*76,p=.5+.5*Math.sin(t*.9+i*1.3);if(i<3){const g=f.createRadialGradient(X,276,4,X,276,42);g.addColorStop(0,a+"88");g.addColorStop(1,a+"00");f.globalAlpha=.55+.4*p;f.fillStyle=g;f.fillRect(X-60,210,120,110);f.globalAlpha=1}
      const g=f.createRadialGradient(X-10,264,3,X,280,38);g.addColorStop(0,a);g.addColorStop(1,b);fig(g,()=>{f.moveTo(X-32,300);f.bezierCurveTo(X-38,272,X-18,252+i%2*5,X+4,254);f.bezierCurveTo(X+28,256,X+38,284,X+31,301);f.quadraticCurveTo(X,308,X-32,300)});if(i===3)cap("rgba(190,180,220,.5)",2,()=>{f.moveTo(X-14,257);f.quadraticCurveTo(X+18,248,X+33,280)})});
  }else if(que==="negra"){
    sombra(130);const g=f.createRadialGradient(140,222,4,160,256,86);g.addColorStop(0,"#575066");g.addColorStop(.3,"#1c1924");g.addColorStop(1,"#030305");fig(g,()=>{f.moveTo(82,300);f.bezierCurveTo(66,236,112,186,166,190);f.bezierCurveTo(222,194,250,252,238,302);f.quadraticCurveTo(160,314,82,300)});cap("rgba(170,155,215,.55)",3,()=>{f.moveTo(110,212);f.quadraticCurveTo(166,172,224,232)});
  }else if(que==="brote"){
    const p=.5+.5*Math.sin(t*.8);let g=f.createRadialGradient(160,170,4,160,170,150);g.addColorStop(0,`rgba(200,255,130,${.5+.2*p})`);g.addColorStop(1,"rgba(170,240,100,0)");f.fillStyle=g;f.fillRect(0,0,K,K);
    cap("#8fc454",9,()=>{f.moveTo(160,318);f.bezierCurveTo(150,268,172,232,160,190)});[[-1,.15,1],[1,.05,1.08],[-1,.95,.72]].forEach(([s,r,e],i)=>{f.save();f.translate(160,196+i*8);f.scale(s*e,e);f.rotate(-r-.35+Math.sin(t*.9+i)*.06);const h=f.createLinearGradient(0,0,100,-40);h.addColorStop(0,"#6fb53e");h.addColorStop(1,"#e2ff9e");fig(h,()=>{f.moveTo(0,0);f.bezierCurveTo(18,-58,82,-64,106,-34);f.bezierCurveTo(82,8,32,22,0,0)});cap("rgba(40,90,20,.45)",2.4,()=>{f.moveTo(4,-1);f.quadraticCurveTo(50,-26,98,-33)});f.restore()});
  }
  f.restore();
}

/* ── Aire: qué flota en cada mundo ── */
const AIRES={
 polvo:{cant:.30,tam:.055,vel:[.10,.05,.03],turb:.5,celda:0,suma:1,par:.5,col:["glo","luz"],k:.55},
 esporas:{cant:.55,tam:.10,vel:[.05,.24,.02],turb:.7,celda:0,suma:1,par:.6,col:["glo","luz"],k:.8},
 luciernagas:{cant:.16,tam:.17,vel:[.05,.04,.03],turb:1.6,celda:0,suma:1,par:1,col:["#ffe08a","#d8ff8a"],k:.95},
 hojas:{cant:.10,tam:.30,vel:[-.7,-.75,.1],turb:1.1,celda:1,rota:1,col:["#a9c65a","#d9b14c"],k:1},
 hierbas:{cant:.12,tam:.32,vel:[.12,-.42,.05],turb:.9,celda:1,rota:1,col:["#8fcf7a","#cfe6a0"],k:1},
 petalos:{cant:.26,tam:.20,vel:[-.55,-.55,.15],turb:1.2,celda:2,rota:1,col:["#ff9cc6","#ffe3ee"],k:1},
 plumas:{cant:.22,tam:.22,vel:[.12,.20,.05],turb:1.3,celda:2,rota:1,suma:1,col:["glo","luz"],k:.35},
 nieve:{cant:1,tam:.24,vel:[-1.5,-1.5,.4],turb:.7,celda:5,rota:1,col:["#ffffff","#d8efff"],k:.9},
 lluvia:{cant:1,tam:.62,vel:[-.4,-8,0],turb:0,celda:6,suma:1,col:["luz","glo"],k:.32},
 purpurina:{cant:.55,tam:.15,vel:[.1,-.5,.05],turb:1.0,celda:7,suma:1,par:1,rota:0,col:["#ffe04a","#ff7ae0"],k:.9},
 giro:{cant:.5,tam:.10,vel:[0,.1,0],turb:.4,giro:.45,celda:7,suma:1,par:.6,col:["#ffffff","glo"],k:.7}
};

/* ── Cámara y estado ── */
const NUM=["d","az","el","savia","hojas","flor","fruto","viento","rios","estrellas","nubes","aurora","luna","sol"],COL=["cen","hor","glo","luz","hilo","pulso","suelo"];
const PC={};for(const k in PALETAS){PC[k]={};COL.forEach(c=>PC[k][c]=rgb(PALETAS[k][c]))}
let meta=null,key="",E=null,figs={},signo={t:0,al:0,ini:0},aire={n:"",al:0},T=30,reloj0=30,W=0,H=0,esc=1,foco=[0,0],radio=.4,focoM=[0,0],radioM=.4,scrollK=0,prog=0,linea=.02,cinta=0;
const m3=v=>v==="cima"?cima.slice(0,3):v;
function plano(k){const P=PLANO(k);P.m=m3(P.m);if(W<860&&k.startsWith("h:"))P.d*=P.d<14?1.32:1.12;if(P.crece){const S=datos(),n=window.CAPS?CAPS.reduce((a,c)=>a+c.raices.length,0):24,h=Object.values(S.done||{}).filter(Boolean).length/n;prog=h;P.savia=mez(-.35,1,Math.pow(h,.7));P.hojas=lim((h-.3)*1.3);P.flor=lim((h-.6)*2.2)*.6;P.fruto=lim((h-.85)*6)}return P}
function cambia(forzar){const k=clave();if(k===key&&!forzar)return;const antes=meta;key=k;meta=plano(k);marca(k);tinta(meta);
  // el giro toma el camino corto
  if(E){while(meta.az-E.az>Math.PI)meta.az-=6.2832;while(meta.az-E.az<-Math.PI)meta.az+=6.2832}
  if(!E||quieto){salta()}ultimoSigno();if(window.RDA_SONIDO)RDA_SONIDO.plano(meta)}
function ultimoSigno(){linea=.03;const n=doc.getElementById("h-note");if(n)linea=lim(.05+n.value.length/70,.05,1)}
function salta(){E={m:meta.m.slice()};NUM.forEach(k=>E[k]=meta[k]);COL.forEach(c=>E[c]=PC[meta.pal][c].slice());for(const k in figs)figs[k].al=0;pide();for(const k in figs)if(figs[k].quiere)figs[k].al=1;signo={t:SIGNOS.indexOf(meta.signo),al:meta.signo?1:0,ini:T-9};aire={n:meta.aire,al:1}}
function pide(){for(const k in figs)figs[k].quiere=false;for(const k in meta.fig){const p=m3(meta.fig[k]),F=figs[k]||(figs[k]={al:0,p});if(F.al>.02&&Math.hypot(F.p[0]-p[0],F.p[2]-p[2])>.4){F.sig=p;F.quiere=false}else{F.p=p;F.sig=null;F.quiere=true}}}
function avanza(dt){
  const a=1-Math.exp(-dt*1.25),b=1-Math.exp(-dt*.9),h=lim(scrollK),m=meta.m.slice();m[1]+=h*(meta.viaje||meta.d*.10);
  for(let i=0;i<3;i++)E.m[i]=mez(E.m[i],m[i],a);NUM.forEach(k=>E[k]=mez(E[k],meta[k],k==="savia"?b*.8:a));COL.forEach(c=>{for(let i=0;i<3;i++)E[c][i]=mez(E[c][i],PC[meta.pal][c][i],a)});
  for(const k in figs){const F=figs[k];F.al=mez(F.al,F.quiere?1:0,1-Math.exp(-dt*(F.quiere?1.6:4)));if(!F.quiere&&F.al<.03){F.al=0;if(F.sig){F.p=F.sig;F.sig=null;F.quiere=true}}}
  const st=SIGNOS.indexOf(meta.signo);if(signo.t!==st){signo.al-=dt*1.6;if(signo.al<=0){signo={t:st,al:0,ini:T+.6}}}else if(st>0)signo.al=Math.min(1,signo.al+dt*.7);
  if(aire.n!==meta.aire){aire.al-=dt*1.2;if(aire.al<=0)aire={n:meta.aire,al:0}}else aire.al=Math.min(1,aire.al+dt*.6);
  for(let i=0;i<2;i++)foco[i]=mez(foco[i],focoM[i],a);radio=mez(radio,radioM,a);
  const n=doc.getElementById("h-note");if(n){const q=lim(.05+n.value.length/70,.05,1);cinta=mez(cinta,q,1-Math.exp(-dt*4))}else cinta=.03;
}

/* ── Matrices ── */
const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],uni=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
function camara(){
  const der=.05*Math.sin(T*.11),c=Math.cos(E.el),az=E.az+der+scrollK*.10,ojo=[E.m[0]+E.d*Math.sin(az)*c,E.m[1]+E.d*Math.sin(E.el)+.06*Math.sin(T*.35),E.m[2]+E.d*Math.cos(az)*c];
  if(E.m[1]>.6)ojo[1]=Math.max(ojo[1],.95);
  const F=uni(E.m.map((v,i)=>v-ojo[i])),Ri=uni(cruz(F,[0,1,0])),Up=cruz(Ri,F),vert=W>=860?.74:.86,tn=Math.tan(vert/2),asp=W/H,n=.1,f=260;
  const t=[-(Ri[0]*ojo[0]+Ri[1]*ojo[1]+Ri[2]*ojo[2]),-(Up[0]*ojo[0]+Up[1]*ojo[1]+Up[2]*ojo[2]),F[0]*ojo[0]+F[1]*ojo[1]+F[2]*ojo[2]];
  const sx=1/(tn*asp),sy=1/tn,A=(f+n)/(n-f),B=2*f*n/(n-f),z=[-F[0],-F[1],-F[2]];
  const VP=[Ri[0]*sx,Up[0]*sy,z[0]*A,-z[0],Ri[1]*sx,Up[1]*sy,z[1]*A,-z[1],Ri[2]*sx,Up[2]*sy,z[2]*A,-z[2],t[0]*sx,t[1]*sy,t[2]*A+B,-t[2]];
  return{ojo,F,Ri,Up,tn,asp,giroC:az,VP:new Float32Array(VP)};
}
function coloca(){ // el hueco libre de texto es el centro del plano
  const main=doc.querySelector("main");if(!main)return;if(W>=860&&doc.body.classList.contains("en-mapa")){focoM=[0,.02];radioM=.5}else if(W>=860){const r=main.getBoundingClientRect(),iz=Math.min(r.right,W*.7);focoM=[((iz+W)/2)/W*2-1,.02];radioM=Math.min((W-iz)*.43/(H/2),.62)}else{const g=parseFloat(getComputedStyle(main).getPropertyValue("--hueco"))||.36;focoM=[0,1-g*1.10];radioM=Math.min(g*.82,W/H*.8)};if(quieto||!E){foco=focoM.slice();radio=radioM}
}

/* ── Imagen ── */
let fbo=null,fx=null,fw=0,fh=0,tFigT=-1;
function mide(){
  const w=caja.clientWidth,h=caja.clientHeight;if(!w||!h)return;if(w===W&&Math.abs(h-H)<90&&lz.width)return coloca();W=w;H=h;aplicaEsc();coloca()}
function aplicaEsc(){const D=Math.min(devicePixelRatio||1,W<860?1.75:1.5)*esc;lz.width=Math.round(W*D);lz.height=Math.round(H*D);
  fw=Math.max(2,Math.round(lz.width*.5));fh=Math.max(2,Math.round(lz.height*.5));if(!fbo){fbo=gl.createFramebuffer();fx=gl.createTexture()}
  gl.bindTexture(gl.TEXTURE_2D,fx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,fw,fh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,fx,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
const usa=(P,o)=>{for(let i=0;i<8;i++)gl.disableVertexAttribArray(i);gl.useProgram(P.p);pon(P,o)};
function pinta(){
  const C=camara(),bajo=lim((.35-C.ojo[1])/.8),alto=lz.height/(2*C.tn);
  const ast=uni([C.F[0]+C.Ri[0]*.16,0,C.F[2]+C.Ri[2]*.16]);const ay=mez(E.sol>E.luna?.07:.34,.34,E.luna);const astro=uni([ast[0],ay+(E.luna>.3?C.F[1]*.8:C.F[1]*.25),ast[2]]);
  let fo=[E.m[0],E.m[2],0];const vis=Object.keys(figs).filter(k=>figs[k].al>.02);if(vis.length&&E.m[1]<8){const k=vis.find(q=>q==="casa")||vis[0];fo=[figs[k].p[0],figs[k].p[2]+(k==="casa"?1.2:.6),figs[k].al]}
  const base=Object.assign({T,of:foco,bajo,ojo:C.ojo,foco:fo,Lz:uni([astro[0]*.8+.2,.55,astro[2]*.8]),astro,asp:C.asp,tn:C.tn},E,C);
  gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,fw,fh);usa(pFondo,base);ata(pFondo,geo.pla,[["a",2]],2);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,lz.width,lz.height);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,fx);usa(pCopia,{x:0});ata(pCopia,geo.pla,[["a",2]],2);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE);
  if(bajo<.98){gl.bindTexture(gl.TEXTURE_2D,tMon);usa(pCinta,Object.assign({x:0,capaT:.75},base));ata(pCinta,geo.mon[0],[["a",3],["b",2]],5);gl.drawArrays(gl.TRIANGLES,0,geo.mon[1]);
    gl.bindTexture(gl.TEXTURE_2D,tBos);usa(pCinta,Object.assign({x:0,capaT:.12},base));ata(pCinta,geo.bos[0],[["a",3],["b",2]],5);gl.drawArrays(gl.TRIANGLES,0,geo.bos[1]);
    gl.enable(gl.DEPTH_TEST);usa(pSuelo,base);ata(pSuelo,geo.sue,[["a",2]],2);gl.drawArrays(gl.TRIANGLES,0,geo.nSue)}
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);usa(pMadera,base);ata(pMadera,geo.mad,[["a",3],["n",3],["s",1]],7);gl.drawArrays(gl.TRIANGLES,0,geo.nMad);
  gl.depthMask(false);gl.blendFunc(gl.ONE,gl.ONE);const b=T*.85%1,lat=meta.signo==="latido"?Math.exp(-b*7)*1.2:.15*Math.sin(T*.6);
  usa(pHilo,Object.assign({px:1/alto,gros:.030,lat},base));ata(pHilo,geo.hil,[["a",3],["tg",3],["e",4]],10);gl.drawArrays(gl.TRIANGLE_STRIP,0,geo.nHil);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindTexture(gl.TEXTURE_2D,tSpr);
  [["hojas",1,.50,meta.pal==="bosque"?["#6f9f3a","#c5d667"]:["#7f9a3a","#e2b04a"]],["flor",3,.44,["#f088b4","#ffdfea"]],["fruto",4,.46,["#fff3d8","#ffffff"]]].forEach(([k,c,t,co])=>{if(E[k]<.02||bajo>.9)return;const ca=k==="fruto"?E[k]*.10:k==="flor"?E[k]*.55:E[k];usa(pBrote,Object.assign({x:0,cant:ca,tam:t,alto,tipo:c,c1:rgb(co[0]),c2:rgb(co[1])},base));ata(pBrote,geo.bro,[["a",3],["r",3]],6);gl.drawArrays(gl.POINTS,0,geo.nBro)});
  if(vis.length){const cu=Math.floor(T*12);if(cu!==tFigT){tFigT=cu;const pal=meta.pal;vis.forEach(k=>dibuja(k,T,pal));if(!tFig)tFig=textura(cFig);else{gl.bindTexture(gl.TEXTURE_2D,tFig);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cFig)}}
    gl.bindTexture(gl.TEXTURE_2D,tFig);const d2=k=>-Math.hypot(...figs[k].p.map((v,i)=>v-C.ojo[i]));vis.sort((p,q)=>d2(p)-d2(q)).forEach(k=>{const q=CEL[k],F=figs[k],s=q[2],d=-d2(k),cen=k==="semilla"?s*.48:k==="brote"?s*.04:0;const ri=uni([C.Ri[0],0,C.Ri[2]]);
      usa(pFig,Object.assign({x:0},base,{pos:[F.p[0],F.p[1]-cen-.02,F.p[2]],Ri:ri,tam:[s,s],celda:[q[0],q[1]],al:F.al,nb:lim((d-14)/60)*.8}));ata(pFig,geo.cua,[["a",2]],2);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)});gl.bindTexture(gl.TEXTURE_2D,tSpr)}
  const A=AIRES[aire.n];if(A&&aire.al>.01){const cl=c=>c[0]==="#"?rgb(c):E[c],k=A.k*aire.al;usa(pAire,Object.assign({x:0,cam:E.m.map((v,i)=>mez(v,C.ojo[i],.45)),vel:A.vel,cant:A.cant,tam:A.tam,alto,turb:A.turb,giro:A.giro||0,caja:Math.min(22,Math.max(7,E.d*1.25)),celda:A.celda,suma:A.suma||0,par:A.par||0,rota:A.rota||0,c1:cl(A.col[0]).map(v=>v*k),c2:cl(A.col[1]).map(v=>v*k)},base));ata(pAire,geo.air,[["r",4]],4);gl.drawArrays(gl.POINTS,0,geo.nAir)}
  if(signo.t>0&&signo.al>.01){gl.disable(gl.DEPTH_TEST);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);usa(pSigno,Object.assign({M:foco,esc:radio,Te:T-signo.ini,al:signo.al*signo.al,linea:cinta,sube:W>=860?1.02:.74,tipo:signo.t,ac:rgb(PALETAS[meta.pal].ac)},base));ata(pSigno,geo.pla,[["a",2]],2);gl.drawArrays(gl.TRIANGLES,0,3)}
  gl.depthMask(true);
}

/* ── Marcha ── */
let pedido=0,ant=0,suma=0,cuenta=0;
function sube(){const a=raiz.scrollHeight-innerHeight;scrollK=a>60?lim(scrollY/a):0}
function foto(){sube();if(meta){salta();E.m[1]+=scrollK*(meta.viaje||meta.d*.10);cinta=linea;pinta()}}
function paso(ms){pedido=0;if(quieto||doc.hidden)return;pedido=requestAnimationFrame(paso);const real=(ms-ant)/1000;ant=ms;const dt=Math.min(.05,real||.016);T+=dt;avanza(dt);pinta();
  // si el aparato va justo, baja la resolución del fondo (nunca la del texto)
  if(real<.2){suma+=real;if(++cuenta===70){if(suma/cuenta>.026&&esc>.5){esc*=.78;aplicaEsc()}suma=cuenta=0}}}
function arranca(){if(quieto)foto();else if(!pedido){ant=performance.now();pedido=requestAnimationFrame(paso)}}
lz.addEventListener("webglcontextlost",e=>{e.preventDefault();quieto=true;lz.style.display="none"});

const hueco=doc.querySelector(".top>span"),bot=(c,fn)=>{const b=doc.createElement("button");b.type="button";b.className="mando "+c;b.onclick=fn;if(hueco)hueco.append(b);return b};
const svg=p=>`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const bm=bot("mueve",()=>{quieto=!quieto;try{localStorage.setItem("rda_movimiento",quieto?"no":"si")}catch(e){}rot();arranca()});
function rot(){const t=quieto?"Poner en movimiento el paisaje":"Detener el paisaje";bm.setAttribute("aria-label",t);bm.title=t;bm.innerHTML=svg(quieto?'<path d="M8 5l11 7-11 7z"/>':'<path d="M9 5v14M15 5v14"/>')}
rot();
let son=false;const bs=bot("suena",()=>{son=!son;if(son)RDA_SONIDO.enciende(meta);else RDA_SONIDO.apaga();rotS()});
function rotS(){const t=son?"Quitar el sonido ambiente":"Poner sonido ambiente";bs.setAttribute("aria-label",t);bs.title=t;bs.setAttribute("aria-pressed",son);bs.innerHTML=svg('<path d="M4 10v4h3l5 4V6L7 10z"/>'+(son?'<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>':'<path d="M16 10l4 4M20 10l-4 4"/>'))}
if(window.RDA_SONIDO&&RDA_SONIDO.hay)rotS();else bs.remove();

mide();cambia(true);pide();coloca();foco=focoM.slice();radio=radioM;arranca();
new MutationObserver(()=>{cambia();pide();coloca();if(quieto)foto()}).observe(doc.getElementById("app"),{childList:true});
doc.addEventListener("input",e=>{if(e.target.id==="h-note"&&quieto)foto()});
doc.addEventListener("change",()=>{if(key==="home")cambia(true)});
addEventListener("scroll",()=>{sube();if(quieto)requestAnimationFrame(foto)},{passive:true});addEventListener("resize",()=>{mide();if(quieto)foto()});doc.addEventListener("visibilitychange",arranca);
window.PELICULA={ver(k){const o=clave;key=k;meta=plano(k);tinta(meta);while(meta.az-E.az>Math.PI)meta.az-=6.2832;while(meta.az-E.az<-Math.PI)meta.az+=6.2832;pide();if(quieto){salta();pinta()}if(window.RDA_SONIDO)RDA_SONIDO.plano(meta)},volver(){cambia(true);pide()},foto,bot,svg,get plano(){return key}};
})();
