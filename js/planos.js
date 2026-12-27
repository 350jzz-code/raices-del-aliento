/* PLANOS: el «guion técnico» de la película. Aquí se decide qué se ve en cada página.
   No contiene ni cambia ningún texto de la web; para retocar el ambiente basta con editar estos números.

   m  punto al que mira la cámara [x,y,z] (y=0 es el suelo, el árbol llega a unos 24, las raíces a -8)
   d  distancia · az giro alrededor · el inclinación (negativo = desde abajo)
   pal paleta · savia hasta dónde sube la luz (-1 puntas de las raíces, 0 suelo, 1 puntas de las ramas)
   hojas, flor, fruto, viento, rios, estrellas, nubes, aurora, luna, sol: de 0 a 1
   aire partículas · signo figura simbólica · fig personajes y objetos en escena */
window.PALETAS={
 claro:  {cen:"#0b1430",hor:"#59638a",glo:"#e9a88a",luz:"#ffc7a0",hilo:"#8fb7c9",pulso:"#e6f3d8",suelo:"#141b26",ac:"#efc3a4"},
 noche:  {cen:"#060a1c",hor:"#25365f",glo:"#7f9fd0",luz:"#b9d0ff",hilo:"#7fa4d6",pulso:"#eaf4ff",suelo:"#0b111d",ac:"#bcd2f4"},
 semilla:{cen:"#0c0806",hor:"#2b1c11",glo:"#a9e070",luz:"#d8ff9c",hilo:"#8dbb58",pulso:"#eaffb8",suelo:"#0c0806",ac:"#a6e07c"},
 raiz:   {cen:"#120904",hor:"#4a2710",glo:"#ff9f4a",luz:"#ffcf8a",hilo:"#d9843c",pulso:"#ffe6b0",suelo:"#120904",ac:"#f0ad72"},
 tronco: {cen:"#03191c",hor:"#0f4f52",glo:"#48d9c8",luz:"#b0fff0",hilo:"#3bbdb0",pulso:"#d8fff6",suelo:"#04191a",ac:"#6fe0d3"},
 ramas:  {cen:"#050c30",hor:"#2a57a8",glo:"#7cc4ff",luz:"#cfe6ff",hilo:"#6aa8f2",pulso:"#f0f8ff",suelo:"#081230",ac:"#9cc9ff"},
 frio:   {cen:"#0a1a2e",hor:"#6f93ad",glo:"#dff4ff",luz:"#ffffff",hilo:"#a9d4ea",pulso:"#ffffff",suelo:"#1b2c3b",ac:"#c4e6f7"},
 suenos: {cen:"#120a35",hor:"#4b3a96",glo:"#c9a6ff",luz:"#e6d8ff",hilo:"#9b86ee",pulso:"#fbeaff",suelo:"#100b2a",ac:"#cdb9ff"},
 flor:   {cen:"#240a2c",hor:"#9a3f74",glo:"#ff9cc8",luz:"#ffdcea",hilo:"#e878ae",pulso:"#fff0f6",suelo:"#1c0a20",ac:"#ffa5cd"},
 fruto:  {cen:"#2c2458",hor:"#d98548",glo:"#ffd487",luz:"#fff0c4",hilo:"#f0b04c",pulso:"#fff6d2",suelo:"#2a1d22",ac:"#ffd06a"},
 bosque: {cen:"#0c2a2a",hor:"#6f9a5a",glo:"#e9f0a0",luz:"#fbffd0",hilo:"#a8c85c",pulso:"#fbffd8",suelo:"#13241a",ac:"#d6e68a"},
 atajo:  {cen:"#16062e",hor:"#a01c80",glo:"#ffd93a",luz:"#ff7ae0",hilo:"#8a3cc0",pulso:"#ffc0f4",suelo:"#1a0a26",ac:"#ffb4ea"},
 vertigo:{cen:"#020206",hor:"#1c1626",glo:"#54406e",luz:"#8c7fae",hilo:"#3a3350",pulso:"#8a80a8",suelo:"#050409",ac:"#c9bfdc"},
 cabana: {cen:"#070c20",hor:"#2c3458",glo:"#ffb565",luz:"#ffc98a",hilo:"#6f8fc0",pulso:"#ffe9c8",suelo:"#0d1220",ac:"#ffc58c"},
 alba:   {cen:"#142850",hor:"#c78f86",glo:"#ffdca8",luz:"#fff0cf",hilo:"#a5cf7a",pulso:"#efffc0",suelo:"#1c2630",ac:"#c9ee9c"}
};
(function(){
const LIN=[2.5,0,3.6],TEO=[-4.3,0,4.6],HOMBRE=[-13.6,0,8.2],CASA=[9.5,0,8.5],SEM=[0,-6.6,5.2];
const casaAz=Math.atan2(9.5,8.5)-.25, camAz=Math.atan2(-13.6,8.2);
const base={m:[0,11,0],d:32,az:.2,el:-.25,pal:"claro",savia:0,hojas:0,flor:0,fruto:0,viento:.3,rios:0,estrellas:.4,nubes:.45,aurora:0,luna:0,sol:0,aire:"polvo",signo:"",fig:{}};
const P={
 /* Portada y mapa */
 home:{m:[0,9.6,0],d:31,az:.2,estrellas:.55,crece:1,fig:{tu:[1.2,0,11.5]}},
 mapa:{m:[0,9,0],d:36,az:-.3,pal:"noche",estrellas:1,savia:1,luna:.0,aire:"luciernagas"},

 /* La historia · capítulo 1 */
 "h:inicio":{m:[.4,6.6,0],d:25,az:.10,el:-.21,savia:-.3,estrellas:.3,aire:"polvo",fig:{tu:[1.6,0,12],lin:LIN,teo:TEO}},
 "h:teo0":{m:[-4.1,1.5,4.6],d:6.4,az:-.35,el:-.02,savia:-.3,estrellas:.3,fig:{teo:TEO}},
 "h:lin":{m:[3.1,1.55,3.6],d:6.8,az:.22,el:-.03,savia:-.2,estrellas:.35,aire:"luciernagas",fig:{lin:LIN,piedras:[2.9,0,5.5]}},
 "h:motiv":{m:[1.6,1.7,3.8],d:7.4,az:.05,el:-.03,savia:-.2,estrellas:.5,aire:"luciernagas",fig:{lin:[2.9,0,3.6],teop:[.5,0,4.1]}},
 "h:ej1":{m:[.5,4.2,2],d:12.5,az:.12,el:-.23,pal:"noche",savia:-.05,viento:.1,estrellas:.75,nubes:.2,fig:{sentado:[.3,0,3.4],lin:[2.5,0,2.9]}},
 "h:queno":{m:[.75,1.8,3.4],d:8.8,az:.1,el:-.03,pal:"noche",estrellas:.9,nubes:.25,aire:"luciernagas",fig:{sentado:[.75,0,4],lin:[2.5,0,3.4],teop:[-1,0,3.6]}},
 "h:r1":{m:[.5,2.2,3.4],d:8,az:-.1,el:-.06,pal:"noche",estrellas:.8,signo:"ruido",fig:{sentado:[.3,0,3.8]}},
 "h:r2":{m:[.4,5.5,2],d:17,az:-.05,el:-.2,pal:"noche",viento:.02,estrellas:.6,nubes:.1,aire:"",fig:{sentado:[.3,0,3.8]}},
 "h:r3":{m:[1.1,1.4,3.6],d:6.8,az:.15,el:.04,pal:"cabana",savia:-.0,viento:.08,estrellas:.7,signo:"apoyo",fig:{sentado:[.5,0,3.8],lin:[2.2,0,3.4]}},
 "h:atajo":{m:[-13.3,1.75,8.2],d:6.4,az:camAz+.12,el:-.04,pal:"atajo",viento:.5,estrellas:.2,nubes:.5,aire:"purpurina",fig:{hombre:HOMBRE}},
 "h:a1":{m:[-13.6,1.7,8.2],d:7,az:camAz-.25,el:-.08,pal:"vertigo",viento:.9,estrellas:.8,nubes:.5,aire:"giro",signo:"espiral",fig:{negra:[-14.5,0,8.9],teop:[-13.8,0,7.1]}},
 "h:a2":{m:[-13.4,1.7,8.2],d:6.6,az:camAz+.3,el:-.03,pal:"noche",estrellas:.7,fig:{apagado:HOMBRE,teop:[-11.4,0,7.4]}},
 "h:a3":{m:[-7,3.4,5],d:18,az:camAz+.55,el:-.13,pal:"claro",savia:-.2,estrellas:.6,fig:{hombre:[-7,0,2.6],tu:[-5.5,0,8.4],teop:[-6.5,0,8.1]}},
 "h:tres":{m:[9.6,2.9,8.5],d:10.5,az:casaAz,el:-.10,pal:"cabana",estrellas:1,nubes:.25,aire:"luciernagas",signo:"tres",fig:{casa:CASA,lin:[11.7,0,9.6]}},
 "h:cierre":{m:[9.4,3.1,8.7],d:8.6,az:casaAz-.12,el:-.08,pal:"cabana",estrellas:1,nubes:.2,aire:"luciernagas",signo:"linea",fig:{casa:CASA}},
 "h:fin":{m:"cima",d:6.5,az:.5,el:-.18,pal:"alba",savia:1,viento:.25,estrellas:.25,nubes:.5,sol:.55,aire:"esporas",fig:{brote:"cima"}},

 /* I · La semilla escucha: bajo tierra, en silencio */
 c1: {m:SEM,d:4.6,az:.1,el:.03,pal:"semilla",savia:-.92,estrellas:0,aire:"esporas",fig:{semilla:SEM}},
 r1a:{m:SEM,d:3.6,az:-.2,el:0,signo:"ondas"},
 r1b:{m:[.9,1.5,4.4],d:7.5,az:.15,el:-.03,pal:"bosque",savia:-.1,viento:.08,estrellas:.1,nubes:.35,aire:"polvo",signo:"apoyo",fig:{tu:[.9,0,4.4]}},
 r1c:{m:SEM,d:5.4,az:.35,el:.05,signo:"sellos",fig:{}},
 r1d:{m:[SEM[0],SEM[1]+.35,SEM[2]],d:2.5,az:.5,el:.12,aire:"luciernagas"},

 /* II · Echar raíces: la luz baja por la madera */
 c2: {m:[0,-3.2,0],d:12.5,az:.5,el:-.05,pal:"raiz",savia:-.15,estrellas:0,aire:"polvo"},
 r2a:{m:[0,-2.6,0],d:14,az:1.2,signo:"ocho"},
 r2b:{m:[1.5,.75,4.2],d:6,az:.7,el:.10,pal:"bosque",savia:-.05,estrellas:0,nubes:.3,viento:.35,aire:"hojas",fig:{tu:[1.7,0,3.9]}},
 r2c:{m:[0,-2.6,0],d:10.5,az:2.1,el:-.12,savia:.05,signo:"apoyo"},
 r2d:{m:[1,-5.4,0],d:10,az:2.9,el:.06,pal:"vertigo",savia:-.55,aire:"polvo",signo:"faro"},

 /* III · El tronco y los ríos: savia de cinco colores */
 c3: {m:[0,5.6,0],d:7.6,az:.4,el:-.10,pal:"tronco",savia:.45,rios:1,estrellas:.1,nubes:.7,aire:"esporas",viaje:4},
 r3a:{m:[0,8.4,0],d:6.2,az:1.3,el:-.22,rios:1,signo:"cinco"},
 r3b:{m:[0,4.2,0],d:8.6,az:2.2,pal:"bosque",rios:.3,aire:"hierbas",nubes:.5},
 r3c:{m:[0,2.7,1],d:9.5,az:3.1,aire:"lluvia",viento:.4,signo:"gotas"},
 r3d:{m:[0,3.6,0],d:6.4,az:4,el:-.05,rios:.2,signo:"latido"},

 /* IV · Las ramas se abren: viento, frío y sueños */
 c4: {m:[1,17,0],d:16,az:.8,el:-.32,pal:"ramas",savia:1,viento:.8,estrellas:1,nubes:.4,aurora:.7,aire:"polvo"},
 r4a:{m:[2,18,1],d:13,az:1.5,viento:.12,aurora:.25,signo:"ondas"},
 r4b:{m:[-1,17,1],d:14,az:2.4,pal:"frio",viento:1,estrellas:0,nubes:.85,aurora:0,savia:.6,aire:"nieve"},
 r4c:{m:[1,18,0],d:18,az:3.3,pal:"suenos",viento:.25,luna:1,aurora:.35,nubes:.6,aire:"plumas"},
 r4d:{m:[0,19.5,0],d:15,az:4.2,pal:"suenos",el:-.5,viento:.1,aurora:.2,signo:"espejo"},

 /* V · La flor del criterio */
 c5: {m:[3,18.6,1.5],d:9.5,az:.9,el:-.16,pal:"flor",savia:1,flor:1,viento:.35,estrellas:.35,nubes:.55,aire:"petalos"},
 r5a:{m:[2.4,19,2],d:7.5,az:1.6,flor:.55,signo:"fuentes"},
 r5b:{m:[0,18,2.5],d:10,az:2.4,flor:.6,signo:"cien",aire:"polvo",viento:.15},
 r5c:{m:[-2.5,18.6,0],d:9,az:3.4,pal:"atajo",flor:.5,estrellas:.7,signo:"molecula",aire:"polvo"},
 r5d:{m:[0,19.5,-2],d:8.5,az:4.4,flor:.7,signo:"pocos"},

 /* VI · El fruto: amanece */
 c6: {m:[0,15,0],d:23,az:.3,el:-.12,pal:"fruto",savia:1,hojas:.85,fruto:1,viento:.25,estrellas:.05,nubes:.5,sol:1,aire:"esporas"},
 r6a:{m:[2,18,1],d:12,az:1.3,pal:"suenos",luna:.9,sol:0,estrellas:.8,signo:"espejo",aire:"plumas"},
 r6b:{m:[0,1.9,0],d:11,az:2.6,el:-.03,pal:"noche",hojas:.6,fruto:.4,sol:0,estrellas:1,signo:"umbral",aire:"luciernagas",fig:{tu:[1.8,0,-3.4],lin:[.5,0,-4],teop:[3,0,-2.7]}},
 r6c:{m:[0,14,0],d:19,az:3.6,signo:"seis"},
 r6d:{m:[0,7,0],d:26,az:4.8,el:-.2,pal:"bosque",hojas:1,fruto:.5,sol:.7,aire:"hojas",fig:{tu:[-11.5,0,1.6]}}
};
const PADRE=k=>/^r\d/.test(k)?"c"+k[1]:null;
window.PLANO=k=>{const a=P[k]||P.home,pd=PADRE(k);return Object.assign({},base,pd?P[pd]:{},pd&&!a.fig&&k[1]!=="1"?{fig:{}}:{},a)};
window.PLANOS_LISTA=Object.keys(P);
})();
