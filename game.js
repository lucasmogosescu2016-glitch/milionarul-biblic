'use strict';
{
const $=s=>document.querySelector(s),app=$('#app'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ls={get(k,d){try{return JSON.parse(localStorage.getItem('mil_'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('mil_'+k,JSON.stringify(v))}catch(e){}}};
const LG=['ro','de','es'];let li=ls.get('lang',0);const T=s=>{const a=s.split('|');return a[li]??a[0]};
const fmt=n=>n.toLocaleString(['ro-RO','de-DE','es-ES'][li],{useGrouping:'always'}),tal=n=>fmt(n)+' '+T((n?'de ':'')+'talanți|Talente|talentos');
const DEREF={'Joel 2:28':'Joel 3:1','Neh 4:1':'Neh 3:33'};
const ref=r=>{if(li==1)r=DEREF[r]||r;const i=r.indexOf(' ');return i<0?r:(BOOKS[r.slice(0,i)]?BOOKS[r.slice(0,i)][li]:r.slice(0,i))+(li==1?r.slice(i).replace(':',','):r.slice(i))};
const ALL=[100,200,300,500,1000,2000,4000,8000,16000,32000,64000,125000,250000,500000,1000000];
const LAD={15:ALL,10:[100,500,1000,4000,16000,32000,125000,250000,500000,1000000],5:[1000,16000,125000,500000,1000000]},SAFE={15:[4,9],10:[2,5],5:[1]};
const COL=['#c9341c','#1b6f9c','#23844c','#a3641a','#8a2f62','#4b5a12','#36413f','#6a3fa0'];
const ICO=['<path d="M2 12c5-7 12-7 16 0-4 7-11 7-16 0zM17 12l5-5v10z"/>','<path d="M2 9c5 0 6 1 8 3 0-5 3-9 8-9-1 3-1 4-1 5l4 1-4 2c-1 6-6 9-11 8l3-3C5 15 3 12 2 9z"/>','<path d="M12 1l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/>','<path d="M2 7l5 4 5-8 5 8 5-4-2 11H4zM4 20h16v2H4z"/>','<path d="M11 2h2v12h7c-1 5-4 7-8 7s-7-2-8-7h7zM14 3l6 9h-6z"/>','<path d="M5 2c-2 8 0 14 5 16v2H7v2h10v-2h-3v-2c5-2 7-8 5-16l-2 1c1 4 0 9-2 11V4h-2v11h-2V4H9v10C7 12 6 7 7 3z"/>','<path d="M12 1c4 5 7 8 7 13a7 7 0 01-14 0c0-3 2-5 3-7l2 3c1-3 2-6 2-9z"/>','<path d="M12 22C7 17 5 12 6 6c3 1 5 4 6 7 1-3 3-6 6-7 1 6-1 11-6 16zM12 11c-2-4-2-7 0-10 2 3 2 6 0 10z"/>'];
const av=(i,c='')=>`<span class="av ${c}" style="background:${COL[i]}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICO[i]}</svg></span>`;
const jico=(bg,p)=>`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="${bg}"/>${p}</svg>`;
const J={
 sling:{n:'Praștia lui David|Davids Schleuder|La honda de David',d:'Lovește ținta la momentul potrivit și cad până la două răspunsuri greșite.|Triff im richtigen Moment, dann fallen bis zu zwei falsche Antworten.|Acierta en el momento justo y caen hasta dos respuestas falsas.',i:jico('#c9341c','<path d="M12 10c4 8 6 12 10 18M36 10c-4 8-6 12-10 18" stroke="#fff1d6" stroke-width="3" fill="none"/><path d="M17 27h14l-3 9h-8z" fill="#8f5826"/><circle cx="24" cy="26" r="6" fill="#e6ded0"/>')},
 wool:{n:'Lâna lui Ghedeon|Gideons Wolle|El vellón de Gedeón',d:'Arată spre un răspuns. Lâna udă înseamnă corect, lâna uscată înseamnă greșit.|Zeig auf eine Antwort. Nasse Wolle heißt richtig, trockene heißt falsch.|Señala una respuesta. Lana mojada es correcta, lana seca es falsa.',i:jico('#1b6f9c','<path d="M12 28a6 6 0 013-10 8 8 0 0114-4 7 7 0 018 8 6 6 0 01-2 11H17a6 6 0 01-5-5z" fill="#fff"/><path d="M18 36l-2 5M25 36l-2 5M32 36l-2 5" stroke="#9fe0ff" stroke-width="3" stroke-linecap="round"/>')},
 spy:{n:'Iscoadele|Die Kundschafter|Los espías',d:'Ceilalți cercetează și votează. Cine are dreptate primește o stea, ca Iosua și Caleb.|Die anderen erkunden und stimmen ab. Wer recht hat, bekommt einen Stern, wie Josua und Kaleb.|Los demás exploran y votan. Quien acierta gana una estrella, como Josué y Caleb.',i:jico('#23844c','<path d="M8 15h32" stroke="#8f5826" stroke-width="4" stroke-linecap="round"/><g fill="#d9b8f0"><circle cx="19" cy="21" r="4"/><circle cx="27" cy="21" r="4"/><circle cx="23" cy="27" r="4"/><circle cx="31" cy="27" r="4"/><circle cx="27" cy="33" r="4"/></g>')},
 berea:{n:'Bereenii|Die Beröer|Los de Berea',d:'Primești referința. Caută repede în Biblie, ca bereenii din Fapte 17:11.|Du bekommst die Bibelstelle. Schlag schnell nach, wie die Beröer in Apg 17,11.|Recibes la cita. Búscala rápido en la Biblia, como los de Berea en Hechos 17:11.',i:jico('#a3641a','<path d="M8 13c6-2 11-1 16 2 5-3 10-4 16-2v22c-6-2-11-1-16 2-5-3-10-4-16-2z" fill="#fff1d6"/><path d="M24 15v22M12 19h8M12 24h8M28 19h8M28 24h8" stroke="#a3641a" stroke-width="2"/>')},
 jonah:{n:'A doua șansă a lui Iona|Jonas zweite Chance|La segunda oportunidad de Jonás',d:'Pornește-l înainte să răspunzi. Dacă greșești, mai ai o încercare.|Vor dem Antworten einschalten. Liegst du falsch, darfst du noch mal.|Actívalo antes de responder. Si fallas, tienes otro intento.',i:jico('#0f5059','<path d="M7 26c4-10 20-12 27-3l7-5v14l-7-4c-7 9-23 8-27-2z" fill="#9fd3dc"/><circle cx="14" cy="24" r="2" fill="#10282b"/><path d="M8 29c4 2 7 2 10 0" stroke="#10282b" stroke-width="2" fill="none"/>')},
 dove:{n:'Porumbelul lui Noe|Noahs Taube|La paloma de Noé',d:'Trimiți porumbelul și îți aduce altă întrebare.|Du schickst die Taube los, sie bringt dir eine andere Frage.|Envías la paloma y te trae otra pregunta.',i:jico('#5b7d8c','<path d="M8 20c8 0 10 2 13 5 0-9 5-15 13-15-1 5-1 7-1 9l7 2-7 3c-2 9-9 13-17 12l5-5c-7-1-11-5-13-11z" fill="#fff"/><path d="M39 22c3 2 4 5 3 9" stroke="#8fd06a" stroke-width="3" fill="none"/>')}};
const JK=Object.keys(J),PERS=['sling','wool','berea','jonah'];
let cfg=Object.assign({mode:'turn',len:15,diff:2,timer:0,jok:['sling','wool','spy','berea'],voice:false,vol:.8},ls.get('cfg',{}));
let S=null,players=ls.get('players',[]).filter(p=>!p.remote),view='home',modal=null,net=null,ipi=0,lastKey='',mine=ls.get('mine',[]),used=new Set(ls.get('used',[]));
const LET='ABCD',toast=(m,t=2600)=>{$('#toast').textContent=m;clearTimeout(toast.t);toast.t=setTimeout(()=>$('#toast').textContent='',t)};

/* ---------- reguli ---------- */
const cur=()=>S.P[S.turn],lad=()=>LAD[S.len],isAll=()=>S.mode=='all',right=()=>S.perm.indexOf(0);
const byId=id=>(S?S.P:players).find(p=>p.id===id),ctx=p=>isAll()?p:S;
const PLAN={1:[1,1,1,1,1,1,2,2,2,2,2,2,3,3,3],2:[1,1,2,2,2,2,2,2,3,3,3,3,3,3,4],3:[4,4,4,4,4,5,5,5,5,5,5,5,5,5,5]};
const tier=l=>PLAN[S.diff][S.len==15?l:Math.round(l*14/(S.len-1))];
function draw(t){const pool=[...mine,...QUESTIONS],ok=q=>!S.seen.includes(q.id),r=a=>a[Math.random()*a.length|0];
 let own=mine.filter(q=>q.tier==t&&ok(q)&&!used.has(q.id)),c=pool.filter(q=>q.tier==t&&ok(q)&&!used.has(q.id));
 if(!c.length){pool.forEach(q=>{if(q.tier==t&&ok(q))used.delete(q.id)});c=pool.filter(q=>q.tier==t&&ok(q))}
 if(!c.length)c=pool.filter(ok).sort((a,b)=>Math.abs(a.tier-t)-Math.abs(b.tier-t)).filter((q,i,a)=>Math.abs(q.tier-t)==Math.abs(a[0].tier-t));
 if(!c.length)c=pool;const q=r(own.length?own:c);S.seen.push(q.id);used.add(q.id);ls.set('used',[...used]);return q}
function setQ(){S.q=draw(tier(S.lvl));S.perm=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.random()*(i+1)|0;[S.perm[i],S.perm[j]]=[S.perm[j],S.perm[i]]}
 Object.assign(S,{hid:[],wool:{},mode2:null,second:false,sel:null,showRef:false,poll:null,help:null,n:S.n+1});
 S.P.forEach(p=>{p.ans=null;p.hid=[];p.wool={};p.mode2=null;p.second=false;p.sel=null;p.showRef=false;p.got=null;p.gain=0;p.t=0});S.bestId=null}
const clock=s=>{S.end=s?Date.now()+s*1000:0;S.left=0};
const pause=()=>{if(S.end){S.left=S.end-Date.now();S.end=0}},resume=()=>{if(S.left){S.end=Date.now()+S.left;S.left=0}};
function start(){Snd.fx('start');S={mode:cfg.mode,len:cfg.len,diff:cfg.diff,timer:cfg.mode=='all'?cfg.timer||30:cfg.timer,jok:[...cfg.jok],P:players.map(p=>({...p,rung:0,win:0,ms:0,stars:0,used:[],done:false,right:0,asked:0,best:0,fast:0,t:0,gain:0,dmg:0})),turn:0,lvl:0,seen:[],n:0,ph:'ready'};
 S.jokOk=S.mode!='all'||S.P.every(p=>p.remote);view='game';modal=null;draw_()}
function ask(){setQ();S.ph='ask';Snd.fx('show');if(isAll())nextLocal();S.t0=Date.now();clock(S.timer);if(cfg.voice)speak();draw_()}
const nextLocal=()=>{const p=S.P.find(p=>!p.remote&&p.ans==null);S.who=p?p.id:null};
let tm;const later=(f,ms)=>{clearTimeout(tm);tm=setTimeout(f,ms)};
function lock(){if(S.ph!='ask'||S.sel==null&&S.end)return;cur().t=Date.now()-S.t0;S.end=0;S.left=0;S.ph='final';S.help=null;S.mode2=null;Snd.stop();Snd.fx('final');draw_();later(reveal,WAIT)}
const WAIT=1500;
function reveal(){const p=cur(),ok=S.sel===right(),was=p.win;
 if(!ok&&S.second&&S.sel!=null){S.second=false;S.hid.push(S.sel);S.sel=null;S.ph='ask';clock(S.timer);Snd.fx('joker');toast(T('A doua șansă! Mai încearcă o dată.|Zweite Chance! Versuch es noch mal.|¡Segunda oportunidad! Inténtalo otra vez.'));return draw_()}
 S.ph='rev';S.ok=ok;Snd.fx(ok?(S.lvl==S.len-1?'win':'right'):'wrong');
 if(ok){p.rung=S.lvl+1;p.win=lad()[S.lvl]}else{const s=SAFE[S.len].filter(i=>i<p.rung).pop();p.win=s==null?0:lad()[s]}
 if(S.votes)for(const id in S.votes)if(S.votes[id]===right()){const v=byId(id);if(v)v.stars++}
 S.votes=null;p.asked++;if(ok){p.right++;if(!p.fast||p.t<p.fast)p.fast=p.t}p.gain=p.win-was;draw_()}
function next(){if(S.ph=='ready')return ask();
 if(S.ph=='rev'){if(isAll()){if(++S.lvl>=S.len)return finish();return ask()}
  if(S.ok&&S.lvl<S.len-1){S.lvl++;return ask()}return endTurn()}
 if(S.ph=='out'){S.turn++;S.lvl=0;if(S.turn>=S.P.length)return finish();S.ph='ready';draw_()}}
function endTurn(){cur().done=true;S.ph='out';S.end=0;Snd.stop();if(S.P.length==1)return finish();draw_()}
function finish(){S.ph='end';if(S.P.length>1){const h=ls.get('hall',{}),w=rank()[0];h[w.name]=(h[w.name]||0)+1;ls.set('hall',h)}S.end=0;Snd.stop();Snd.fx('win');ls.set('save',null);draw_()}
function answerAll(p,slot){if(p.ans!=null||S.ph!='ask')return;
 if(slot!==right()&&slot>=0&&p.second){p.second=false;p.hid.push(slot);p.sel=null;return draw_()}
 p.ans=slot;p.sel=null;p.t=Date.now()-S.t0;p.ms+=p.t;Snd.fx('pick');
 if(!p.remote){toast(p.name+T(' a răspuns.| hat geantwortet.| ha respondido.'),1200);nextLocal();S.t0=Date.now();if(S.who&&S.timer)clock(S.timer)}
 if(S.P.every(x=>x.ans!=null))return closeAll();draw_()}
function closeAll(){if(S.ph!='ask')return;S.end=0;S.ph='final';Snd.stop();Snd.fx('final');draw_();later(()=>{let any=0,b=null;S.P.forEach(p=>{p.got=p.ans===right();p.asked++;const was=p.win;if(p.got){any=1;p.right++;if(!p.fast||p.t<p.fast)p.fast=p.t;if(!b||p.t<b.t)b=p;p.rung++;p.win=lad()[p.rung-1]}p.gain=p.win-was});if(b&&S.P.length>1){b.best++;S.bestId=b.id}S.ph='rev';Snd.fx(any?'right':'wrong');draw_()},WAIT)}
function useJoker(k,p){const c=ctx(p);if(S.ph!='ask'||!S.jok.includes(k)||p.used.includes(k)||c.mode2||S.help||!S.jokOk||(isAll()&&(!PERS.includes(k)||p.ans!=null)))return;
 p.used.push(k);c.sel=null;Snd.fx('joker');
 if(k=='sling'||k=='wool'){c.mode2=k;if(!isAll())pause()}
 if(k=='jonah')c.second=true;
 if(k=='berea'){c.showRef=true;if(S.end&&!isAll())S.end+=60000}
 if(k=='dove'){setQ();clock(S.timer);S.t0=Date.now()}
 if(k=='spy'){pause();const o=S.P.filter(x=>x!==p);S.help={k,v:[0,0,0,0],by:{},max:o.length,loc:o.filter(x=>!x.remote).length,tap:0};
  if(!o.length){const pr=[0,.72,.55,.42,.35,.3][S.q.tier],open=[0,1,2,3].filter(i=>!S.hid.includes(i));for(let i=0;i<12;i++)S.help.v[Math.random()<pr?right():open[Math.random()*open.length|0]]++;S.help.sim=true}}
 draw_()}
function drop(c,n){const w=[0,1,2,3].filter(i=>i!==right()&&!c.hid.includes(i)).sort(()=>Math.random()-.5);c.hid.push(...w.slice(0,Math.min(n,w.length-1)));if(w.length==1&&n)return;}
function closeSpy(){const h=S.help;if(!h)return;const s=h.v.reduce((a,b)=>a+b,0);S.poll=s?h.v.map(x=>Math.round(x/s*100)):null;S.votes=h.by;S.help=null;resume();draw_()}
// o comandă de la ecranul principal (from=null) sau de la un telefon
function cmd(a,x,from){if(!S)return;const p=from?byId(from):isAll()?byId(S.who):cur();if(from&&!p)return;
 const hot=!!p&&(isAll()||!from||cur()===p),c=p?ctx(p):S;x=typeof x=='string'&&/^\d$/.test(x)?+x:x;
 if(a=='next'){if(!from||(isAll()||['ready','out'].includes(S.ph)?S.P.find(q=>q.remote&&q.on)===p||(!isAll()&&cur()===p):cur()===p))if(['ready','rev','out'].includes(S.ph))next();return}
 if(a=='vote'&&S.help&&from&&p!==cur()&&!(from in S.help.by)&&x>=0&&x<4){S.help.by[from]=x;S.help.v[x]++;Snd.fx('pick');if(S.help.v.reduce((q,w)=>q+w)>=S.help.max)return closeSpy();return draw_()}
 if(a=='tap'&&!from&&S.help&&!S.help.sim&&S.help.tap<S.help.loc){S.help.tap++;S.help.v[x]++;Snd.fx('pick');if(S.help.v.reduce((q,w)=>q+w)>=S.help.max)return closeSpy();return draw_()}
 if(a=='spyok'&&!from)return closeSpy();
 if(a=='skip'&&!from&&isAll()&&S.ph=='ask'){S.P.forEach(q=>{if(q.ans==null)q.ans=-1});return closeAll()}
 if(!hot||S.ph!='ask'||(isAll()&&p.ans!=null))return;
 if(a=='pick'&&x>=0&&x<4&&!S.help){if(c.hid.includes(x))return;
  if(c.mode2=='wool'){c.mode2=null;if(!isAll())resume();const ok=x===right();c.wool[x]=ok;if(!ok)c.hid.push(x);Snd.fx(ok?'right':'throw');const m=ok?T('Lâna este udă: răspunsul e corect!|Die Wolle ist nass: Die Antwort stimmt!|La lana está mojada: ¡es correcta!'):T('Lâna este uscată: răspunsul e greșit.|Die Wolle ist trocken: Die Antwort ist falsch.|La lana está seca: es falsa.');if(from)Net.push(p.id,{toast:m});if(!from||!isAll())toast(m,3500);return draw_()}
  if(c.mode2)return;if(isAll()&&!from){return answerAll(p,x)}c.sel=x;Snd.fx('pick');return draw_()}
 if(a=='lock'&&c.sel!=null&&!c.mode2){return isAll()?answerAll(p,c.sel):lock()}
 if(a=='joker')return useJoker(x,p);
 if(a=='throw'&&c.mode2=='sling'&&x>=0&&x<=2){c.mode2=null;if(!isAll())resume();drop(c,x);Snd.fx('throw');const m=[T('Pe lângă! Goliat râde.|Daneben! Goliat lacht.|¡Fallaste! Goliat se ríe.'),T('Un răspuns greșit a căzut.|Eine falsche Antwort ist gefallen.|Cayó una respuesta falsa.'),T('Drept în frunte! Cad două răspunsuri.|Mitten auf die Stirn! Zwei Antworten fallen.|¡En plena frente! Caen dos respuestas.')][x];if(from)Net.push(p.id,{toast:m});if(!from||!isAll())toast(m);return draw_()}
 if(a=='stop'&&!isAll()&&!S.help&&!c.mode2){Snd.fx('right');return endTurn()}}
function speak(){try{const v=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith(LG[li]));if(!v)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(S.q.q[li]+'. '+S.perm.map((k,i)=>LET[i]+': '+S.q.a[li][k]).join('. '));u.voice=v;u.lang=v.lang;speechSynthesis.speak(u)}catch(e){}}
let lastS=-1;setInterval(()=>{const e=S&&S.end||PV&&PV.end;if(!e)return;const s=Math.max(0,Math.ceil((e-Date.now())/1000)),el=$('.clock');if(el){el.textContent=s;el.classList.toggle('low',s<=5)}
 if(!PV&&s<=5&&s!==lastS&&s>0)Snd.fx('tick');lastS=s;
 if(S&&s<=0&&S.ph=='ask'){S.end=0;if(isAll()){S.P.forEach(p=>{if(p.ans==null)p.ans=-1});closeAll()}else{S.second=false;S.help=null;S.mode2=null;S.sel=null;toast(T('Timpul a expirat!|Zeit abgelaufen!|¡Se acabó el tiempo!'));lock()}}},200);

/* ---------- ecrane ---------- */
const b=(a,x,t,c='btn',o='')=>`<button type="button" class="${c}" data-a="${a}" data-x="${esc(x)}" ${o}>${t}</button>`;
const top=(l='',m='')=>`<div class="top${view=='game'?' ing':''}"><b>${l}</b>${m}${b('mute','',cfg.vol?T('Sunet|Ton|Sonido'):T('Fără sunet|Stumm|Sin sonido'),'',`aria-pressed="${!!cfg.vol}"`)}${LG.map((g,i)=>b('lang',i,g.toUpperCase(),'',`aria-pressed="${li==i}"`)).join('')}</div>`;
const seg=(k,o)=>`<div class="seg">${o.map(([v,t])=>b('cfg',k+':'+v,T(t),'',`aria-pressed="${String(cfg[k])==v}"`)).join('')}</div>`;
function qa(q,perm,c,o={}){const r=o.right;return `<div class="q ${o.anim||''}${q.q[li].length>95?' lng':''}"><span>${esc(q.q[li]).replace(/\S+-\S+/g,'<span style="white-space:nowrap">$&</span>')}</span>${c.showRef||r!=null?`<small>${esc(q.book&&r==null?T('Capitolul și versetul|Kapitel und Vers|Capítulo y versículo')+': '+ref(q.ref).replace(/^.* /,''):ref(q.ref||''))}</small>`:''}</div>
 <div class="ans">${perm.map((k,i)=>{const gone=c.hid.includes(i)&&r!==i;let cl=gone?'gone':r===i?'ok':r!=null&&c.sel===i?'no':c.sel===i?'sel'+(o.fin?' pulse':''):'';
 return `<button class="${cl}" data-a="${o.act||'pick'}" data-x="${i}" ${o.off||gone?'disabled':''}><b>${LET[i]}</b><span>${esc(q.a[li][k])}</span><span class="r">${c.wool&&c.wool[i]?T('udă|nass|mojada'):''}${o.poll?o.poll[i]+' %':''}${o.marks?o.marks(i):''}</span></button>`}).join('')}</div>`}
const jbar=(p,c,all)=>S0().jok.filter(k=>!all||PERS.includes(k)).map(k=>b('joker',k,J[k].i+`<span>${T(J[k].n)}</span>`,'joker'+(p.used.includes(k)?' used':''),p.used.includes(k)||c.mode2?'disabled':`title="${esc(T(J[k].d))}"`)).join('');
const S0=()=>PV||S;
const scene=()=>view!='game'||!S?0:S.ph=='end'?14:S.ph=='ready'?0:Math.round(S.lvl*14/(S.len-1));
const slingUI=()=>`<div class="over"><div class="sheet"><h2>${T(J.sling.n)}</h2><p>${T('Aruncă atunci când piatra este în zona verde. Verde: cad două răspunsuri. Galben: cade unul.|Wirf, wenn der Stein im grünen Bereich ist. Grün: zwei Antworten fallen. Gelb: eine.|Lanza cuando la piedra esté en la zona verde. Verde: caen dos respuestas. Amarillo: una.')}</p><div class="track"><i id="stone"></i></div>${b('sling','',T('Aruncă!|Werfen!|¡Lanza!'),'btn xl')}</div></div>`;
const stone=()=>{const t=performance.now()/1000;return .5+.47*Math.sin(t*4.4)};
(function mv(){const s=$('#stone');if(s)s.style.left=stone()*100+'%';requestAnimationFrame(mv)})();
const ladder=()=>`<ol class="lad" reversed>${lad().map((v,i)=>{const cl=isAll()?'':S.ph!='end'&&i==S.lvl&&!(S.ph=='rev'&&S.ok)?'cur':i<cur()?.rung?'done':SAFE[S.len].includes(i)?'safe':'';
 return `<li class="${cl}"><i>${i+1}</i>${isAll()?S.P.filter(p=>p.rung==i+1).map(p=>av(p.av,'s')).join(''):''}<span class="v">${fmt(v)}</span></li>`}).reverse().join('')}</ol>`;
const mini=()=>`<div class="mini">${isAll()?`${T('Întrebarea|Frage|Pregunta')} ${S.lvl+1}/${S.len}`:`${T('Întrebarea|Frage|Pregunta')} ${S.lvl+1}/${S.len}: ${tal(lad()[S.lvl])}`}</div>`;
const rank=()=>[...S.P].sort((a,c)=>c.win-a.win||c.best-a.best||c.stars-a.stars||a.ms-c.ms);
const sec=t=>(t/1000).toFixed(1).replace('.',',')+' s';
// punctajul: mereu vizibil sus, tabelul complet la atingere
const chips=()=>`<button type="button" class="chips" data-a="modal" data-x="score" aria-label="${T('Punctaj|Punktestand|Puntuación')}">${(isAll()?rank():S.P).map(p=>{const live=S.ph=='rev'&&(isAll()||p===cur());return `<span class="chip${!isAll()&&p===cur()?' now':''}${live?isAll()?p.got?' good':' bad':S.ok?' good':' bad':''}">${av(p.av,'s')}<span><small>${esc(p.name)}</small><b>${fmt(p.win)}${live&&p.gain>0?` <i>+${fmt(p.gain)}</i>`:''}</b></span></span>`}).join('')}</button>`;
const table=()=>{const h=ls.get('hall',{});return `<table class="tab"><thead><tr><th></th><th>${T('Jucător|Spieler|Jugador')}</th><th>${T('Talanți|Talente|Talentos')}</th><th>${T('Corecte|Richtig|Aciertos')}</th>${isAll()?`<th>${T('Runde câștigate|Rundensiege|Rondas ganadas')}</th>`:''}<th>${T('Cel mai rapid|Schnellste|Más rápida')}</th><th>${T('Victorii|Siege|Victorias')}</th></tr></thead><tbody>${rank().map((p,i)=>`<tr><td>${i+1}</td><td>${av(p.av,'s')} ${esc(p.name)}</td><td><b>${fmt(p.win)}</b></td><td>${p.right}/${p.asked}</td>${isAll()?`<td>${p.best}</td>`:''}<td>${p.fast?sec(p.fast):'–'}</td><td>${h[p.name]||0}</td></tr>`).join('')}</tbody></table>`};
const awards=()=>{const top1=(k,t)=>{const v=Math.max(...S.P.map(k));if(!(v>0))return'';const w=S.P.filter(p=>k(p)===v);return `<span class="award"><small>${T(t)}</small>${w.map(p=>av(p.av,'s')+' '+esc(p.name)).join(', ')}</span>`};
 return `<div class="awards">${isAll()?top1(p=>p.best,'Cele mai multe runde câștigate|Meiste Rundensiege|Más rondas ganadas'):''}${top1(p=>p.right,'Cele mai multe răspunsuri corecte|Meiste richtige Antworten|Más aciertos')}${top1(p=>p.fast?1e6/p.fast:0,'Cel mai rapid răspuns corect|Schnellste richtige Antwort|Acierto más rápido')}</div>`};
function gameHTML(an){const all=isAll(),p=all?byId(S.who):cur();
 if(S.ph=='ready')return `<div class="mid ${an}">${all?`<div class="row">${S.P.map(p=>av(p.av)).join('')}</div><h1>${T('Toți pe scară!|Alle auf die Leiter!|¡Todos a la escalera!')}</h1><p>${T('Fiecare răspunde la aceeași întrebare. Cine știe, urcă o treaptă.|Alle beantworten dieselbe Frage. Wer es weiß, steigt eine Sprosse hoch.|Todos responden la misma pregunta. Quien acierta sube un peldaño.')}</p>`:`${av(p.av,'l')}<h1>${esc(p.name)}</h1><p>${T('Este rândul tău să urci scara. Ești gata?|Du bist dran mit der Leiter. Bereit?|Te toca subir la escalera. ¿Preparado?')}</p>`}${b('next','',T('Începe|Los geht’s|Empezar'),'btn xl')}</div>`;
 if(S.ph=='out')return `<div class="mid ${an}">${av(p.av,'l')}<h1>${tal(p.win)}</h1><p>${p.rung==S.len?esc(p.name)+' '+T('a ajuns în vârful scării!|hat die Spitze der Leiter erreicht!|¡ha llegado a lo alto de la escalera!'):esc(p.name)+'. '+T('Trepte urcate|Geschaffte Sprossen|Peldaños subidos')+': '+p.rung}</p>${S.P.length>1?`<div class="sheet stand">${table()}</div>`:''}${b('next','',S.turn+1<S.P.length?T('Urmează|Als Nächstes|Sigue')+' '+esc(S.P[S.turn+1].name):T('Clasament|Rangliste|Clasificación'),'btn xl')}</div>`;
 if(S.ph=='end'){const w=rank()[0];return `<div class="mid ${an}">${av(w.av,'l')}<h1>${w.win==1e6?T('Avem un milionar!|Wir haben einen Millionär!|¡Tenemos un millonario!'):S.P.length>1?esc(w.name)+T(' câștigă!| gewinnt!| gana!'):tal(w.win)}</h1>${S.P.length>1?awards()+`<div class="sheet stand">${table()}</div>`:''}<div class="row">${b('again','',T('Încă o dată|Noch mal|Otra vez'),'btn xl')}${b('setup','',T('Jucători și reguli|Spieler und Regeln|Jugadores y reglas'),'btn alt xl')}</div></div>`}
 const rev=S.ph=='rev',fin=S.ph=='final',c=all?{hid:[],sel:null,wool:{},showRef:false}:S,o={anim:an,fin,right:rev?right():null,off:S.ph!='ask'||all&&!p,poll:S.poll};
 if(all&&rev)o.marks=i=>S.P.filter(q=>q.ans===i).map(q=>av(q.av,'s')).join('');
 const wait=all?S.P.filter(q=>q.ans==null):[];
 let bar='';
 if(S.ph=='ask'){if(all)bar=`<div class="row" style="color:var(--cream)">${wait.map(q=>av(q.av,'s')).join('')}<span>${T('mai au de răspuns|fehlen noch|faltan por responder')}</span></div><span class="sp"></span>${b('skip','',T('Încheie runda|Runde beenden|Cerrar ronda'),'btn alt')}`;
  else bar=jbar(p,S)+'<span class="sp"></span>'+(S.sel!=null?b('lock','',T('Răspuns final|Endgültige Antwort|Respuesta final')):p.rung?b('stop','',T('Mă opresc cu|Aufhören mit|Me planto con')+' '+fmt(lad()[p.rung-1]),'btn alt'):'')}
 if(rev)bar=`<span class="msg">${all?S.P.filter(q=>q.got).length+' '+T('din|von|de')+' '+S.P.length+' '+T('au știut|wussten es|acertaron')+(S.bestId?'. '+T('Cel mai bun al rundei|Rundenbester|Mejor de la ronda')+': '+esc(byId(S.bestId).name)+' ('+sec(byId(S.bestId).t)+')':''):S.ok?T('Corect!|Richtig!|¡Correcto!')+' '+tal(p.win):T('Greșit. Rămâi cu|Falsch. Dir bleiben|Incorrecto. Te quedas con')+' '+tal(p.win)}</span><span class="sp"></span>${b('next','',T('Mai departe|Weiter|Continuar'))}`;
 let ov='';if(S.help){const h=S.help,sum=h.v.reduce((a,b)=>a+b,0),res=h.sim;ov=`<div class="over"><div class="sheet"><h2>${T(J.spy.n)}</h2><p>${res?T('Cele douăsprezece iscoade s-au întors. Dar atenție: nu toate au dreptate.|Die zwölf Kundschafter sind zurück. Aber Achtung: Nicht alle haben recht.|Los doce espías han vuelto. Pero cuidado: no todos tienen razón.'):h.loc?T('Fiecare dintre ceilalți apasă o dată pe litera lui. Telefoanele votează singure.|Jeder andere tippt einmal auf seinen Buchstaben. Handys stimmen selbst ab.|Cada uno de los demás pulsa una vez su letra. Los móviles votan solos.'):T('Votați acum pe telefoane!|Stimmt jetzt auf euren Handys ab!|¡Votad ahora en los móviles!')}</p><div class="votes">${[0,1,2,3].map(i=>S.hid.includes(i)?'<span></span>':`<div class="v">${res?h.v[i]:''}<br>${b('tap',i,LET[i],'',res||h.tap>=h.loc?'disabled':'')}</div>`).join('')}</div><p>${sum}/${res?12:h.max}</p>${b('spyok','',T('Gata|Fertig|Listo'))}</div></div>`}
 if(!all&&S.mode2=='sling')ov=slingUI();
 const label=p?`${av(p.av)}<span>${esc(p.name)}${all?': '+T('alege răspunsul|wähl deine Antwort|elige tu respuesta'):S.mode2=='wool'?': '+T('atinge răspunsul pe care îl verifici|tippe die Antwort an, die du prüfen willst|toca la respuesta que quieres comprobar'):S.second?': '+T('a doua șansă este pornită|zweite Chance ist aktiv|segunda oportunidad activada'):''}</span>`:`<span>${S.ph=='ask'?T('Răspundeți pe telefoane|Antwortet auf euren Handys|Responded en los móviles'):''}</span>`;
 return `<div class="game"><div class="stage"><div class="gap"></div>${mini()}<div class="who">${label}${S.end||S.left?`<span class="clock">${Math.ceil((S.end?S.end-Date.now():S.left)/1000)}</span>`:''}</div>${qa(S.q,S.perm,c,o)}<div class="bar">${bar}</div></div>${ladder()}</div>${ov}`}
const SUB='O călătorie prin Biblie, întrebare cu întrebare. Pentru 1 până la 8 jucători.|Eine Reise durch die Bibel, Frage für Frage. Für 1 bis 8 Spieler.|Un viaje por la Biblia, pregunta a pregunta. Para 1 a 8 jugadores.';
function story(){const d=SCENES.day(),c=$('#cap');if(!c)return;const t=T(d||SUB);if(c.textContent!==t){c.textContent=t;c.className='';void c.offsetWidth;c.className='in'}}
setInterval(()=>{if(!PHONE&&view!='game')story()},300);
function setupHTML(){const url=net&&net.urls[ipi];let qr='';if(url){const q=qrcode(0,'M');q.addData(url);q.make();qr=q.createSvgTag({cellSize:4,margin:0,scalable:true})}
 const L=cfg.jok;return `<div class="setup"><section class="sheet"><h2>${T('Cine joacă?|Wer spielt mit?|¿Quién juega?')}</h2>
 <form id="add" class="row" style="flex-wrap:nowrap"><input id="nm" maxlength="16" autocomplete="off" placeholder="${T('Numele jucătorului|Name des Spielers|Nombre del jugador')}" aria-label="${T('Nume|Name|Nombre')}" ${players.length>7?'disabled':''}><button class="btn" ${players.length>7?'disabled':''}>${T('Adaugă|Dazu|Añadir')}</button></form>
 <ul class="ppl">${players.map((p,i)=>`<li>${b('av',i,av(p.av),'',`style="padding:0" aria-label="${T('Schimbă simbolul|Symbol ändern|Cambiar símbolo')}"`)}${esc(p.name)}<small>${p.remote?(p.on?T('pe telefon|am Handy|en el móvil'):T('telefon deconectat|Handy getrennt|móvil desconectado')):''}</small>${b('rm',i,T('Scoate|Weg|Quitar'),'lnk')}</li>`).join('')}</ul>
 <p class="hint">${players.length}/8 ${T('jucători. Atinge simbolul ca să-l schimbi.|Spieler. Tippe aufs Symbol, um es zu ändern.|jugadores. Toca el símbolo para cambiarlo.')}</p>
 ${url?`<div class="qr"><div>${qr}</div><div><p>${WEB?T('Scanează cu telefonul. Aveți nevoie de internet.|Mit dem Handy scannen. Dafür braucht ihr Internet.|Escanea con el móvil. Necesitáis internet.'):T('Scanează cu telefonul. Trebuie să fiți în aceeași rețea Wi-Fi.|Mit dem Handy scannen. Ihr müsst im selben WLAN sein.|Escanea con el móvil. Tenéis que estar en la misma red wifi.')}</p><strong>${esc(url)}</strong>${net.urls.length>1?b('ip','',T('Nu merge? Altă adresă|Geht nicht? Andere Adresse|¿No va? Otra dirección'),'lnk'):''}</div></div>`:`<p class="hint" style="border-top:2px solid var(--line);padding-top:14px;margin-top:16px">${WEB?T('Fără internet jucați toți pe acest ecran. Codul QR apare imediat ce există conexiune.|Ohne Internet spielt ihr alle an diesem Bildschirm. Der QR-Code erscheint, sobald eine Verbindung da ist.|Sin internet jugáis todos en esta pantalla. El código QR aparece en cuanto haya conexión.'):net?T('Pentru codul QR, conectează acest dispozitiv la Wi-Fi sau pornește hotspotul.|Für den QR-Code dieses Gerät mit dem WLAN verbinden oder den Hotspot einschalten.|Para el código QR, conecta este dispositivo a la wifi o activa el punto de acceso.'):T('Aici jucați toți pe un singur ecran. Codul QR pentru telefoane apare în aplicația pentru PC și Android.|Hier spielt ihr alle an einem Bildschirm. Der QR-Code für Handys erscheint in der App für PC und Android.|Aquí jugáis todos en una pantalla. El código QR para móviles sale en la app para PC y Android.')}</p>`}
 </section><section class="sheet"><h2>${T('Cum jucăm?|Wie spielen wir?|¿Cómo jugamos?')}</h2>
 ${seg('mode',[['turn','Pe rând|Nacheinander|Por turnos'],['all','Toți odată|Alle gleichzeitig|Todos a la vez']])}<p class="hint">${cfg.mode=='all'?T('Toți răspund la aceeași întrebare. Bun pentru grupuri mari.|Alle beantworten dieselbe Frage. Gut für große Runden.|Todos responden la misma pregunta. Ideal para grupos grandes.'):T('Unul urcă scara, ceilalți îl ajută ca iscoade.|Einer steigt die Leiter hoch, die anderen helfen als Kundschafter.|Uno sube la escalera y los demás ayudan como espías.')}</p>
 <h3>${T('Dificultate|Schwierigkeit|Dificultad')}</h3>${seg('diff',[['1','Ușor|Leicht|Fácil'],['2','Mediu|Mittel|Medio'],['3','Greu|Schwer|Difícil']])}
 <h3>${T('Întrebări|Fragen|Preguntas')}</h3>${seg('len',[['5','5'],['10','10'],['15','15']])}
 <h3>${T('Timp pe întrebare|Zeit pro Frage|Tiempo por pregunta')}</h3>${seg('timer',[['0',cfg.mode=='all'?'30 s':'Fără limită|Ohne|Sin límite'],...(cfg.mode=='all'?[]:[['30','30 s']]),['60','60 s'],['90','90 s']])}
 <h3>${T('Alege patru jokeri|Wählt vier Joker|Elegid cuatro comodines')} (${L.length}/4)</h3><div class="jk">${JK.map(k=>b('jok',k,`${J[k].i}<b>${T(J[k].n)}</b><small>${T(J[k].d)}</small>`,'',`aria-pressed="${L.includes(k)}"`)).join('')}</div>
 ${cfg.mode=='all'?`<p class="hint">${T('Când răspund toți odată, jokerii merg doar dacă fiecare are telefon, fără iscoade și porumbel.|Wenn alle gleichzeitig antworten, gehen Joker nur, wenn jeder ein Handy hat, und ohne Kundschafter und Taube.|Cuando todos responden a la vez, los comodines solo funcionan si cada uno tiene móvil, y sin espías ni paloma.')}</p>`:''}
 <div class="row" style="margin-top:22px;align-items:center">${b('start','',T('Începe jocul|Spiel starten|Empezar'),'btn xl',players.length&&L.length==4?'':'disabled')}${b('home','',T('Înapoi|Zurück|Atrás'),'lnk')}</div></section></div>`}
const SL=[['start','Început|Start|Inicio'],['show','Întrebare nouă|Neue Frage|Pregunta nueva'],['bed','Muzică de fundal|Hintergrundmusik|Música de fondo'],['final','Răspuns final|Endgültige Antwort|Respuesta final'],['right','Corect|Richtig|Correcto'],['wrong','Greșit|Falsch|Incorrecto'],['win','Câștigător|Gewinner|Ganador']];
let bip=null;const SOLO=matchMedia('(display-mode: standalone)').matches||navigator.standalone;addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e});
const MOD={
 score:()=>S?`<h2>${T('Punctaj|Punktestand|Puntuación')}</h2><div style="overflow-x:auto">${table()}</div>${Object.keys(ls.get('hall',{})).length?b('hall0','',T('Șterge victoriile|Siege zurücksetzen|Borrar victorias'),'lnk'):''}`:'',
 inst:()=>`<h2>${T('Instalează aplicația|App installieren|Instalar app')}</h2><p><b>iPhone, iPad:</b> ${T('deschide pagina în Safari, atinge Partajare, apoi „Adaugă la ecranul principal”.|Öffne die Seite in Safari, tippe auf Teilen und dann auf „Zum Home-Bildschirm“.|abre la página en Safari, toca Compartir y luego «Añadir a pantalla de inicio».')}</p>${/Android/.test(navigator.userAgent)?`<a class="btn" style="text-align:center;text-decoration:none;border-radius:10px" href="milionarul-biblic.apk" download>${T('Descarcă aplicația pentru Android|App für Android herunterladen|Descargar la app para Android')}</a>`:''}<p><b>Android, PC:</b> ${T('deschide meniul browserului și alege „Instalează aplicația”.|Öffne das Browser-Menü und wähle „App installieren“.|abre el menú del navegador y elige «Instalar aplicación».')}</p><p>${T('După aceea pornește și fără internet.|Danach startet das Spiel auch ohne Internet.|Después arranca también sin internet.')}</p>`,
 help:()=>`<h2>${T('Cum se joacă|So geht’s|Cómo se juega')}</h2><p>${T('Urci scara lui Iacov (Geneza 28:12) treaptă cu treaptă, până la un milion de talanți. Alegi un răspuns, apoi îl confirmi ca răspuns final.|Du steigst die Jakobsleiter (1. Mose 28,12) Sprosse für Sprosse hoch, bis zu einer Million Talente. Antwort wählen, dann endgültig bestätigen.|Subes la escalera de Jacob (Génesis 28:12) peldaño a peldaño hasta un millón de talentos. Elige una respuesta y confírmala.')}</p><p>${T('Treptele deschise la culoare sunt sigure: dacă greșești mai sus, rămâi cu acei talanți.|Die hellen Sprossen sind sicher: Wenn du weiter oben falsch liegst, behältst du diese Talente.|Los peldaños claros son seguros: si fallas más arriba, conservas esos talentos.')}</p>${JK.map(k=>`<div style="display:flex;gap:12px;align-items:center"><span class="joker" style="padding:0;background:none">${J[k].i}</span><p><b>${T(J[k].n)}.</b> ${T(J[k].d)}</p></div>`).join('')}`,
 snd:()=>`<h2>${T('Sunete|Sounds|Sonidos')}</h2><p>${T('Poți pune propriile fișiere audio. Rămân doar pe acest dispozitiv.|Du kannst eigene Audiodateien einsetzen. Sie bleiben nur auf diesem Gerät.|Puedes usar tus propios audios. Se quedan solo en este dispositivo.')}</p>${SL.map(([k,n])=>`<div class="row" style="align-items:center"><b style="flex:1 1 150px">${T(n)}</b><span style="overflow-wrap:anywhere">${Snd.own[k]?esc(Snd.own[k].name):''}</span>${k=='bed'?'':b('play',k,T('Ascultă|Anhören|Escuchar'),'lnk')}<label class="btn alt" style="border-radius:10px;cursor:pointer">${T('Alege fișier|Datei wählen|Elegir archivo')}<input type="file" accept="audio/*" data-s="${k}" hidden></label>${Snd.own[k]?b('unsnd',k,T('Șterge|Löschen|Borrar'),'lnk'):''}</div>`).join('')}<label class="row" style="align-items:center"><input type="checkbox" id="voice" style="width:26px;min-height:26px" ${cfg.voice?'checked':''}> ${T('Citește întrebările cu voce (dacă dispozitivul are o voce potrivită)|Fragen vorlesen (wenn das Gerät eine passende Stimme hat)|Leer las preguntas en voz alta (si el dispositivo tiene una voz adecuada)')}</label>`,
 mine:()=>`<h2>${T('Întrebările noastre|Eigene Fragen|Nuestras preguntas')}</h2><form id="qf" style="display:grid;gap:8px"><input id="q0" required maxlength="160" placeholder="${T('Întrebarea|Frage|Pregunta')}" aria-label="${T('Întrebarea|Frage|Pregunta')}"><input id="a0" required maxlength="60" placeholder="${T('Răspunsul corect|Richtige Antwort|Respuesta correcta')}" aria-label="${T('Răspunsul corect|Richtige Antwort|Respuesta correcta')}">${[1,2,3].map(i=>`<input id="a${i}" required maxlength="60" placeholder="${T('Răspuns greșit|Falsche Antwort|Respuesta falsa')} ${i}" aria-label="${T('Răspuns greșit|Falsche Antwort|Respuesta falsa')} ${i}">`).join('')}<input id="rf" maxlength="40" placeholder="${T('Referința biblică, de ex. Luca 2:7|Bibelstelle, z. B. Lukas 2,7|Cita bíblica, p. ej. Lucas 2:7')}" aria-label="${T('Referința|Bibelstelle|Cita')}"><select id="tr" aria-label="${T('Dificultate|Schwierigkeit|Dificultad')}">${['Ușor|Leicht|Fácil','Mediu|Mittel|Medio','Greu|Schwer|Difícil','Foarte greu|Sehr schwer|Muy difícil','Expert|Experte|Experto'].map((x,i)=>`<option value="${i+1}">${T(x)}</option>`).join('')}</select><button class="btn">${T('Adaugă întrebarea|Frage hinzufügen|Añadir pregunta')}</button></form><p>${T('Întrebările voastre apar primele în joc.|Eure Fragen kommen im Spiel zuerst dran.|Vuestras preguntas salen primero en el juego.')}</p><ul class="ppl">${mine.map((q,i)=>`<li>${esc(q.q[0])}<small></small>${b('delq',i,T('Șterge|Löschen|Borrar'),'lnk')}</li>`).join('')}</ul>`};
function draw_(){if(PHONE)return phone();const key=view+(S?(['ask','final','rev'].includes(S.ph)?'q'+S.n:S.ph+S.turn):''),an=key!==lastKey?'in':'';lastKey=key;
 const foc=document.activeElement?.id,val=$('#nm')?.value,sc=$('.over .sheet')?.scrollTop;
 app.innerHTML=(view=='home'?top()+`<div class="home"><div><h1>${T('Milionarul Biblic|Der Bibel-Millionär|El Millonario Bíblico')}</h1><p id="cap"></p></div><div><div class="row">${ls.get('save')?b('resume','',T('Continuă jocul|Weiterspielen|Continuar'),'btn xl'):''}${b('setup','',T('Joc nou|Neues Spiel|Juego nuevo'),'btn xl'+(ls.get('save')?' alt':''))}</div><div class="row">${b('modal','help',T('Cum se joacă|So geht’s|Cómo se juega'),'btn alt')}${b('modal','mine',T('Întrebările noastre|Eigene Fragen|Nuestras preguntas'),'btn alt')}${b('modal','snd',T('Sunete|Sounds|Sonidos'),'btn alt')}${WEB&&!SOLO?b('install','',T('Instalează aplicația|App installieren|Instalar app'),'btn alt'):''}${b('replay','',T('Creația din nou|Schöpfung noch mal|Ver la creación'),'btn alt')}</div></div></div>`
 :view=='setup'?top(T('Milionarul Biblic|Der Bibel-Millionär|El Millonario Bíblico'))+setupHTML():top(b('home','',T('Meniu|Menü|Menú'),''),S.ph=='end'?'':chips())+gameHTML(an))
 +(modal?`<div class="over"><div class="sheet">${MOD[modal]()}${b('modal','',T('Închide|Schließen|Cerrar'))}</div></div>`:'');
 $('#sky').style.display='none';if(an)scrollTo(0,0);
 if(foc&&$('#'+foc)){if(foc=='nm'&&val)$('#nm').value=val;$('#'+foc).focus()}if(sc&&$('.over .sheet'))$('.over .sheet').scrollTop=sc;
 SCENES.show(scene(),view!='game',view=='game'&&['ready','out','end'].includes(S.ph));story();if(view!='game'||['ready','ask','out'].includes(S.ph))Snd.bed();else Snd.stop();
 if(view=='game'&&S.ph!='end')ls.set('save',S);Net.sync()}
function resumeGame(d){S=d;players=S.P.map(p=>({id:p.id,name:p.name,av:p.av,remote:p.remote,on:p.on}));view='game';if(S.end){const l=S.end-Date.now();if(l<5000)S.end=Date.now()+20000}if(S.ph=='final'){if(isAll()){S.ph='ask';closeAll()}else later(reveal,1200)}draw_()}
const freeAv=()=>[0,1,2,3,4,5,6,7].find(i=>!players.some(p=>p.av==i))??0,savePl=()=>ls.set('players',players);

/* ---------- telefoane, prin programul de pe PC ---------- */
const WEB=!!window.Peer,CODE=WEB&&(location.hash.match(/^#([A-Z]{4})$/)||[])[1],PHONE=location.pathname=='/j'||!!CODE;let PV=null,me={id:ls.get('id')||Math.random().toString(36).slice(2,12),name:ls.get('name',''),av:ls.get('av',0),in:false};
const post=(u,o)=>fetch(u,{method:'POST',body:JSON.stringify(o)}).catch(()=>{});
const conns=new Map(),PO=window.PEER_OPTS||{},newCode=()=>Array.from({length:4},()=>'ABCDEFGHJKLMNPRSTUVWXYZ'[Math.random()*23|0]).join('');let link=null,onEv=()=>{};
const Net={push(id,o){if(WEB){const c=conns.get(id);try{c&&c.open&&c.send(o)}catch(e){}}else if(net)post('/api/p?to='+id,o)},
 say(o){if(WEB){try{link&&link.open&&link.send(o)}catch(e){}}else post('/api/s?id='+me.id,o)},
 sync(){if(!net)return;players.filter(p=>p.remote).forEach(p=>this.push(p.id,this.view(p.id)))},
 view(id){const p=byId(id);if(!p||view!='game'||!S)return{ph:'wait',you:p&&{name:p.name,av:p.av}};
  const all=isAll(),hot=all||cur()===p,c=ctx(p),rev=S.ph=='rev',vote=S.help&&!S.help.sim&&!hot&&!(id in S.help.by);
  const role=S.ph=='ask'?(all?(p.ans==null?'hot':'done'):hot?'hot':vote?'vote':'see'):'see';
  return{ph:S.ph,role,all,you:{name:p.name,av:p.av,win:p.win,rung:p.rung,used:p.used,stars:p.stars,gain:p.gain},best:S.bestId?{name:byId(S.bestId).name,t:byId(S.bestId).t,me:S.bestId===id}:null,n:S.P.length,jok:S.jokOk?S.jok:[],q:S.q,perm:S.perm,c:{hid:all||hot||vote?c.hid:S.hid,wool:c.wool,sel:rev&&all?p.ans:all&&p.ans!=null?p.ans:hot||rev||S.ph=='final'?c.sel:null,showRef:c.showRef,mode2:hot?c.mode2:null,second:hot&&c.second},
   right:rev?right():null,ok:all?p.got:S.ok,who:all?'':cur()?.name,lvl:S.lvl,len:S.len,stop:!all&&hot&&p.rung?lad()[p.rung-1]:0,help:!!S.help,left:S.end?S.end-Date.now():0,
   next:['ready','rev','out'].includes(S.ph)&&(!all&&cur()===p||(all||S.ph!='rev')&&S.P.find(q=>q.remote&&q.on)===p),place:rank().indexOf(p)+1}},
 async urls(){if(!net||WEB)return;try{const n=await(await fetch('/api/info')).json();if(JSON.stringify(n.urls)!=JSON.stringify(net.urls)){net=n;ipi=0;if(view=='setup')draw_()}}catch(e){}},
 async host(){if(!WEB)try{const r=await fetch('/api/info');if(!r.ok||!/json/.test(r.headers.get('content-type')||''))return;net=await r.json()}catch(e){return}
  onEv=d=>{const p=byId(d.id),pl=players.find(x=>x.id===d.id);
   if(d.t=='off'||d.t=='on'){for(const x of[p,pl])if(x)x.on=d.t=='on';if(d.t=='on')return Net.push(d.id,Net.view(d.id));if(view=='setup')draw_();return}
   const m=d.m||{};if(m.a=='join'){if(p){p.on=true;if(pl)pl.on=true;if(view!='game'){pl.name=String(m.name).slice(0,16)||pl.name;draw_()}else Net.push(d.id,Net.view(d.id));return}
     if(view=='game'&&S.ph!='end')return Net.push(d.id,{ph:'busy'});if(players.length>7)return Net.push(d.id,{ph:'full'});
     let a=+m.av;if(!(a>=0&&a<8)||players.some(x=>x.av==a))a=freeAv();players.push({id:d.id,name:String(m.name||'').trim().slice(0,16)||'?',av:a,remote:true,on:true});Snd.fx('join');if(view=='home')view='setup';return draw_()}
   if(m.a=='get')return Net.push(d.id,Net.view(d.id));
   if(view=='game')cmd(m.a,m.x,d.id)};
  if(WEB)return this.hostWeb();
  const es=new EventSource('/api/e?id=host');es.onmessage=e=>onEv(JSON.parse(e.data));draw_()},
 // versiunea web: telefoanele se leagă direct de gazdă (WebRTC)
 hostWeb(tries=0){let code=ls.get('code')||newCode();ls.set('code',code);const pr=new Peer('milbiblic-'+code,PO);
  pr.on('open',()=>{tries=0;net={urls:[location.origin+location.pathname+'#'+code]};if(view=='setup')draw_()});
  pr.on('disconnected',()=>setTimeout(()=>{if(!pr.destroyed)try{pr.reconnect()}catch(e){}},2000));
  pr.on('error',e=>{if(!['unavailable-id','network','server-error','socket-error','socket-closed'].includes(e.type)||pr.open)return;pr.destroy();if(e.type=='unavailable-id'&&tries>4&&view!='game')ls.set('code',null);setTimeout(()=>Net.hostWeb(tries+1),3000)});
  pr.on('connection',c=>{const id=String(c.metadata&&c.metadata.id||'');if(!/^[a-z0-9]{4,16}$/.test(id)||id=='host'||conns.size>40)return c.close();
   const off=()=>{if(conns.get(id)===c){conns.delete(id);onEv({t:'off',id})}};c.on('open',()=>{const old=conns.get(id);conns.set(id,c);if(old)old.close();c.seen=Date.now();onEv({t:'on',id})});
   c.on('data',m=>{c.seen=Date.now();if(m&&typeof m=='object'&&m.a!='ping'&&conns.get(id)===c)onEv({t:'m',id,m})});c.on('close',off);c.on('error',off);c.off=off})},
 joinWeb(rx,up){let pr,t;const down=()=>{if(link){link=null;up(false)}clearTimeout(t);t=setTimeout(dial,1500)},dial=()=>{if(!pr||pr.destroyed){pr=new Peer(PO);pr.on('open',dial);pr.on('error',()=>{if(!pr.open||!link||!link.open)down()});pr.on('disconnected',()=>{try{pr.reconnect()}catch(e){}});return}
   if(!pr.open)return down();if(link&&link.open)return;const c=link=pr.connect('milbiblic-'+CODE,{metadata:{id:me.id},reliable:true,serialization:'json'});c.on('open',()=>{clearTimeout(t);up(true)});c.on('data',rx);c.on('close',()=>{if(link===c)down()});clearTimeout(t);t=setTimeout(()=>{if(!c.open){try{c.close()}catch(e){}down()}},8000)};
  dial();setInterval(()=>Net.say({a:'ping'}),3000)},
 join(){ls.set('id',me.id);me.in=ls.get('joined',false);const hi=()=>Net.say({a:me.in?'join':'get',name:me.name,av:me.av});
  const up=u=>{Net.up=u;if(u)hi();phone()},rx=d=>{if(d.toast)return toast(d.toast,3500);if(d.left)d.end=Date.now()+d.left;if(d.ph=='wait'&&!d.you){if(me.in){me.in=false;ls.set('joined',false)}}else if(d.you){me.in=true;ls.set('joined',true)}PV=d;phone()};
  if(WEB)return this.joinWeb(rx,up);
  const es=new EventSource('/api/e?id='+me.id);es.onopen=()=>up(true);es.onerror=()=>up(false);es.onmessage=e=>rx(JSON.parse(e.data))}};
if(WEB&&!PHONE)setInterval(()=>conns.forEach(c=>{if(Date.now()-c.seen>15000){c.off();c.close()}}),5000);
function phone(){document.body.classList.add('phone');$('#ladder').style.display='none';const v=PV||{},name=$('#pn')?.value;let h=`<div class="top"><b></b>${LG.map((g,i)=>b('lang',i,g.toUpperCase(),'',`aria-pressed="${li==i}"`)).join('')}</div>`;
 if(!Net.up)h+=`<div class="mid"><h1>${T('Se conectează...|Verbinde...|Conectando...')}</h1><p>${T('Verifică dacă jocul este deschis pe dispozitivul gazdă și dacă ai conexiune.|Prüf, ob das Spiel beim Gastgeber offen ist und du Verbindung hast.|Comprueba que el juego esté abierto en el anfitrión y que tengas conexión.')}</p></div>`;
 else if(v.ph=='busy'||v.ph=='full')h+=`<div class="mid"><h1>${v.ph=='full'?T('Sunt deja 8 jucători|Schon 8 Spieler|Ya hay 8 jugadores'):T('Jocul a început deja|Das Spiel läuft schon|El juego ya ha empezado')}</h1>${b('rejoin','',T('Încearcă din nou|Noch mal versuchen|Intentar de nuevo'))}</div>`;
 else if(!me.in||!v.you)h+=`<div class="mid"><form id="pj" class="sheet" style="display:grid;gap:14px;color:var(--ink);width:min(420px,92vw)"><h2 style="font-size:32px">${T('Cum te cheamă?|Wie heißt du?|¿Cómo te llamas?')}</h2><input id="pn" maxlength="16" required autocomplete="off" aria-label="${T('Nume|Name|Nombre')}" value="${esc(name??me.name)}"><div class="pick">${COL.map((_,i)=>b('pav',i,av(i),'',`aria-pressed="${me.av==i}" aria-label="${T('Simbol|Symbol|Símbolo')} ${i+1}"`)).join('')}</div><button class="btn xl">${T('Intră în joc|Mitspielen|Entrar')}</button></form></div>`;
 else if(v.ph=='wait')h+=`<div class="mid">${av(v.you.av,'l')}<h1>${esc(v.you.name)}</h1><p>${T('Ești în joc! Așteaptă să înceapă.|Du bist dabei! Warte, bis es losgeht.|¡Estás dentro! Espera a que empiece.')}</p></div>`;
 else if(v.ph=='end')h+=`<div class="mid">${av(v.you.av,'l')}<h1>${T('Locul|Platz|Puesto')} ${v.place}</h1><p>${tal(v.you.win)}</p></div>`;
 else if(v.ph=='ready'||v.ph=='out')h+=`<div class="mid">${av(v.you.av,'l')}<h1>${v.all?T('Pregătiți-vă!|Macht euch bereit!|¡Preparaos!'):v.who==v.you.name?(v.ph=='out'?tal(v.you.win):T('E rândul tău!|Du bist dran!|¡Te toca!')):esc(v.who)}</h1><p>${v.ph=='out'?T('Tura s-a încheiat.|Die Runde ist vorbei.|El turno ha terminado.'):v.all||v.who==v.you.name?'':T('urcă scara acum. Fii gata să ajuți!|steigt jetzt die Leiter hoch. Halt dich bereit zum Helfen!|sube ahora la escalera. ¡Prepárate para ayudar!')}</p>${v.next?b('go','next',T('Mai departe|Weiter|Continuar'),'btn xl'):''}</div>`;
 else{const hot=v.role=='hot',vote=v.role=='vote',mine=v.all||v.next||hot;let t='';
  if(v.ph=='rev')t=mine||v.who==v.you.name?(v.ok?T('Corect!|Richtig!|¡Correcto!')+(v.you.gain>0?' +'+fmt(v.you.gain):''):T('Greșit|Falsch|Incorrecto')):'';
  else if(hot)t=v.c.mode2=='wool'?T('Atinge răspunsul pe care îl verifici|Tippe die Antwort an, die du prüfen willst|Toca la respuesta que quieres comprobar'):v.help?T('Iscoadele votează...|Die Kundschafter stimmen ab...|Los espías votan...'):v.c.second?T('A doua șansă este pornită|Zweite Chance ist aktiv|Segunda oportunidad activada'):T('Alege răspunsul|Wähl deine Antwort|Elige tu respuesta');
  else if(vote)t=T('Ești iscoadă: ce răspuns e corect?|Du bist Kundschafter: Was stimmt?|Eres espía: ¿cuál es la correcta?');else if(v.role=='done')t=T('Răspuns trimis|Antwort ist drin|Respuesta enviada');else t=v.all?'':esc(v.who)+T(' răspunde| antwortet| responde');
  h+=`<div class="stage"><div class="mypts"><b>${tal(v.you.win)}</b>${v.n>1?`<span>${T('Locul|Platz|Puesto')} ${v.place}/${v.n}</span>`:''}</div>${v.ph=='rev'&&v.best?`<div class="mypts gold">${v.best.me?T('Ești cel mai bun al rundei!|Du bist Rundenbester!|¡Eres el mejor de la ronda!'):T('Cel mai bun al rundei|Rundenbester|Mejor de la ronda')+': '+esc(v.best.name)} (${sec(v.best.t)})</div>`:''}<div class="who">${av(v.you.av)}<span>${t}</span>${v.end?`<span class="clock">${Math.max(0,Math.ceil((v.end-Date.now())/1000))}</span>`:''}</div>${qa(v.q,v.perm,v.c,{right:v.right,off:!(hot&&!v.help||vote),act:vote?'vote':'pick',fin:v.ph=='final'})}<div class="bar">${hot&&v.c.sel!=null?b('go','lock',T('Răspuns final|Endgültige Antwort|Respuesta final'),'btn xl','style="flex:1"'):''}${v.next&&v.ph=='rev'?b('go','next',T('Mai departe|Weiter|Continuar'),'btn xl','style="flex:1"'):''}</div>${hot?`<div class="bar">${jbar(v.you,v.c,v.all)}${v.stop&&v.c.sel==null?b('go','stop',T('Mă opresc cu|Aufhören mit|Me planto con')+' '+fmt(v.stop),'btn alt'):''}</div>`:''}</div>${hot&&v.c.mode2=='sling'?slingUI():''}`}
 app.innerHTML=h;if(name!=null&&$('#pn'))$('#pn').focus()}
const send=(a,x)=>Net.say({a,x});

/* ---------- butoane ---------- */
const sling=()=>{const d=Math.abs(stone()-.5);return d<.09?2:d<.25?1:0};
const UI={lang(x){li=+x;ls.set('lang',li);document.documentElement.lang=LG[li];draw_()},mute(){cfg.vol=cfg.vol?0:.8;Snd.setVol(cfg.vol);ls.set('cfg',cfg);draw_()},
 home(){view='home';clearTimeout(tm);if(S&&S.ph!='end'){ls.set('save',S)}S=null;draw_()},setup(){S=null;view='setup';draw_();Net.urls()},
 hall0(){ls.set('hall',{});draw_()},resume(){resumeGame(ls.get('save'))},again(){start()},start(){if(players.length&&cfg.jok.length==4)start()},
 modal(x){modal=x||null;draw_()},replay(){SCENES.replay();story()},install(){if(bip){bip.prompt();bip=null}else UI.modal('inst')},cfg(x){const[k,v]=x.split(':');cfg[k]=k=='mode'?v:+v;if(cfg.mode=='all'&&cfg.timer==30)cfg.timer=0;ls.set('cfg',cfg);draw_()},
 jok(x){const i=cfg.jok.indexOf(x);if(i>=0)cfg.jok.splice(i,1);else{if(cfg.jok.length>3)cfg.jok.shift();cfg.jok.push(x)}ls.set('cfg',cfg);draw_()},
 av(i){const p=players[i];for(let k=1;k<9;k++){const a=(p.av+k)%8;if(!players.some(q=>q.av==a)){p.av=a;break}}savePl();draw_()},
 rm(i){const p=players.splice(i,1)[0];if(p.remote)Net.push(p.id,{ph:'wait'});savePl();draw_()},ip(){ipi=(ipi+1)%net.urls.length;draw_()},
 play(k){Snd.fx(k)},async unsnd(k){await Snd.set(k,null);draw_()},delq(i){mine.splice(i,1);ls.set('mine',mine);draw_()},
 sling(){const r=sling();PHONE?send('throw',r):cmd('throw',r)},
 pav(i){me.av=+i;ls.set('av',me.av);phone()},rejoin(){me.in=true;Net.say({a:'join',name:me.name,av:me.av})},go(x){send(x)}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||t.disabled)return;const{a,x}=t.dataset;if(!PHONE)Snd.unlock();if(UI[a])return UI[a](x);PHONE?send(a,x):cmd(a,x)});
document.addEventListener('submit',async e=>{e.preventDefault();if(e.target.id=='add'){const n=$('#nm').value.trim();if(!n||players.length>7)return;players.push({id:'l'+Date.now().toString(36)+players.length,name:n,av:freeAv()});savePl();$('#nm').value='';draw_();$('#nm').focus()}
 if(e.target.id=='qf'){const A=[0,1,2,3].map(i=>$('#a'+i).value.trim()),q=$('#q0').value.trim();mine.push({id:'m'+Date.now(),tier:+$('#tr').value,ref:$('#rf').value.trim(),q:[q,q,q],a:[A,A,A]});ls.set('mine',mine);draw_();toast(T('Întrebare adăugată.|Frage hinzugefügt.|Pregunta añadida.'))}
 if(e.target.id=='pj'){me.name=$('#pn').value.trim();if(!me.name)return;ls.set('name',me.name);me.in=true;Net.say({a:'join',name:me.name,av:me.av})}});
document.addEventListener('change',async e=>{if(e.target.dataset.s&&e.target.files[0]){await Snd.set(e.target.dataset.s,e.target.files[0]);draw_()}if(e.target.id=='voice'){cfg.voice=e.target.checked;ls.set('cfg',cfg)}});
document.addEventListener('keydown',e=>{if(PHONE||view!='game'||!S||e.target.closest('input,textarea'))return;const k=e.key.toLowerCase(),i='abcd1234'.indexOf(k);if(k&&k.length==1&&i>=0&&S.ph=='ask')cmd('pick',i%4);if(k=='enter'&&e.target.tagName!='BUTTON'){S.ph=='ask'?(S.mode2=='sling'?UI.sling():cmd('lock')):cmd('next')}});
setInterval(()=>{if(!PHONE&&view=='setup')Net.urls()},4000);
// butonul Înapoi de pe Android: false înseamnă că aplicația se poate închide
window.milBack=()=>{if(modal){UI.modal('');return true}if(view!='home'){UI.home();return true}return false};
/* scara din cer */
{let r='';for(let i=0;i<17;i++){const t=1-Math.pow(.86,i),y=800-t*770,w=1-t*.72,x=1330+t*62;r+=`<path d="M${x-52*w} ${y}L${x+52*w} ${y}" stroke-width="${13*w}"/>`}
 const t=1-Math.pow(.86,17),q=t*62;$('#ladder').innerHTML=`<g stroke="#8f5826" stroke-width="14" stroke-linecap="round"><path d="M1276 830L${1392-15} 55" /><path d="M1384 830L${1392+15} 55"/></g><g stroke="#ffe2a6" stroke-linecap="round">${r}</g>`}
if(WEB&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
if(WEB)addEventListener('hashchange',()=>location.reload());
document.documentElement.lang=LG[li];Snd.setVol(cfg.vol);
if(PHONE)Net.join(),phone();else{Snd.load();const h=window.claude?.hot;h?.snapshot?.(()=>S);const go=d=>{d&&d.ph?resumeGame(d):draw_()};h?.ready?h.ready(go):go(h?.data);Net.host()}
}
