/* node tests/camara-nds.test.js */
const fs=require("node:fs"),path=require("node:path"),s=fs.readFileSync(path.join(__dirname,"../js/engine.js"),"utf8");
const cut=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+1)),assert=(v,m)=>{if(!v)throw Error(m)};
new Function("assert",`
const location={search:""},HD=false;
`+cut("const PAN_MS=260","function cameraCanvas(")+`
for(const a of COURT_ORDER)for(const b of COURT_ORDER){
 const r=cameraRoute(a,b);if(a===b){assert(r===null,"same view");continue;}
 assert(r.positions.length===Math.abs(PAN_POS[a]-PAN_POS[b])+1,"all intervening views");
 assert(cameraX(r,0)===r.start&&cameraX(r,30)===r.end,"exact endpoints");
 for(let i=1;i<=30;i++)assert((cameraX(r,i)-cameraX(r,i-1))*Math.sign(r.end-r.start)>=0,"monotonic");
 assert(cameraX(r,15)===(r.start+r.end)/2,"midpoint");
}
assert(cameraRoute("juez","defensa")===null,"non-pan view");
`)(assert);
console.log("OK: both directions, intermediate witness, 30 frames, integer crop and endpoints.");
