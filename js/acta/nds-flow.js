/* ACTA script control and isolated AGYX court-record instruction blocks. */
(function(root){"use strict";
const choiceOps=new Set([8,9]),jumpOps=new Set([10,44]);
function graph(parsed){
 const {sections,report}=parsed;
 const far=new Map(report.far.map(x=>[x.index,{section:x.section,offset:x.target}]));
 const target=n=>{const section=n-128;if(!Number.isInteger(n)||!sections[section])throw Error("Sección inválida "+n);return {section,offset:sections[section].start};};
 const edges=[],statements=[];
 for(let section=0;section<sections.length;section++){
  const rows=sections[section].rows;
  for(const r of rows){
   const add=(kind,to,extra={})=>edges.push({section,at:r.offset,kind,to,...extra});
   if(choiceOps.has(r.op))r.args.forEach((a,i)=>add("choice",target(a),{option:i}));
   else if(jumpOps.has(r.op))add(r.op===10?"page-jump":"jump",target(r.args[0]));
   else if(r.op===54){const to=far.get(r.args[0]);if(!to)throw Error("Salto lejano inválido");add("far",to);}
   else if(r.op===15){
    const to=target(r.args[0]);add("press",to,{flag:r.args[1]});
    const halt=rows.find(x=>x.offset>r.offset&&x.op===21);
    if(!halt)throw Error("Declaración sin halt");
    statements.push({section,press:to.section,flag:r.args[1],at:r.offset,halt:halt.offset});
   }
  }
 }
 const groups=[];for(const s of statements){const last=groups.at(-1);if(last&&s.section===last.end+1)last.end=s.section;else groups.push({start:s.section,end:s.section});}
 return {edges,statements,groups,target,far};
}
// One-shot player action tied to a scene identity. Used in the ACTA UI as well.
function input(routes,isCurrent,dispatch){
 if(!Array.isArray(routes)||!routes.length||typeof isCurrent!=="function"||typeof dispatch!=="function")throw Error("Entrada inválida");
 const list=routes.slice();let open=true;
 return {pick(i){if(!open||!isCurrent()||!Number.isInteger(i)||i<0||i>=list.length)return false;open=false;dispatch(list[i],i);return true;},
  cancel(){open=false;},pending:()=>open&&isCurrent()};
}
function moveIndex(index,length,delta){
 if(!Number.isInteger(index)||!Number.isInteger(length)||length<1||index<0||index>=length||![1,-1].includes(delta))return null;
 if(delta===-1&&index===0)return null;
 return {index:(index+delta+length)%length,wrapped:delta===1&&index===length-1};
}
function returnIndex(list,index,rule,preferNext=false){
 if(!Array.isArray(list)||!Number.isInteger(index)||index<0||index>=list.length)throw Error("Declaración inválida");
 if(rule===undefined)return preferNext&&index+1<list.length?index+1:index;
 if(rule==="same")return index;
 if(rule==="next")return moveIndex(index,list.length,1).index;
 if(rule&&typeof rule.statement==="string"){const target=list.findIndex(s=>s.id===rule.statement);if(target>=0)return target;}
 throw Error("Destino de presión inválido");
}
// Independent ACTA evidence resolver. Mirrors the original's ordered lookup
// (section, item, required flag) without importing commercial table entries.
// ACTA's authored tutorial and partial contradictions remain explicit routes.
function presentationRoutes(def){
 if(!def||!Array.isArray(def.statements))throw Error("Testimonio inválido");
 const rows=[];
 for(const s of def.statements){
  for(const id of [].concat(s.contra||[]))rows.push({statement:s.id,evidence:id,requires:s.requiere||null,kind:s.sigue?"partial":"correct",source:s});
  for(const id of [].concat(s.early?.ids||[]))rows.push({statement:s.id,evidence:id,kind:"early",source:s});
  for(const id of [].concat(s.trampa?.ids||[]))rows.push({statement:s.id,evidence:id,kind:"trap",source:s});
 }
 return rows;
}
function resolvePresentation(cross,id,tutorialUsed){
 const statement=cross?.list?.[cross.idx];if(!statement)throw Error("Declaración activa inválida");
 const row=presentationRoutes(cross.def).find(r=>r.statement===statement.id&&r.evidence===id);
 if(!row)return {kind:cross.def.firstWrong&&!tutorialUsed?"tutorial":"wrong",statement};
 if(row.requires&&!cross.resueltas?.has(row.requires))return {kind:"blocked",statement};
 if(row.kind==="partial"&&cross.resueltas?.has(statement.id))return {kind:"resolved",statement};
 return {kind:row.kind,statement};
}
// Only the listed, immutable AGYX blocks are decoded. PC values below are
// file offsets (ARM address = offset + 0x01ffc000). No ROM fetch or eval.
const recordARM9=(()=>{
function block(start,hex){hex.trim().split(/\s+/).forEach((w,i)=>instructions.set(start+4*i,parseInt(w,16)));}
// AGYX. ARM9 SHA-256 97202bf6f8c5143a0e0b45b7818f85d7b3af85f9b0d8f163f308030f769a0e3c
const instructions=new Map();
// 0x02082634 – 0x020826b0
block(550452,`
e1d507f2 e2900008 41c507b2 53a00000 51c507b2 e1d508fa e2900008 41c508ba 53a00000 51c508ba
e1d400b6 e280000a e35000b4 b1c400b6 a3a000b4 a1c400b6 e1d507f2 e3500000 18bd81f0 e1d508fa
e3500000 18bd81f0 e1d400b6 e35000b4 18bd81f0 e3a00000 e5c40008 e1c400b6 e5d60002 e2800001
e5c60002 e8bd81f0
`);
// 0x02081f1c – 0x02081f98
block(548636,`
e1d2c7f2 e3e00031 e24cc008 e15c0000 c1c2c7b2 d1c207b2 e1d2c8fa e3e00031 e28ce008 e15e0000
c24c0008 c1c208ba d1c208ba e1d100b6 e280000a e350005a b1c100b6 a3a0005a a1c100b6 e1d2c7f2
e3e00031 e15c0000 18bd8010 e1d228fa e1520000 18bd8010 e1d100b6 e350005a 05d30002 02800001
05c30002 e8bd8010
`);
// 0x02081634 – 0x02081678
block(546356,`
e5d1001d e3500000 02820001 05c40002 08bd8010 e2400001 e5c1001d e5d1301d e59f20e0 e0c40392
e1a040c4 e1a00fa3 e0804004 e1a02fa4 e0620f84 e0820fe0 e5c1001f e8bd8010
`);
// 0x02071550 – 0x020715e8
block(480592,`
e2804edf e5d43008 e59fc08c e3530000 1a000010 e5d43001 e5c43000 e5dcc010 e5d43000 e04c3183
e3530008 c3a03008 e2433001 e1510003 c5c43002 d5c41002 e3520000 0a000000 ebffffb0 e5d40002
ebfffcdd e8bd8010 e5d43004 e5c43003 e5dcc011 e5d43003 e04c3183 e3530008 c3a03008 e2433001
e1510003 c5c43005 d5c41005 e3520000 0a000000 ebffff64 e5d40005 ebfffccc e8bd8010
`);
// 0x020715f4 – 0x02071690
block(480756,`
e2804edf e5d43008 e59fc08c e3530000 1a000010 e3a03000 e5c43000 e5dcc010 e5d43000 e04c3183
e3530008 c3a03008 e2433001 e1510003 c5c43002 d5c41002 e3520000 0a000000 ebffff87 e5d40002
ebfffcb4 e8bd8010 e3a03000 e5c43003 e5dcc011 e5d43003 e04c3183 e3530008 c3a03008 e2433001
e1510003 c5c43005 d5c41005 e3520000 0a000000 ebffff3b e5d40005 ebfffca3 e8bd8010 020cd02c
`);
// 0x02071698 – 0x02071764
block(480920,`
e2804edf e5d43008 e59fc0bc e3530000 1a000016 e5d43000 e2833001 e5c43000 e5dcc010 e5d43000
e04cc183 e35c0008 c3a0c008 e24c3001 e1510003 da000004 e35c0004 c5c43002 d3a01000 d5c41002
ea000000 e5c41002 e3520000 0a000000 ebffff58 e5d40002 ebfffc85 e8bd8010 e5d43003 e2833001
e5c43003 e5dcc011 e5d43003 e04cc183 e35c0008 c3a0c008 e24c3001 e1510003 da000004 e35c0004
c5c43005 d3a01000 d5c41005 ea000000 e5c41005 e3520000 0a000000 ebffff06 e5d40005 ebfffc6e
e8bd8010 020cd02c
`);
// 0x0207176c – 0x0207180c
block(481132,`
e2804edf e5d43008 e59fc094 e3530000 1a000011 e5d43000 e2433001 e5c43000 e5dcc010 e5d43000
e04c3183 e3530008 c3a03008 e2433001 e1510003 c5c43002 d5c41002 e3520000 0a000000 ebffff28
e5d40002 ebfffc55 e8bd8010 e5d43003 e2433001 e5c43003 e5dcc011 e5d43003 e04c3183 e3530008
c3a03008 e2433001 e1510003 c5c43005 d5c41005 e3520000 0a000000 ebfffedb e5d40005 ebfffc43
e8bd8010
`);
// 0x02071db0 – 0x02072150
block(482736,`
1a000008 e5d12010 e3520001 08bd87f0 e5d81000 e5d84002 e0426181 e3560008 c3a06008 ea000007
e5d12011 e3520001 08bd87f0 e5d81003 e5d84005 e0426181 e3560008 c3a06008 e1d320b2 e1a05004
e2121010 12844001 1a00000a e2121020 12444001 1a000007 e21210c0 0a000005 e3540004 a2444004
aa000002 e2841004 e1560001 c1a04001 e1550004 0a0000df e3a0002a ebfecd8a e2460001 e1540000
da000035 e5d82008 e3520000 1a000002 e5d80001 e3500000 1a000004 e3520001 1a000024 e5d80004
e3500000 0a000021 e3520000 1a000003 e5d81000 e5d80001 e1510000 3a000005 e3520001 1a00000e
e5d81003 e5d80004 e1510000 2a00000a e2460001 e3500004 b3a00020 b5c700b8 a3a00024 a5c700b8
e3a00004 e5c70001 e3a00000 e5c70002 ea00009d e2460001 e3500004 b3a00040 b5c700b8 a3a00044
a5c700b8 e3a00004 e5c70001 e3a00000 e5c70002 ea000092 e2460001 e3500004 aa000002 e3a00000
ebfffa7f ea00008c e3a00004 ebfffa7c ea000089 e3540000 aa00002a e5d81008 e3510000 1a000002
e5d80001 e3500000 1a000004 e3510001 1a00001a e5d80004 e3500000 0a000017 e3510000 1a000002
e5d80000 e3500000 1a000004 e3510001 1a000009 e5d80003 e3500000 0a000006 e3a00013 e5c700b8
e3a00004 e5c70001 e3a00000 e5c70002 ea00006b e3a00083 e5c700b8 e3a00004 e5c70001 e3a00000
e5c70002 ea000064 e2460001 e3500003 aa000001 ebfffa52 ea00005f e3a00003 ebfffa4f ea00005c
e3540004 1a000029 e3550003 1a000027 e5d82008 e3520000 1a000002 e5d80001 e3500000 1a000004
e3520001 1a00001c e5d80004 e3500000 0a000019 e3520000 1a000003 e5d81000 e5d80001 e1510000
3a000005 e3520001 1a00000a e5d81003 e5d80004 e1510000 2a000006 e3a00020 e5c700b8 e3a00004
e5c70001 e3a00000 e5c70002 ea00003a e3a00040 e5c700b8 e3a00004 e5c70001 e3a00000 e5c70002
ea000033 e3a00000 ebfffa23 ea000030 e3540003 1a00002c e3550004 1a00002a e5d81008 e3510000
1a000002 e5d80001 e3500000 1a000004 e3510001 1a00001a e5d80004 e3500000 0a000017 e3510000
1a000002 e5d80000 e3500000 1a000004 e3510001 1a000009 e5d80003 e3500000 0a000006 e3a00017
e5c700b8 e3a00004 e5c70001 e3a00000 e5c70002 ea000010 e3a00087 e5c700b8 e3a00004 e5c70001
e3a00000 e5c70002 ea000009 e2460001 e3500007 aa000001 ebfff9f7 ea000004 e3a00007 ebfff9f4
ea000001 e1a00004 ebfff9f1
`);
// 0x020721c0 – 0x02072300
block(483776,`
e5da1e33 e3510000 08bd87f0 e3510001 1a000002 e1a00004 ebfff9cf ea000048 e3510002 1a000021
e3500000 1a000002 e5d81001 e3510000 1a000004 e3500001 1a00003f e5d81004 e3510000 0a00003c
e3500000 1a000002 e5d81000 e3510000 1a000004 e3500001 1a000009 e5d80003 e3500000 0a000006
e3a00010 e5c700b8 e3a00004 e5c70001 e3a00000 e5c70002 ea00002b e3a00080 e5c700b8 e3a00004
e5c70001 e3a00000 e5c70002 ea000024 e3510003 1a000022 e3500000 1a000002 e5d81001 e3510000
1a000004 e3500001 1a00001b e5d81004 e3510000 0a000018 e3500000 1a000003 e5d82000 e5d81001
e1520001 3a000005 e3500001 1a00000a e5d81003 e5d80004 e1510000 2a000006 e3a00020 e5c700b8
e3a00004 e5c70001 e3a00000 e5c70002 ea000005 e3a00040 e5c700b8 e3a00004 e5c70001 e3a00000
e5c70002
`);
// 0x0207e87c – 0x0207e928
block(534652,`
e5d60008 e3500000 1a000008 e5db0010 e5d61000 e5d65002 e0401181 e1a01801 e1a04841 e3540008
c3a04008 ea000007 e5db0011 e5d61003 e5d65005 e0401181 e1a01801 e1a04841 e3540008 c3a04008
e58d5000 e3500001 da00005e e5da0e30 e3500000 1a00005b e59f0968 e1d010b2 e2110010 0a000005
e2850001 e1a00800 e3e01000 e5c7101c e1a05840 ea000051 e2110020 0a000005 e2450001 e1a00800
e3a01001 e5c7101c e1a05840 ea000049
`);
// 0x0207e9f4 – 0x0207eb7c
block(535028,`
e1d704f2 e3500000 da000009 e3500008 da000007 e2450001 e3a01001 e1a00800 e5c7101c e3a01008
e1c714b2 e1a05840 ea00000a e3500000 aa000008 e3e01007 e1500001 aa000005 e2852001 e3e00000
e5c7001c e1a00802 e1c714b2 e1a05840 e59d0000 e1500005 0a00005d e3a00036 ebfe9a82 e3550000
aa000020 e5d61008 e3510000 1a000002 e5d60001 e3500000 1a000004 e3510001 1a000012 e5d60004
e3500000 0a00000f e3510000 1a000002 e5d60000 e3500000 1a000004 e3510001 1a000005 e5d60003
e3500000 0a000002 e3a00017 e5c800b8 ea00002b e3a00087 e5c800b8 ea000028 e2440001 e3500007
b5c800b8 a3a00007 a5c800b8 ea000022 e1550004 ba00001f e5d62008 e3520000 1a000002 e5d60001
e3500000 1a000004 e3520001 1a000014 e5d60004 e3500000 0a000011 e3520000 1a000003 e5d61000
e5d60001 e1510000 3a000005 e3520001 1a000006 e5d61003 e5d60004 e1510000 2a000002 e3a00020
e5c800b8 ea000006 e3a00040 e5c800b8 ea000003 e3a00000 e5c800b8 ea000000 e5c850b8
`);
// 0x02081904 – 0x0208193c
block(547076,`
e1d400b6 e280000a e1c400b6 e1d400b6 e35000b4 38bd81f0 e3a00000 e1c400b6 e5d40008 e2600001
e5c40008 e5d60002 e2800001 e5c60002 e8bd81f0
`);
// 0x02082408 – 0x02082444
block(549896,`
e5d80008 e3500000 1a000006 e2890018 e5890014 e5d81002 e5d80000 e0810180 e5c9000d ea000005
e2890038 e5890014 e5d81005 e5d80003 e0810180 e5c9000d
`);
// 0x02080fdc – 0x02081268
block(544732,`
e3a03000 e5c13053 e5c13039 e1d103fc e59fc5b8 e2400018 e3500000 c1c103bc d1c133bc e1d1e2f2
e2810022 e26e4013 e0c5349c e1a050c5 e1a03fa4 e0835005 e08e3005 e1c132b2 e1d1e2f4 e26e4026
e0c5349c e1a050c5 e1a03fa4 e0835005 e08e3005 e1c132b4 e1d142f2 e2443013 e3530000 da000009
e353000c aa000007 e2443008 e3530013 c1d030f0 c2433008 c1c030b0 d3a00013 d1c102b2 ea00000b
e3530000 aa000009 e3e0000b e1530000 da000006 e2840008 e3500013 b1d102f2 b2800008 b1c102b2
a3a00013 a1c102b2 e1d142f4 e2443026 e3530000 da000007 e3530009 aa000005 e2440008 e3500026
c1c102b4 d3a00026 d1c102b4 ea00000b e3530000 aa000009 e3e00008 e1530000 da000006 e2840008
e3500026 b1d102f4 b2800008 b1c102b4 a3a00026 a1c102b4 e1d100f8 e2800008 e3500060 b1c100b8
a3a00060 a1c100b8 e1d100fa e2400002 e3500026 c1c100ba d3a00026 d1c100ba e1d100fc e2400008
e3500085 c1c100bc d3a00085 d1c100bc e1d100f8 e3500060 1a000013 e1d100fc e3500085 1a000010
e1d103fc e3500000 1a00000d e1d100fe e2803003 e3530042 b2800008 b1c100be a3a00042 a1c100be
e1d105fc e2803003 e3530030 b2800008 b1c105bc a3a00030 a1c105bc e1d102f2 e3500013 1a00000c
e1d102f4 e3500026 1a000009 e1d100fe e350002c da000006 e1d102f6 e2803003 e3530022 b2800008
b1c102b6 a3a00022 a1c102b6 e1d108fc e2400020 e3500028 c1c108bc d3a00028 d1c108bc e1d109f0
e2400020 e3500040 c1c109b0 d3a00040 d1c109b0 e1d100fe e3500042 128dd004 18bd8030 e1d105fc
e3500030 128dd004 18bd8030 e1d102f6 e3500022 128dd004 18bd8030 e3a00001 e5c10003 e5d20002
e28dd004 e2800001 e5c20002 e8bd8030
`);
// 0x020812dc – 0x02081550
block(545500,`
e3a03000 e5c13053 e5c13039 e1d103fc e59fc2b8 e2400018 e3500000 c1c103bc d1c133bc d3a00001
d5c10036 e1d1e2f2 e2810022 e26e4013 e0c5349c e1a050c5 e1a03fa4 e0835005 e08e3005 e1c132b2
e1d152f4 e265e03e e0c43e9c e1a040c4 e1a03fae e0834004 e0853004 e1c132b4 e1d142f2 e2443013
e3530000 da000009 e353000c aa000007 e2443008 e3530013 c1d030f0 c2433008 c1c030b0 d3a00013
d1c102b2 ea00000b e3530000 aa000009 e3e0000b e1530000 da000006 e2840008 e3500013 b1d102f2
b2800008 b1c102b2 a3a00013 a1c102b2 e1d142f4 e244303e e3530000 da000007 e3530009 aa000005
e2440008 e350003e c1c102b4 d3a0003e d1c102b4 ea00000b e3530000 aa000009 e3e00008 e1530000
da000006 e2840008 e350003e b1d102f4 b2800008 b1c102b4 a3a0003e a1c102b4 e1d100f8 e2800008
e3500060 b1c100b8 a3a00060 a1c100b8 e1d100fa e2800008 e350003e b1c100ba a3a0003e a1c100ba
e1d100fc e2400008 e3500085 c1c100bc d3a00085 d1c100bc e1d100f8 e3500060 1a00000f e1d100fa
e350003e 1a00000c e1d100fc e3500085 1a000009 e1d103fc e3500000 1a000006 e1d100fe e2803003
e3530042 b2800008 b1c100be a3a00042 a1c100be e1d102f2 e3500013 1a00000c e1d102f4 e350003e
1a000009 e1d100fe e350002c da000006 e1d102f6 e2803003 e3530022 b2800008 b1c102b6 a3a00022
a1c102b6 e1d108fc e2400020 e3500040 c1c108bc d3a00040 d1c108bc e1d109f0 e2400020 e3500040
c1c109b0 d3a00040 d1c109b0 e1d100fe e3500042 128dd004 18bd8030 e1d102f6 e3500022 128dd004
18bd8030 e3a00001 e5c10003 e5d20002 e28dd004 e2800001 e5c20002 e8bd8030
`);
// 0x02080adc – 0x02080bbc
block(543452,`
e1d505fc e2400008 e3500000 c1c505bc c8bd81f0 e2820001 e5c60002 e3a00000 e1c505bc e5c51053
e8bd81f0 e1d523fc e59f0474 e2822018 e3520c01 a3a02c01 a1c523bc aa000004 e1c523bc e1d522f2
e3a01000 e2822018 e1c522b2 e1d520f8 e2422008 e3520020 c1c520b8 d3a02020 d1c520b8 e1d520fa
c3a01000 e2422008 e3520024 c1c520ba d3a02024 d1c520ba e1d520fc e1d030f8 c3a01000 e2420008
e1500003 c1c500bc d1c530bc e1d500fe c3a01000 e2400008 e3500013 c1c500be d3a00013 c3a01000
d1c500be e3510001 18bd81f0 e3a00038 e1c508bc e3a00060 e1c509b0
`);
// 0x02081cc0 – 0x02081d50
block(548032,`
e5d610b8 e2110010 1a000001 e2110080 0a00000f e59f01ec e1d011f4 e2912010 41d010f8 41c021b4
42811010 41c010b8 4a000017 e3a02c01 e3a01000 e1c020b8 e1c011b4 e5d60002 e2800001 e5c60002
ea00000f e59f01ac e1d011f4 e2412010 e3520000 c1d010f8 c1c021b4 c2411010 c1c010b8 ca000006
e3e020ff e3a01000 e1c020b8 e1c011b4 e5d60002 e2800001 e5c60002
`);
// 0x0207e5ec – 0x0207e6ac
block(533996,`
e3a00000 e5c5001f e1d501dc e3500001 1a000015 e1d502f2 e28dd004 e3500c01 b2800010 b1c502b2
a3a00c01 a1c502b2 e1d502f2 e2400c01 e1c502b4 e1d502f2 e3500c01 05d60002 02800001 05c60002
e1d504b4 e280000c e1c504b4 e1d504b4 e200000f e1c504b4 e8bd80f0 e1d512f2 e3e000ff e28dd004
e1510000 c2410010 c1c502b2 d1c502b2 e1d512f2 e3e000ff e2811c01 e1c512b4 e1d512f2 e1510000
05d60002 02800001 05c60002 e1d504b4 e240000c e1c504b4 e1d504b4 e200000f e1c504b4
`);
const cells=Object.freeze([Object.freeze([34,62,44,44]),Object.freeze([82,62,44,44]),Object.freeze([130,62,44,44]),Object.freeze([178,62,44,44]),Object.freeze([34,110,44,44]),Object.freeze([82,110,44,44]),Object.freeze([130,110,44,44]),Object.freeze([178,110,44,44])]);
// Remap literal-pool pointers to private scratch RAM, never host memory.
const state=3568,proc=4096,work=proc+28,inventory=4608,keys=4800,screen=4900;
const pool={546388:0x66666667,480600:inventory,480764:inventory,480928:inventory,481140:inventory,
 534756:keys,544748:0x66666667,545516:0x66666667,543500:5000,548052:screen,548116:screen};
function context(){
 const mem=new Uint8Array(5120),r=new Int32Array(16),v=new DataView(mem.buffer);
 const put=(i,n)=>v.setInt16(i,n,true),get=i=>v.getInt16(i,true);
 function run(pc,stop){
  let a=0,b=0;
  for(let budget=512;budget>0;budget--){
   if(pc===stop||pc===483668||pc===484100||pc===535424||pc===535512)return;
   const at=pc,w=instructions.get(pc);pc+=4;
   if(w===undefined)throw Error("ARM9 record PC "+at);
   const cond=w>>>28;
   if(![a===b,a!==b,(a>>>0)>=(b>>>0),(a>>>0)<(b>>>0),a<b,a>=b,false,false,false,false,a>=b,a<b,a>b,a<=b,true,false][cond])continue;
   const n=w>>>16&15,t=w>>>12&15,m=w&15;
   if((w>>>25&7)===5){
    const target=at+8+((w<<8)>>6);
    if(!(w&0x1000000)){pc=target;continue;}
    if(target===477468){mem[state+2+3*mem[state+8]]=r[0];return;}
    if(target===169076)continue; // ACTA plays sound on commit
    throw Error("ARM9 record BL "+target);
   }
   if((w>>>16&4095)===0x8bd)return; // pop pc
   if(at in pool){r[t]=pool[at];continue;}
   if((w&0x0fe000f0)===0x00c00090){
    const product=BigInt(r[m])*BigInt(r[w>>>8&15]);
    r[t]=Number(BigInt.asIntN(32,product));r[n]=Number(product>>32n);continue;
   }
   const load=w&0x100000;
   if((w>>>26&3)===1){
    const addr=r[n]+(w&4095);
    if(w&0x400000){if(load)r[t]=mem[addr];else mem[addr]=r[t];}
    else if(load)r[t]=v.getInt32(addr,true);else v.setInt32(addr,r[t],true);
    continue;
   }
   if((w&0x90)===0x90&&!(w&0x2000000)){
    const addr=r[n]+((w>>>4&240)|m);
    if(!load)put(addr,r[t]);
    else r[t]=(w&96)===96?get(addr):(w&96)===64?v.getInt8(addr):v.getUint16(addr,true);
    continue;
   }
   const shift=w>>>7&31,rot=(w>>>8&15)*2,imm=w&255;
   const y=w&0x2000000?(imm>>>rot|imm<<(32-rot)):[r[m]<<shift,r[m]>>>shift,r[m]>>shift,r[m]>>>shift|r[m]<<(32-shift)][w>>>5&3];
   const x=r[n];
   switch(w>>>21&15){
    case 0:r[t]=x&y;break;
    case 2:r[t]=x-y;break;
    case 3:r[t]=y-x;break;
    case 4:r[t]=x+y;break;
    case 10:a=x;b=y;continue;
    case 13:r[t]=y;break;
    case 15:r[t]=~y;break;
    default:throw Error("ARM9 record opcode "+at);
   }
   if(w&0x100000){a=r[t];b=0;}
  }
  throw Error("ARM9 record step limit");
 }
 return {r,mem,put,get,run};
}
function navigate(index,count,action,detail=false,profiles=false,drag=0){
 if(!Number.isInteger(count)||count<2)return 0;
 index=Math.min(count-1,Math.max(0,index|0));
 const key={right:16,left:32,up:64,down:128}[action]||0;
 if(detail&&(key&192))return index;
 if((action==="drag"&&!detail)||(!key&&action!=="pageNext"&&action!=="pagePrev"&&action!=="drag"))return index;
 if(count>255)throw RangeError("AGYX record capacity");
 const {r,mem,put,run}=context(),tab=+!!profiles,p=state+tab*3;
 mem[state+8]=tab;mem[p]=index>>3;mem[p+1]=(count-1)>>3;mem[p+2]=index&7;
 mem[inventory+16+tab]=count;
 put(keys+2,key||(detail&&action!=="drag"?(action==="pageNext"?16:32):0));
 if(detail){
  r[6]=state;r[7]=work;r[8]=proc;r[11]=inventory;r[13]=5056;
  run(534652,534828);
  if(action==="drag"){put(work+66,drag);run(535028);}
  else run(535124);
  if(!mem[proc+184]&&r[5]===mem[p+2])return index;
 }else{
  r[0]=tab;r[1]=inventory;r[3]=keys;r[7]=proc;r[8]=state;
  mem[3635]=action==="pagePrev"?2:action==="pageNext"?3:0;
  run(tab?482776:482740);
  if(!mem[proc+184])return mem[p]*8+mem[p+2];
 }
 const cmd=mem[proc+184],handler={16:481132,32:480920,64:480756,128:480592}[cmd&240];
 if(!handler)return mem[p]*8+(cmd&7);
 r[0]=0;r[1]=cmd&15;r[2]=0;run(handler);
 return mem[p]*8+mem[p+2];
}
function selection(index,profiles){
 const {r,mem,run}=context(),tab=+!!profiles;
 r[8]=state;r[9]=inventory;mem[state+8]=tab;
 mem[state+tab*3]=index>>3;mem[state+tab*3+2]=index&7;
 run(549896,549960);return mem[inventory+13];
}
function motion(mode,slot=0,back=false,profiles=false,drag=0){
 const {r,mem,put,get,run}=context(),frames=[];
 const [x,y]=cells[slot&7];
 const closing=mode==="back";
 for(const [i,value] of [[8,closing?96:32],[10,closing?38:36],[12,closing?133:192],[14,closing?66:19],
 [34,closing?19:x],[36,closing?38:y],[38,10],[60,closing?0:256],[92,closing?48:0],[140,56],[144,96]])put(work+i,value);
 put(5008,192);mem[state+8]=+!!profiles;
 mem[proc+184]=back?16:32;put(screen+20,back?-256:256);
 mem[work+28]=back?1:255;
 if(mode==="open"){put(state+6,90);put(work+114,-50);put(work+138,-50);}
 if(mode==="acquire")mem[work+29]=45;
 if(mode==="sheet")put(work+34,drag);
 for(let tick=1;tick<=48;tick++){
  r[6]=proc;r[5]=work;r[4]=state;r[1]=work;r[2]=proc;
  if(mode==="open"||mode==="close"){
   if(mode==="open")run(550452);
   else{r[1]=state;r[2]=work;r[3]=proc;run(548636);}
   frames.push({angle:mode==="open"&&mem[proc+2]?180:get(state+6),edge:get(work+114)});
  }else if(mode==="acquire"){
   r[1]=work;r[4]=proc;run(546356);frames.push({hidden:!!mem[work+31]});
   if(!mem[work+29])break;
  }else if(mode==="tab"){
   run(547076);frames.push({angle:mem[proc+2]?180:get(state+6),profiles:!!mem[state+8]});
  }else if(mode==="page"){
   run(548032,548180);frames.push({incoming:get(screen+20),outgoing:get(screen+8)});
  }else if(mode==="sheet"){
   run(533996,534192);frames.push({incoming:get(work+36),outgoing:get(work+34)});
  }else if(closing){
   r[1]=1;r[2]=1;
   if(get(work+92)>0)run(543452,543496);
   else run(543496,543680);
   frames.push({nameX:get(work+8),nameY:get(work+10),nameWidth:get(work+12),panel:get(work+14),x:get(work+34),y:get(work+36),offset:get(work+60),height:get(work+92)});
   if(get(work+60)===256&&get(work+14)===19)break;
  }else{
   run(544732);frames.push({nameX:get(work+8),nameY:get(work+10),nameWidth:get(work+12),panel:get(work+14),x:get(work+34),y:get(work+36),offset:get(work+60),height:get(work+92),width:get(work+38)});
  }
  if(!closing&&mem[proc+2])break;
 }
 if(frames.length===48)throw Error("ARM9 record transition "+mode);
 return frames;
}
return Object.freeze({navigate,selection,motion,cells});
})();

// ACTA reserves setup and completion ticks around the ARM9 motion blocks.
const recordProfile=Object.freeze({pageSize:8,columns:4,openFrames:12,changeFrames:10,pageFrames:16,closeFrames:10});
function createRecordSession(clock,phaseChanged=()=>{}){
 const scope=Symbol("court-record");let phase="closed",serial=0,owner=null;
 const set=p=>{phase=p;phaseChanged(p);};
 function reset(){serial++;clock.clearScope(scope);owner=null;set("closed");}
 function transition(from,via,to,frames,prepare,finish,track){
  if(phase!==from)return false;
  const token=++serial;set(via);
  try{prepare?.();}catch(e){reset();throw e;}
  if(token!==serial)return false;
  if(track)track.frames.forEach((sample,i)=>clock.setTimeout(()=>{
   if(token===serial)track.draw(sample);
  },(1+i+(track.delay||0))*clock.step,scope));
  // Finish only after the final ARM9-derived animation sample has been painted.
  const duration=track?Math.max(frames,track.frames.length+(track.delay||0)+1):frames;
  clock.setTimeout(()=>{if(token!==serial)return;if(to==="closed")owner=null;set(to);finish?.();},duration*clock.step,scope);
  return true;
 }
 return {
  open(context,prepare,finish,track){if(phase!=="closed")return false;owner=context;return transition("closed","opening","open",recordProfile.openFrames,prepare,finish,track);},
  change(prepare,finish,page=false,track){return transition("open","changing","open",track?.frames.length||(page?recordProfile.pageFrames:recordProfile.changeFrames),prepare,finish,track);},
  close(prepare,finish,track){return transition("open","closing","closed",recordProfile.closeFrames,prepare,finish,track);},
  blink(draw){
   const token=serial;
   recordARM9.motion("acquire").forEach((sample,i)=>clock.setTimeout(()=>{
    if(serial===token)draw(sample);
   },(i+1)*clock.step,scope));
  },
  reset,stats:()=>({phase,serial,owner})
 };
}
const recordNavigate=recordARM9.navigate;
// Evidence confirmation is an explicit one-shot action, bound to the
// snapshot at selection time. The caller validates live inventory and scene.
function recordTicket(owner,category,id,valid,commit){
 if(!owner||!["pruebas","perfiles"].includes(category)||typeof id!=="string"||!id||typeof valid!=="function"||typeof commit!=="function")throw Error("Presentación inválida");
 let used=false;
 return {category,id,confirm(){if(used)return false;used=true;if(!valid(owner,category,id))return false;commit(id);return true;},cancel(){used=true;}};
}
function recordKey(key,repeat,view,canPresent){
 if(!["grid","det","inspect"].includes(view))return null;
 if(repeat&&!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(key))return null;
 if(view==="inspect"){
  if(key==="Escape")return "inspectClose";
  if(key==="ArrowLeft")return "inspectPrevious";
  if(key==="ArrowRight"||key==="Enter"||key===" ")return "inspectNext";
  return null;
 }
 if(key==="Escape")return view==="det"?"back":"close";
 if(key==="Tab")return "tab";
 if(/^Arrow(Left|Right|Up|Down)$/.test(key))return key.slice(5).toLowerCase();
 if(key==="Enter"||key===" ")return view==="grid"?"detail":canPresent?"present":null;
 if(key==="p"||key==="P")return canPresent?"present":null;
 return null;
}
function guarded(owner,current,fn){
 let used=false;return (...args)=>{if(used||current()!==owner)return false;used=true;fn(...args);return true;};
}
// Experimental stepper: no commercial glyph decoding, no guessed unknown effects.
// A section-end commits the pending section; player and testimony halts are explicit.
function createFlow(parsed,host={}){
 const g=graph(parsed),sections=parsed.sections;
 let state={status:"idle"},pending=null,press=null,ticket=0;
 const snapshot=()=>({...state,...(state.options?{options:state.options.map(x=>({...x}))}:{}),pending:pending&&{...pending},press:press&&{flag:press.flag,target:{...press.target}},ticket});
 function enter(to){
  const index=sections[to.section]?.rows.findIndex(r=>r.offset===to.offset);
  if(index==null||index<0)throw Error("Destino fuera de instrucción");
  state={status:"running",section:to.section,index};pending=null;press=null;ticket++;
 }
 const ordinary=s=>g.target(128+s);
 function nextSection(){const to=pending??(state.section+1<sections.length?ordinary(state.section+1):null);if(to)enter(to);else{state.status="complete";ticket++;}}
 function step(){
  if(state.status!=="running")return false;
  const r=sections[state.section].rows[state.index++];
  try{
   if(!r)throw Error("Fin sin delimitador");
   host.trace?.({section:state.section,offset:r.offset,op:r.op});if(state.status!=="running")return false;
   if(r.glyph!==undefined){if(typeof host.glyph!=="function")throw Error("Falta adaptador glifo");host.glyph(r.glyph);return true;}
   const a=r.args;
   switch(r.op){
    case 0:break;
    case 13:nextSection();break;
    case 8:case 9:pending=null;state.status="choice";state.options=a.map(g.target);ticket++;break;
    case 10:pending=g.target(a[0]);state.status="page";ticket++;break;
    case 2:case 45:state.status="page";ticket++;break;
    case 46: // ARM9 0x020293e0 clears the page and yields without input.
     if(typeof host.clearPage!=="function")throw Error("Falta adaptador clearPage");
     host.clearPage();state.status="wait";state.frames=1;ticket++;break;
    case 44:pending=g.target(a[0]);break;
    case 54:pending=g.far.get(a[0]);if(!pending)throw Error("Salto lejano desconocido");break;
    case 15:press={target:g.target(a[0]),flag:a[1]};break;
    case 21:state.status="halt";ticket++;break;
    case 41:if(!host.questioning)throw Error("Falta adaptador questioning");host.questioning(a[0]);break;
    case 12:state.status="wait";state.frames=a[0];ticket++;break;
    default:if(typeof host.effect!=="function"||host.effect(r)!==true)throw Error("Opcode sin adaptador: "+r.op.toString(16));
   }
   return true;
  }catch(e){state.status="error";state.error=String(e);ticket++;return false;}
 }
 function resume(kind,value,token){
  if(token!==ticket)return false;
  if(state.status==="choice"&&kind==="choose"){
   if(!Number.isInteger(value)||!state.options[value])return false;
   pending=state.options[value];delete state.options;
  }else if(state.status==="page"&&kind==="advance"){}
  else if(state.status==="wait"&&kind==="elapsed"){if(!Number.isInteger(value)||value<state.frames)return false;delete state.frames;}
  else if(state.status==="halt"){
   if(kind==="press"&&press){enter(press.target);return true;}
   // Provisional navigation supported by the contiguous NDS testimony blocks
   // and the GBA questioning handler: next uses the declared/sequential destination.
   const group=press&&g.groups.find(g=>state.section>=g.start&&state.section<=g.end);
   if(kind==="next"&&group){const to=pending??(sections[state.section+1]?ordinary(state.section+1):null);if(!to)return false;enter(to);return true;}
   if(kind==="previous"&&group&&state.section>group.start){enter(ordinary(state.section-1));return true;}
   if(kind==="section"&&Number.isInteger(value)&&sections[value]){enter(ordinary(value));return true;}
   return false;
  }else return false;
  state.status="running";ticket++;return true;
 }
 return {start(s=0){enter(ordinary(s));},step,resume,stats:snapshot,cancel(){state.status="cancelled";pending=null;press=null;ticket++;}};
}
const api=Object.freeze({graph,input,moveIndex,returnIndex,presentationRoutes,resolvePresentation,recordProfile,recordARM9,createRecordSession,recordNavigate,recordTicket,recordKey,guarded,createFlow});
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.ACTA.ndsFlow=api;
})(globalThis);
