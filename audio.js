// Toată muzica este compusă aici (harpă, corn, tobă). Sunetele proprii ale utilizatorului o înlocuiesc.
const Snd=(()=>{let c,out,bedT,bedKind,bedAudio,own={},db;let vol=.8;
 const ctx=()=>{if(!c){c=new (window.AudioContext||webkitAudioContext)();out=c.createGain();out.gain.value=vol;const k=c.createDynamicsCompressor();const d=c.createDelay(1),f=c.createGain(),l=c.createBiquadFilter();d.delayTime.value=.27;f.gain.value=.32;l.type='lowpass';l.frequency.value=2200;out.connect(k);out.connect(d);d.connect(l);l.connect(f);f.connect(d);f.connect(k);k.connect(c.destination)}if(c.state!='running')c.resume();return c};
 const hz=n=>440*2**((n-69)/12);
 const note=(n,t,len,type,g,at=.01,cut)=>{const x=ctx(),o=x.createOscillator(),a=x.createGain();o.type=type;o.frequency.value=hz(n);const s=x.currentTime+t;a.gain.setValueAtTime(0,s);a.gain.linearRampToValueAtTime(g,s+at);a.gain.exponentialRampToValueAtTime(.0008,s+len);let e=o;if(cut){const f=x.createBiquadFilter();f.type='lowpass';f.frequency.value=cut;o.connect(f);e=f}e.connect(a);a.connect(out);o.start(s);o.stop(s+len+.05);return o};
 const harp=(n,t,g=.2)=>{note(n,t,1.5,'triangle',g,.004);note(n+12,t,.5,'sine',g*.4,.004)};
 const horn=(n,t,len,g=.16)=>{const o=note(n-2,t,len,'sawtooth',g,.09,1100);o.frequency.setTargetAtTime(hz(n),c.currentTime+t,.05);note(n,t,len,'triangle',g,.09)};
 const pad=(ns,t,len,g=.05)=>ns.forEach(n=>{note(n,t,len,'sawtooth',g,len*.3,650);note(n+.08,t,len,'sawtooth',g,len*.3,650)});
 const drum=(t,g=.5,f=95)=>{const x=ctx(),o=x.createOscillator(),a=x.createGain(),s=x.currentTime+t;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(38,s+.22);a.gain.setValueAtTime(g,s);a.gain.exponentialRampToValueAtTime(.001,s+.4);o.connect(a);a.connect(out);o.start(s);o.stop(s+.45)};
 const fx={
  start(){horn(50,0,1);horn(57,.7,1.7);pad([50,57,62,65],1,4,.06);[62,65,69,74,77,81,86].forEach((n,i)=>harp(n,1.3+i*.13,.16));drum(0);drum(.7);drum(1.3)},
  show(){[50,57,62,65,69].forEach((n,i)=>harp(n,i*.07,.14));drum(0,.4)},
  pick(){harp(69,0,.16);harp(74,.06,.12)},
  final(){pad([38,45,50,53],0,3,.075);[0,.75,1.5,2.05,2.4].forEach(t=>drum(t,.6,80))},
  right(){[62,66,69,74,78,81].forEach((n,i)=>harp(n,i*.075,.2));horn(62,.35,1.2,.13);horn(69,.35,1.2,.1);pad([50,57,62,66],.2,2.2,.05)},
  wrong(){[57,56,53,50].forEach((n,i)=>note(n,i*.2,.6,'sawtooth',.13,.02,700));pad([38,44,50],.6,2,.08);drum(.8,.7,70)},
  joker(){[74,78,81,86,90,93].forEach((n,i)=>harp(n,i*.045,.12));horn(69,.2,.7,.08)},
  tick(){note(81,0,.07,'square',.04,.002)},
  join(){harp(74,0,.16);harp(81,.1,.16)},
  throw(){const o=note(80,0,.35,'sine',.14);o.frequency.exponentialRampToValueAtTime(180,c.currentTime+.3);drum(.32,.8,120)},
  win(){[0,.45,.9].forEach((t,i)=>horn([62,69,74][i],t,i==2?2.6:.6,.15));pad([50,57,62,66,69],.9,5,.055);for(let i=0;i<20;i++)harp([62,66,69,74,78,81,86][i%7]+(i>12?12:0),1+i*.11,.12);[0,.45,.9,1.35,1.6,1.8].forEach(t=>drum(t,.55))}};
 // fundal: tobă și harpă în mod minor, tot mai dese cu cât urci
 const roots=[50,50,46,48],stop=()=>{clearInterval(bedT);bedT=0;bedKind=null;if(bedAudio){bedAudio.pause();bedAudio=null}};
 const bed=(tier)=>{if(own.bed){if(!bedAudio){stop();bedAudio=play('bed',true)}return}if(bedKind===tier&&bedT)return;stop();bedKind=tier;let i=0;const step=[0,.62,.5,.4][tier]||.6;
  const f=()=>{if(!c||c.state!='running'||document.hidden)return;const r=roots[(i>>3)%4],b=i%8;if(b==0)pad([r-12,r-5,r,r+3],0,step*8.5,.032);if(b==0||b==3&&tier>1||b==4)drum(0,b?.18:.3,78);const m=[0,null,7,null,12,10,7,tier>2?3:null][b];if(m!=null)harp(r+12+m,0,.055);i++};f();bedT=setInterval(f,step*1000)};
 const play=(k,loop)=>{const a=new Audio(own[k].url);a.loop=!!loop;a.volume=vol;a.play().catch(()=>{});return a};
 const open=()=>new Promise((r,j)=>{const q=indexedDB.open('milionar',1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>r(db=q.result);q.onerror=j});
 const st=m=>db.transaction('s',m).objectStore('s');
 let cur;
 return{own,stop,bed,unlock:ctx,setVol(v){vol=v;if(out)out.gain.value=v;if(bedAudio)bedAudio.volume=v},
  fx(k){try{if(cur&&k!='tick'&&k!='pick'){cur.pause();cur=null}if(own[k])cur=play(k);else{ctx();fx[k]&&fx[k]()}}catch(e){console.error(e)}},
  async load(){try{await open();await new Promise(r=>{const q=st('readonly').openCursor();q.onsuccess=()=>{const x=q.result;if(!x)return r();own[x.key]={name:x.value.name,url:URL.createObjectURL(x.value.blob)};x.continue()};q.onerror=r})}catch(e){}},
  async set(k,file){if(own[k])URL.revokeObjectURL(own[k].url);if(file){own[k]={name:file.name,url:URL.createObjectURL(file)};try{st('readwrite').put({name:file.name,blob:file},k)}catch(e){}}else{delete own[k];try{st('readwrite').delete(k)}catch(e){}}}}
})();
