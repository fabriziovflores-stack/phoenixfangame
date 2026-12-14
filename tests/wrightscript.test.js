/* node tests/wrightscript.test.js */
const fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
new Function(read("js/acta/pywright-core.js")+"\n"+read("js/acta/wrightscript.js")+"\n"+read("casos/wrightscript-demo.js")+String.raw`
const assert=(x,m)=>{if(!x)throw Error(m);};
let scene,respond,waiting,finished=false,errors=[],texts=[],ev=new Set(),effects=[];
const h={character(){},background(){},music(){},sound(n,t){effects.push([n,t]);},
text(l,n){texts.push(l.text);waiting=n;},pause(t,n){assert(t>=0,"pause");n();},effect(k,t,w,n){effects.push(k);n();},
evidence(id,add){if(add)ev.add(id);else ev.delete(id);},cross(s,cb){scene=s;respond=cb;},present(n,cb){respond=cb;},finish(){finished=true;},error(e){errors.push(e);}};
const flow=WrightScript.run(WrightScript.parse(WS_DEMO),h);
function drain(){let count=0;while(waiting){if(++count>100)throw Error("drain");const next=waiting;waiting=null;next();}}
drain();assert(scene.list.length===2&&ev.has("autopsia"),"initial hidden statement");
respond("press","golpe");drain();assert(scene.list.length===3&&scene.list[scene.idx].id==="arma","reveal and resume");
respond("present","arma","cinturon");drain();assert(!finished&&scene.list.length===3,"wrong proof resumes");
respond("present","arma","autopsia");drain();assert(finished&&!errors.length&&effects.some(x=>Array.isArray(x)&&x[0]==="slam"),"correct proof completes");
assert(flow.vars.detalle==="true","flag");
let rejected=false;try{WrightScript.parse("bogus anything");}catch(e){rejected=true;}assert(rejected,"unknown commands rejected");
finished=false;errors=[];texts=[];WrightScript.run(WrightScript.parse('setflag a\nflag a AND b skip fail=other\nlabel skip\n"wrong"\ngoto finish\nlabel other\n"right"\nlabel finish'),h);drain();assert(finished&&texts.join()==="right","flag jump");
`)();
console.log("OK: demo completa, declaración oculta, presión, prueba incorrecta y correcta, flags, etiquetas y rechazo de comandos.");
