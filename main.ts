import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const K=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const t=[];let m,i=0;K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=[6,t[i++][5],[a,n()]];return a};
const R=()=>{const u=t[i++];
if(u[1])return[0,+u[1]];
if(u[2])return[0,u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){const[p,q=p]=u[3].replaceAll('$','').split(':').map(at);return[1,{a:Math.min(p[0],q[0]),b:Math.min(p[1],q[1]),c:Math.max(p[0],q[0]),d:Math.max(p[1],q[1])},p===q]}
if(u[4]){const w=u[4].toUpperCase(),a=[];if(!o('('))return({TRUE:[0,true],FALSE:[0,false]})[w]??[2,w];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return[5,w,a]}
const e=C();i++;return e};
const U=()=>(o('-')||o('+')?[3,t[i++][5],[U()]]:R());
const Y=()=>{let a=U();for(;o('%');i++)a=[4,0,[a]];return a};
const C=b(b(b(b(b(Y,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
return C()}
const E=Date.UTC(1899,11,30);
const D={e:'#DIV/0!'},V={e:'#VALUE!'},H={e:'#REF!'},S={e:'#NAME?'},Y={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'},X=v=>v&&typeof v.e=='string',F=x=>isFinite(x)?x:U;
let m;
function W(text){const A=new Map(),Z=[];for(const l of text.split('\n')){if(!l)continue;const[rf,t]=l.split('\t'),[c,r]=at(rf),x={};if(t[0]==='=')(x.a=P(t.slice(1))),Z.push(rf);else x.v=t[0]==="'"?t.slice(1):{TRUE:true,FALSE:false}[t]??(+t==t&&t!==''?+t:t);A.set(r*32+c,x)}
const G=new Map();for(const[k,x]of A)if(x.a){const s=new Set(),S=[x.a];while(S.length){const t=S.pop();if(t[0]===1){const q=t[1];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++){const k2=r*32+c,y=A.get(k2);if(y&&y.a)s.add(k2)}}else if(t[0]>2)S.push(...t[2])}G.set(k,s)}
const J=new Set();for(const k of G.keys()){const S=new Set([k]),Q=[k];while(Q.length){const w=Q.pop();for(const u of G.get(w))if(u===k)J.add(k);else if(!S.has(u)){S.add(u);Q.push(u)}}}
const g=(c,r)=>{const k=r*32+c,x=A.get(k);if(!x)return null;if(!x.a)return x.v;if(J.has(k))return C;if(x.v===void 0)x.v=ev(x.a)??0;return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:X(v)?v:typeof v=='boolean'?(v?1:0):((m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:V);
const T=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:1,FALSE:0})[v.toUpperCase()]??V;
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b)=>{if(a===null)a=[0,'',false][R(b)];if(b===null)b=[0,'',false][R(a)];const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const q=n=>n[0]===1?n[1]:null;
const L=n=>{const o=[];for(let r=n.b;r<=n.d;r++)for(let c=n.a;c<=n.c;c++)o.push(g(c,r));return o};
const M=a=>{const o=[];for(const n of a){const r=q(n);if(r)o.push(...L(r));else o.push(N(ev(n)))}const e2=o.find(X);return e2||o.filter(v=>typeof v=='number')};
const K2=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||R(x)!==R(v))continue;const o=O(x,v);if(!o){if(!t)return k;f=k}else if(t){if(t<0?o<0:o>0)break;f=k}}return f};
const u=a=>{const v=N(ev(a));return X(v)?v:Math.trunc(v)};
const z=(a,l,h)=>a.length<l||a.length>h;
const Y2=(a,k)=>{if(z(a,1,1))return V;let n=N(ev(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date(E+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const s=(a,l)=>{if(z(a,1,2))return V;const t=T(ev(a[0]));if(X(t))return t;const n=a.length===2?u(a[1]):1;if(X(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const Ag=(a,f)=>{const x=M(a);return X(x)?x:f(x)};
const Fn={
SUM:a=>Ag(a,x=>F(x.reduce((p,y)=>p+y,0))),
AVERAGE:a=>Ag(a,x=>x.length?F(x.reduce((p,y)=>p+y,0)/x.length):D),
MIN:a=>Ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>Ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const r=q(x);if(r)n+=L(r).filter(v=>typeof v=='number').length;else{const v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&NT.test(v))n++}}return n},
IF:a=>{if(z(a,2,3))return V;const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(z(a,3,4))return V;const v=ev(a[0]);if(X(v))return v;if(v===null)return Y;const r=q(a[1]);if(!r)return V;const c=u(a[2]);if(X(c))return c;const p=a.length===4?B(ev(a[3])):true;if(X(p))return p;if(c<1)return V;if(c>r.c-r.a+1)return H;const k=K2(v,L({a:r.a,b:r.b,c:r.a,d:r.d}),p?1:0);return k<0?Y:g(r.a+c-1,r.b+k)},
INDEX:a=>{if(z(a,2,3))return V;const r=q(a[0]);if(!r)return V;let w=u(a[1]);if(X(w))return w;let c=1;if(a.length===3){c=u(a[2]);if(X(c))return c}else if(r.b===r.d&&r.c>r.a){c=w;w=1}if(w<1||c<1)return V;if(w>r.d-r.b+1||c>r.c-r.a+1)return H;return g(r.a+c-1,r.b+w-1)},
MATCH:a=>{if(z(a,2,3))return V;const v=ev(a[0]);if(X(v))return v;if(v===null)return Y;const r=q(a[1]);if(!r)return V;let t=1;if(a.length===3){t=u(a[2]);if(X(t))return t;t=Math.sign(t)}if(r.b!==r.d&&r.a!==r.c)return Y;const k=K2(v,L(r),t);return k<0?Y:k+1},
CONCAT:a=>{let s='';for(const x of a){const r=q(x);for(const v of r?L(r):[ev(x)]){const t=T(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>s(a,1),RIGHT:a=>s(a,0),
LEN:a=>{if(z(a,1,1))return V;const t=T(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(z(a,3,3))return V;const p=a.map(u);for(const v of p)if(X(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return U;const j=(Date.UTC(y,m-1,d)-E)/864e5;return j<61||j>2958465||j!==j?U:j},
YEAR:a=>Y2(a,0),MONTH:a=>Y2(a,1),DAY:a=>Y2(a,2)};
function ev(n){const k=n[0];if(k===0)return n[1];if(k===1)return n[2]?g(n[1].a,n[1].b):V;if(k===2)return S;if(k===3){const v=ev(n[2][0]);if(n[1]==='+')return v;const x=N(v);return X(x)?x:x===0?0:-x}if(k===4){const x=N(ev(n[2][0]));return X(x)?x:x/100}if(k===5){const f=Fn[n[1]];return f?f(n[2]):S}
let o=n[1],a=ev(n[2][0]),b=ev(n[2][1]),p;if(X(a))return a;if(X(b))return b;if(o==='&')return T(a)+T(b);if('<><=>='.includes(o)){const r=O(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}const x=N(a);if(X(x))return x;const w=N(b);if(X(w))return w;if(o==='/')return w===0?D:F(x/w);if(o==='^')return x===0?w===0?U:w<0?D:0:(p=x**w)!==p?U:F(p);return F(o==='+'?x+w:o==='-'?x-w:x*w)}
const f2=v=>X(v)?v.e:({string:JSON.stringify(v),boolean:v?'TRUE':'FALSE',object:'0'})[typeof v]??''+v;
return Z.map(r=>`${r}\t${f2(g(at(r)[0],at(r)[1]))}\n`).join('')}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
