// Călătoria prin Biblie: scene ca într-un film. Imaginile au fost create cu Z-Image Turbo special pentru acest joc.
// x = punctul important pe orizontală (%), y = decupajul pe verticală în timpul întrebărilor (%), k = particule, b = culoarea de jos
const SCENES=(()=>{
const L=[
{n:"Creația|Die Schöpfung|La creación",r:"Gen 1",p:"c6",x:45,y:55,k:"dust",b:"#282213"},
{n:"Grădina Eden|Der Garten Eden|El jardín del Edén",r:"Gen 2-3",p:"s1",x:52,y:85,k:"dust",b:"#1f2211"},
{n:"Arca lui Noe|Die Arche Noah|El arca de Noé",r:"Gen 6-9",p:"s2",x:52,y:22,k:"rain",b:"#1a2328"},
{n:"Turnul Babel|Der Turm zu Babel|La torre de Babel",r:"Gen 11",p:"s3",x:46,y:12,k:"dust",b:"#2b2217"},
{n:"Avraam și stelele|Abraham und die Sterne|Abraham y las estrellas",r:"Gen 15:5",p:"s4",x:49,y:92,k:"star",b:"#331d15"},
{n:"Trecerea prin mare|Der Weg durchs Meer|El paso del mar",r:"Ex 14",p:"s5",x:43,y:85,k:"spray",b:"#2a2219"},
{n:"Zidurile Ierihonului|Die Mauern von Jericho|Los muros de Jericó",r:"Josh 6",p:"s6",x:58,y:80,k:"dust",b:"#2c2217"},
{n:"David și Goliat|David und Goliat|David y Goliat",r:"1Sam 17",p:"s7",x:42,y:12,k:"dust",b:"#2d2315"},
{n:"Iona și peștele|Jona und der Fisch|Jonás y el pez",r:"Jon 1-2",p:"s8",x:47,y:70,k:"bubble",b:"#091a21"},
{n:"Daniel în groapa cu lei|Daniel in der Löwengrube|Daniel en el foso de los leones",r:"Dan 6",p:"s9",x:46,y:30,k:"dust",b:"#2c2217"},
{n:"Nașterea lui Isus|Die Geburt von Jesus|El nacimiento de Jesús",r:"Lk 2",p:"s10",x:49,y:85,k:"star",b:"#291d11"},
{n:"Isus umblă pe mare|Jesus geht auf dem Wasser|Jesús camina sobre el mar",r:"Mt 14:22-33",p:"s11",x:42,y:6,k:"spray",b:"#131c21"},
{n:"Crucea|Das Kreuz|La cruz",r:"Mt 27",p:"s12",x:46,y:20,k:"dust",b:"#1d1913"},
{n:"Mormântul gol|Das leere Grab|La tumba vacía",r:"Mt 28",p:"s13",x:52,y:60,k:"dust",b:"#282419"},
{n:"Noul Ierusalim|Das neue Jerusalem|La nueva Jerusalén",r:"Rev 21-22",p:"s14",x:50,y:12,k:"dust",b:"#24261a"}];
/* povestea creației: imaginea zilei, punctul important, particule */
const DAY=[['c0',52,'mist'],['c1',51,'dust'],['c2',48,'mist'],['c3',46,'dust'],['c4',56,'star'],['c5',45,'spray'],['c6',45,'dust'],['c6',45,'dust']];
const T=[0,5,11,17,23,29,35,43];
const CAP=['La început, Dumnezeu a făcut cerurile și pământul.|Am Anfang schuf Gott Himmel und Erde.|En el principio creó Dios los cielos y la tierra.','Ziua 1: „Să fie lumină!”|Tag 1: „Es werde Licht!“|Día 1: «¡Sea la luz!»','Ziua 2: Cerul desparte apele|Tag 2: Der Himmel trennt die Wasser|Día 2: El cielo separa las aguas','Ziua 3: Uscatul, marea și plantele|Tag 3: Land, Meer und Pflanzen|Día 3: La tierra, el mar y las plantas','Ziua 4: Soarele, luna și stelele|Tag 4: Sonne, Mond und Sterne|Día 4: El sol, la luna y las estrellas','Ziua 5: Peștii și păsările|Tag 5: Fische und Vögel|Día 5: Los peces y las aves','Ziua 6: Animalele și omul|Tag 6: Die Tiere und der Mensch|Día 6: Los animales y el hombre','Ziua 7: Dumnezeu S-a odihnit|Tag 7: Gott ruhte|Día 7: Dios descansó'];
let box,key=null,born=0,told=false,di=-1,cv,cx,parts=[],kind='';
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const pre={},load=p=>pre[p]||(pre[p]=new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>r(i);i.src=p+'.webp'}));
// imagine nouă peste cea veche: apare lent, în timp ce camera se mișcă
const layer=async(p,x,y,full,cls,b)=>{const k=key;await load(p);if(k!==key)return;
 const d=document.createElement('div');d.className='sc '+(full?'full ':'half ')+cls;d.innerHTML=`<img alt="" src="${p}.webp" style="object-position:${x}% ${full?50:y}%">`;
 box.style.background=b;const old=[...box.querySelectorAll('.sc')];box.insertBefore(d,cv);
 if(calm()||!old.length){d.classList.add('now');old.forEach(o=>o.remove())}else setTimeout(()=>old.forEach(o=>o.remove()),2700)};
/* particule: praf în lumină, ploaie, stropi, bule, stele */
const seed=k=>{kind=calm()?'':k;const n={rain:110,star:46,mist:14}[k]||42;parts=Array.from({length:n},()=>({x:Math.random(),y:Math.random(),s:.4+Math.random(),a:Math.random()*6.3}))};
let last=0;const tick=t=>{requestAnimationFrame(tick);if(!cv||box.hidden||document.hidden||t-last<33)return;const dt=Math.min(.1,(t-last)/1000);last=t;
 const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}cx.clearRect(0,0,w,h);if(!kind)return;
 for(const p of parts){p.a+=dt;let X=p.x*w,Y=p.y*h,al,r=p.s*1.9;
  if(kind=='rain'){p.y+=dt*1.5*p.s;p.x-=dt*.16*p.s;cx.strokeStyle=`rgba(205,225,240,${.1+.17*p.s})`;cx.lineWidth=1.1;cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X-4*p.s,Y+22*p.s);cx.stroke()}
  else if(kind=='mist'){p.x+=dt*.012*p.s;const R=h*.28*p.s,g=cx.createRadialGradient(X,h*.5+Y*.3,0,X,h*.5+Y*.3,R);g.addColorStop(0,'rgba(190,215,235,.055)');g.addColorStop(1,'rgba(190,215,235,0)');cx.fillStyle=g;cx.fillRect(X-R,h*.5+Y*.3-R,2*R,2*R);if(p.x>1.2)p.x=-.2;continue}
  else{if(kind=='star'){al=.25+.6*Math.abs(Math.sin(p.a*.8*p.s));Y*=.45;r*=.8;cx.fillStyle=`rgba(255,250,230,${al})`}
   else if(kind=='bubble'){p.y-=dt*.06*p.s;X+=Math.sin(p.a*1.4)*6;cx.strokeStyle='rgba(200,240,245,.4)';cx.lineWidth=1.2;cx.beginPath();cx.arc(X,Y,r*1.8,0,7);cx.stroke()}
   else{const up=kind=='spray';p.y+=dt*(up?.035:-.013)*p.s;p.x+=dt*.012*Math.sin(p.a*.5);al=(up?.45:.55)*Math.abs(Math.sin(p.a*.6+p.s*9));cx.fillStyle=up?`rgba(235,248,255,${al})`:`rgba(255,226,160,${al})`}
   if(kind!='bubble'){cx.beginPath();cx.arc(X,Y,r,0,7);cx.fill()}}
  if(p.y>1.05){p.y=-.05;p.x=Math.random()*1.15}if(p.y<-.05)p.y=1.05;if(p.x<-.05)p.x=1.05;if(p.x>1.1)p.x=0}};
const init=()=>{box=document.getElementById('world');if(!box||cv)return;cv=document.createElement('canvas');cx=cv.getContext('2d');box.append(cv);requestAnimationFrame(tick);
 if(matchMedia('(hover:hover)').matches&&!calm())addEventListener('pointermove',e=>{box.style.setProperty('--px',(e.clientX/innerWidth-.5)*-16+'px');box.style.setProperty('--py',(e.clientY/innerHeight-.5)*-10+'px')})};
const dayScene=i=>{di=i;const[p,x,k]=DAY[i];key='d'+i;seed(k);if(i<6)load(DAY[i+1][0]);if(i==7){key='d6';return}
 layer(p,x,50,true,'kb'+i%3,'#05080c');if(i==1){const f=document.createElement('div');f.className='flash';box.append(f);setTimeout(()=>f.remove(),2600)}};
return{L,T,
 /** textul zilei care se vede acum; null când povestea s-a terminat. Schimbă și imaginea. */
 day(){if(!born)return null;const t=(performance.now()-born)/1000;if(t>T[7]+7){born=0;return null}const i=T.filter(x=>x<=t).length-1;if(i!==di)dayScene(i);return CAP[i]},
 replay(){told=false;key=null;this.show(0,true)},
 /** i = scena, menu = fundalul meniului cu povestea, full = imaginea pe tot ecranul */
 show(i,menu,full){init();if(!box)return;if(i==null){box.hidden=true;return}box.hidden=false;
  if(menu){if(born||key=='d6')return;if(!told&&!calm()){told=true;born=performance.now();di=-1;this.day();return}key='d6';di=6;seed('dust');layer('c6',45,50,true,'kb0','#05080c');return}
  born=0;told=true;const s=L[i],k=i+(full?'f':'h');if(k===key)return;key=k;seed(s.k);layer(s.p,s.x,s.y,full,'kb'+i%3,s.b);if(L[i+1])load(L[i+1].p)}}
})();
