import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)],fl=Math.floor;
function P(s){const t=[];let m,i=0;K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))t.push([...m]);
const o=v=>t[i]?.[5]===v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const R=()=>{const u=t[i++];
if(u[1])return['l',+u[1]];
if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){const[p,q=p]=u[3].replaceAll('$','').split(':').map(at);return['g',{a:Math.min(p[0],q[0]),b:Math.min(p[1],q[1]),c:Math.max(p[0],q[0]),d:Math.max(p[1],q[1])},p===q]}
if(u[4]){const w=u[4].toUpperCase(),a=[];if(!o('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}
const e=C();i++;return e};
const U=()=>(o('-')||o('+')?['n',t[i++][5],U()]:R());
const Y=()=>{let a=U();for(;o('%');i++)a=['p',a];return a};
const C=b(b(b(b(b(Y,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return C()}
const D=(y,m,d)=>{y-=m<=2?1:0;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const V=z=>{z+=719468;const e=fl(z/146097),d=z-e*146097,o=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),y=d-(365*o+fl(o/4)-fl(o/100)),p=fl((5*y+2)/153),m=p+(p<10?3:-9);return[o+e*400+(m<=2?1:0),m,y-fl((153*p+2)/5)+1]};
const Q=D(1899,12,30);
const e=c=>({e:c}),X=v=>v&&typeof v.e=='string',F=x=>Number.isFinite(x)?x:e('#NUM!');
let m;
function W(text){const A=new Map(),Z=[];for(const l of text.split('\n')){if(!l)continue;const[rf,t]=l.split('\t'),[c,r]=at(rf),x={};if(t[0]==='=')(x.a=P(t.slice(1))),Z.push(rf);else x.v=t[0]==="'"?t.slice(1):t==='TRUE'?true:t==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t;A.set(r*32+c,x)}
const G=new Map();for(const[k,x]of A)if(x.a){const s=new Set();(function n(t){if(t[0]==='g'){const q=t[1];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++){const k2=r*32+c,y=A.get(k2);if(y&&y.a)s.add(k2)}}else if(t[0]==='b'){n(t[2]);n(t[3])}else if(t[0]==='n')n(t[2]);else if(t[0]==='p')n(t[1]);else if(t[0]==='f')for(const a of t[2])n(a)})(x.a);G.set(k,s)}
const J=new Set();for(const k of G.keys()){const S=new Set([k]),T=[...G.get(k)];let f=0;while(T.length){const w=T.pop();if(w===k){f=1;break}if(!S.has(w)){S.add(w);for(const u of G.get(w))T.push(u)}}if(f)J.add(k)}
const g=(c,r)=>{const x=A.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(J.has(r*32+c))return e('#CIRC!');if(x.v===void 0)x.v=ev(x.a)??0;return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:X(v)?v:typeof v=='boolean'?(v?1:0):((m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:e('#VALUE!'));
const T=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:e('#VALUE!'))(v.toUpperCase());
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;else b=typeof a=='number'?0:typeof a=='string'?'':false}const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const q=n=>n[0]==='g'?n[1]:null;
const L=n=>{const o=[];for(let r=n.b;r<=n.d;r++)for(let c=n.a;c<=n.c;c++)o.push(g(c,r));return o};
const M=a=>{const o=[];for(const n of a){const r=q(n);if(r){for(const v of L(r)){if(X(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(X(v))return v;o.push(v)}}return o};
const S=(a,b)=>a!==null&&b!==null&&!X(a)&&!X(b)&&R(a)===R(b);
const K2=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!S(x,v))continue;const o=O(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const H=v=>X(v)?v:Math.trunc(v);
const Y2=(a,k)=>{if(a.length!==1)return e('#VALUE!');let n=N(ev(a[0]));if(X(n))return n;n=fl(n);return n<61||n>2958465?e('#NUM!'):V(n+Q)[k]};
const s=(a,l)=>{if(a.length<1||a.length>2)return e('#VALUE!');const t=T(ev(a[0]));if(X(t))return t;const n=a.length===2?H(N(ev(a[1]))):1;if(X(n))return n;if(n<0)return e('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)};
const Fn={
SUM:a=>{const x=M(a);return X(x)?x:F(x.reduce((p,y)=>p+y,0))},
AVERAGE:a=>{const x=M(a);return X(x)?x:x.length?F(x.reduce((p,y)=>p+y,0)/x.length):e('#DIV/0!')},
MIN:a=>{const x=M(a);return X(x)?x:x.length?x.reduce((p,y)=>y<p?y:p):0},
MAX:a=>{const x=M(a);return X(x)?x:x.length?x.reduce((p,y)=>y>p?y:p):0},
COUNT:a=>{let n=0;for(const x of a){const r=q(x);if(r){for(const v of L(r))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!X(N(v)))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return e('#VALUE!');const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return e('#VALUE!');const v=ev(a[0]);if(X(v))return v;if(v===null)return e('#N/A');const r=q(a[1]);if(!r)return e('#VALUE!');const c=H(N(ev(a[2])));if(X(c))return c;const p=a.length===4?B(ev(a[3])):true;if(X(p))return p;if(c<1)return e('#VALUE!');if(c>r.c-r.a+1)return e('#REF!');const k=K2(v,L({a:r.a,b:r.b,c:r.a,d:r.d}),p?1:0);return k<0?e('#N/A'):g(r.a+c-1,r.b+k)},
INDEX:a=>{if(a.length<2||a.length>3)return e('#VALUE!');const r=q(a[0]);if(!r)return e('#VALUE!');let w=H(N(ev(a[1])));if(X(w))return w;let c=1;if(a.length===3){c=H(N(ev(a[2])));if(X(c))return c}else if(r.b===r.d&&r.c>r.a){c=w;w=1}if(w<1||c<1)return e('#VALUE!');if(w>r.d-r.b+1||c>r.c-r.a+1)return e('#REF!');return g(r.a+c-1,r.b+w-1)},
MATCH:a=>{if(a.length<2||a.length>3)return e('#VALUE!');const v=ev(a[0]);if(X(v))return v;if(v===null)return e('#N/A');const r=q(a[1]);if(!r)return e('#VALUE!');let t=1;if(a.length===3){t=H(N(ev(a[2])));if(X(t))return t;t=Math.sign(t)}if(r.b!==r.d&&r.a!==r.c)return e('#N/A');const k=K2(v,L(r),t);return k<0?e('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const r=q(x);for(const v of r?L(r):[ev(x)]){const t=T(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>s(a,1),RIGHT:a=>s(a,0),
LEN:a=>{if(a.length!==1)return e('#VALUE!');const t=T(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(a.length!==3)return e('#VALUE!');const p=[];for(const x of a){const v=H(N(ev(x)));if(X(v))return v;p.push(v)}const[y,m2,d]=p;if(y<1900||y>9999)return e('#NUM!');const t=y*12+m2-1,yy=fl(t/12),z=D(yy,t-yy*12+1,1)+d-1-Q;return z<61||z>2958465?e('#NUM!'):z},
YEAR:a=>Y2(a,0),MONTH:a=>Y2(a,1),DAY:a=>Y2(a,2)};
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?g(n[1].a,n[1].b):e('#VALUE!');if(k==='m')return e('#NAME?');if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return X(x)?x:x===0?0:-x}if(k==='p'){const x=N(ev(n[1]));return X(x)?x:x/100}if(k==='f'){const f=Fn[n[1]];return f?f(n[2]):e('#NAME?')}return y(n[1],ev(n[2]),ev(n[3]))}
function y(o,a,b){if(o==='&'){const s=T(a);if(X(s))return s;const t=T(b);return X(t)?t:s+t}if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(X(a))return a;if(X(b))return b;const r=O(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0}const x=N(a);if(X(x))return x;const w=N(b);if(X(w))return w;if(o==='+')return F(x+w);if(o==='-')return F(x-w);if(o==='*')return F(x*w);if(o==='/')return w===0?e('#DIV/0!'):F(x/w);if(x===0&&w===0)return e('#NUM!');if(x===0&&w<0)return e('#DIV/0!');const p=Math.pow(x,w);return Number.isNaN(p)?e('#NUM!'):F(p)}
const f2=v=>X(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v===null?'0':String(v===0?0:v);
return Z.map(r=>`${r}\t${f2(g(at(r)[0],at(r)[1]))}\n`).join('')}
for(const id of readdirSync(I).sort()){mkdirSync(join(O,id),{recursive:true});writeFileSync(join(O,id,'values.txt'),W(readFileSync(join(I,id,'workbook.txt'),'utf8')))}
