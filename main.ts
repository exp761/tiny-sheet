import F from"node:fs"
const{MAKEFUN_INPUT_DIR:A="/input",MAKEFUN_OUTPUT_DIR:B="/output"}=process.env
const EP=Date.UTC(1899,11,30),DM=864e5
const V0="#VALUE!",D0="#DIV/0!",N0="#NUM!",R0="#REF!",NA="#N/A",CI="#CIRC!",NE="#NAME?"
const E=c=>({e:c}),X=v=>v&&typeof v=="object"
const TH=v=>{if(X(v))throw v;return v}
const MN={SUM:0,AVERAGE:0,MIN:0,MAX:0,COUNT:0,IF:2,VLOOKUP:3,INDEX:2,MATCH:2,CONCAT:0,LEFT:1,RIGHT:1,LEN:1,DATE:3,YEAR:1,MONTH:1,DAY:1}
const MX={IF:3,VLOOKUP:4,INDEX:3,MATCH:3,LEFT:2,RIGHT:2}
let C,M,Y
function N(v){if(typeof v!=="string")return typeof v=="number"?v:typeof v=="boolean"?v?1:0:v===null?0:v;const t=v.trim();if(!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?%?$/i.test(t))return E(V0);return parseFloat(t)/(t.at(-1)==="%"?100:1)}
function W(v){return typeof v=="string"?v:v===null?"":typeof v=="boolean"?v?"TRUE":"FALSE":+v.toPrecision(15)+""}
function G(v){return typeof v=="boolean"?v:typeof v=="number"?v!==0:v===null?false:X(v)?v:{true:true,false:false}[v.toLowerCase()]??E(V0)}
function Q(a,b){
let r=typeof a=="number"?0:typeof a=="string"?1:2,t=typeof b=="number"?0:typeof b=="string"?1:2
if(a===null){a=t===0?0:t===1?"":false;r=t}
if(b===null){b=r===0?0:r===1?"":false;t=r}
if(r!==t)return r<t?-1:1;if(r===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function K(s){return s.match(/"([^"]|"")*"|[A-Za-z$][\w$]*|\d+\.?\d*|\.\d+|<>|<=|>=|\S/g)||[]}
const PR={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5}
let L,P
function pk(){return L[P]}
function nx(){return L[P++]}
function pe(m){const t=nx();let l=t==="-"||t==="+"?["u",t,pe(6)]:pp(t);for(;;){const q=pk();if(q==="%"){nx();l=["u","%",l];continue}const pr=PR[q];if(!(pr>=m))break;nx();l=["o",q,l,pe(pr+1)]}return l}
function RF(t){const m=/^\$?([A-Z])\$?(\d+)$/.exec(t);return m&&m[2][0]>"0"&&m[2]<1000?[m[1].charCodeAt(0)-65,+m[2]-1]:null}
function pp(t){
if(!t)return["x","",[]]
if(t[0]=='"')return["s",t.slice(1,-1).replace(/""/g,'"')]
const m=RF(t)
if(m){
const c=m[0],r=m[1]
if(pk()===":"){nx();const u=nx(),n=RF(u);if(n){const c2=n[0],r2=n[1];return["g",c<c2?c:c2,r<r2?r:r2,c>c2?c:c2,r>r2?r:r2]}return["x","",[]]}
return["r",c,r]
}
if(/^(\d|\.\d)/.test(t))return["n",+t]
if(t==="("){const e=pe(0);if(pk()===")")nx();return e}
if(/[A-Za-z]/.test(t[0])){
if(pk()==="("){nx();const a=[];while(pk()!==")"){a.push(pe(0));if(pk()===",")nx()}if(pk()===")")nx();const nm=t.toUpperCase();return nm in MN?["c",nm,a]:["x",nm,a]}
const u=t.toUpperCase()
if(u==="TRUE"||u==="FALSE")return["b",u==="TRUE"]
return["x",t,[]]
}
return["x","",[]]
}
function V(c,r){return Z(c+","+r)}
function Z(k){
if(Y.has(k))return E(CI)
if(k in M)return M[k]
const cl=C[k]
if(!cl)return null
if(!cl.f)return cl.v
let v
try{v=H(cl.f)}catch(e){v=X(e)?e:E(V0)}
if(v===null)v=0
M[k]=v
return v
}
function H(n){
const k=n[0]
if(n.length===2)return n[1]
if(k==="r")return V(n[1],n[2])
if(k==="g")return E(V0)
if(k==="x")return E(NE)
if(k==="u"){const e=H(n[2]);if(n[1]==="+")return TH(e);const v=TH(N(e));return n[1]==="%"?v/100:v===0?0:-v}
if(k==="c")return FC(n[1],n[2])
return D(n[1],n[2],n[3])
}
function D(op,a,b){
if(op==="&")return W(TH(H(a)))+W(TH(H(b)))
if(PR[op]===1){
const x=TH(H(a)),y=TH(H(b))
const c=Q(x,y)
return{"=":c===0,"<>":c!==0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[op]
}
const x=TH(N(H(a))),y=TH(N(H(b)))
const z={"+":x+y,"-":x-y,"*":x*y,"/":y===0?E(D0):x/y,"^":x===0?(y===0?E(N0):y<0?E(D0):0):x**y}[op]
if(X(z))return z
if(!Number.isFinite(z))return E(N0)
return z
}
function J(a){
if(a[0]==="r")return[V(a[1],a[2])]
if(a[0]==="g"){const o=[];for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++)o.push(V(c,r));return o}
return[H(a)]
}
function Lk(l,v,ty){
let f=-1
for(let i=0;i<l.length;i++){
const w=l[i]
if(w===null||X(w)||typeof w!==typeof v)continue
const c=Q(w,v)
const ok=ty===0?c===0:ty===1?c<=0:c>=0
if(ok){if(ty===0)return i;f=i}else if(ty!==0)break
}
return f
}
function NI(a){return Math.trunc(TH(N(H(a))))}
function GN(nm,g){
let s=0,c=0,mn=Infinity,mx=-Infinity
const ad=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v}
for(const a of g){
if(a[0]==="r"||a[0]==="g"){
for(const v of J(a)){
if(X(v))throw v
if(typeof v==="number")ad(v)
}
}else ad(TH(N(H(a))))
}
return{SUM:Number.isFinite(s)?s:E(N0),AVERAGE:c===0?E(D0):Number.isFinite(s/c)?s/c:E(N0),MIN:c===0?0:mn,MAX:c===0?0:mx}[nm]
}
function TB(a){if(a[0]==="r")return[a[1],a[2],a[1],a[2]];if(a[0]==="g")return a.slice(1);throw E(V0)}
function CK(s){if(s<61||s>2958465)throw E(N0);return s}
function FC(nm,g){
const n=g.length
if(n<MN[nm]||n>(MX[nm]||1/0))return E(V0)
switch(nm){
case"SUM":case"AVERAGE":case"MIN":case"MAX":
try{return GN(nm,g)}catch(e){return X(e)?e:E(V0)}
case"COUNT":{
let c=0
for(const a of g){
if(a[0]==="r"||a[0]==="g"){for(const v of J(a))if(typeof v==="number")c++}
else{try{const v=H(a);if(typeof v==="number"||typeof v==="boolean"||typeof v==="string"&&!X(N(v)))c++}catch(e){}}
}
return c
}
case"IF":
return TH(G(H(g[0])))?H(g[1]):g.length>2?H(g[2]):false
case"CONCAT":{
let s=""
for(const a of g)for(const v of J(a))s+=W(TH(v))
return s
}
case"LEFT":case"RIGHT":case"LEN":{
const s=W(TH(H(g[0])))
if(nm==="LEN")return s.length
const nn=g.length>1?NI(g[1]):1
if(nn<0)return E(V0)
return nm==="LEFT"?s.slice(0,nn):nn===0?"":s.slice(-nn)
}
case"DATE":{
const y=NI(g[0]),mo=NI(g[1]),d=NI(g[2])
if(y<1900||y>9999)return E(N0)
return CK((Date.UTC(y,mo-1,d)-EP)/DM)
}
case"YEAR":case"MONTH":case"DAY":{
const s=CK(NI(g[0]))
const dt=new Date(EP+s*DM)
return nm==="YEAR"?dt.getUTCFullYear():nm==="MONTH"?dt.getUTCMonth()+1:dt.getUTCDate()
}
case"VLOOKUP":{
const v=TH(H(g[0]));if(v===null)throw E(NA)
const rc=TB(g[1])
const col=NI(g[2])
const ap=g.length>3?TH(G(H(g[3]))):true
if(col<1)return E(V0)
const w=rc[2]-rc[0]+1
if(col>w)return E(R0)
const l=[]
for(let r=rc[1];r<=rc[3];r++)l.push(V(rc[0],r))
const ix=Lk(l,v,ap?1:0)
return ix<0?E(NA):V(rc[0]+col-1,rc[1]+ix)
}
case"MATCH":{
const v=TH(H(g[0]));if(v===null)throw E(NA)
const rc=TB(g[1])
const ty=g.length>2?Math.sign(NI(g[2])):1
const h=rc[3]-rc[1]+1,w=rc[2]-rc[0]+1
if(h>1&&w>1)return E(NA)
const l=[]
for(let r=rc[1];r<=rc[3];r++)for(let c=rc[0];c<=rc[2];c++)l.push(V(c,r))
const ix=Lk(l,v,ty)
return ix<0?E(NA):ix+1
}
case"INDEX":{
const rc=TB(g[0])
const a=NI(g[1])
let row=a,col=1
if(g.length===2&&rc[3]===rc[1]&&rc[2]>rc[0]){row=1;col=a}
else if(g.length>2)col=NI(g[2])
if(row<1||col<1)return E(V0)
if(row>rc[3]-rc[1]+1||col>rc[2]-rc[0]+1)return E(R0)
return V(rc[0]+col-1,rc[1]+row-1)
}
}
return E(V0)
}
function RI(n,o){
const k=n[0]
if(k==="r"){o.push(n[1]+","+n[2]);return}
if(k==="g"){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(c+","+r);return}
const ch=k==="c"||k==="x"?n[2]:n.slice(2)
for(const a of ch)RI(a,o)
}
function RB(wb){
C={};M={}
for(const line of wb.split("\n")){
if(!line)continue
const t=line.indexOf("\t"),ref=line.slice(0,t),ct=line.slice(t+1),m=/^([A-Z])(\d+)$/.exec(ref)
if(!m)continue
const c=m[1].charCodeAt(0)-65,r=+m[2]-1,k=c+","+r
if(ct[0]==="="){
let a
try{L=K(ct.slice(1));P=0;a=pe(0)}catch(e){a=["x","",[]]}
C[k]={f:a,ref}
}else C[k]={v:ct[0]==="'"?ct.slice(1):ct==="TRUE"?true:ct==="FALSE"?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}
}
const aj={}
for(const k in C){const cl=C[k];if(!cl.f)continue;const o=[];RI(cl.f,o);aj[k]=o}
Y=new Set()
for(const k of Object.keys(aj)){
const s=new Set(),t=[...aj[k]]
while(t.length){const u=t.pop();if(u===k){Y.add(k);break}if(!s.has(u)){s.add(u);t.push(...(aj[u]||[]))}}
}
let o=""
for(const k in C){const cl=C[k];if(!cl.f)continue;const v=Z(k);o+=cl.ref+"\t"+(typeof v=="number"||typeof v=="string"?JSON.stringify(v):typeof v=="boolean"?v?"TRUE":"FALSE":v.e)+"\n"}
return o
}
for(const id of F.readdirSync(A)){
F.mkdirSync(B+"/"+id,{recursive:true})
F.writeFileSync(B+"/"+id+"/values.txt",RB(F.readFileSync(A+"/"+id+"/workbook.txt","utf8")))
}
