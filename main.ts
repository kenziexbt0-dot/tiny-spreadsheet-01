import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D={e:'#DIV/0!'},X={e:'#VALUE!'},G={e:'#REF!'},Y={e:'#NAME?'},A={e:'#N/A'},Q={e:'#NUM!'},J={e:'#CIRC!'};
let m;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const pr={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5,'%':6};
const fl=Math.floor;
function DFC(y,M,d){y-=M<=2?1:0;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*((M+9)%12)+2)/5)+d-1-719468;}
function CFD(z){z+=719468;const e=fl(z/146097),o=z-e*146097,y=fl((o-fl(o/1460)+fl(o/36524)-fl(o/146096))/365),dy=o-(365*y+fl(y/4)-fl(y/100)),p=fl((5*dy+2)/153),M=(p+2)%12+1;return[y+e*400+(M<=2?1:0),M,dy-fl((153*p+2)/5)+1];}
const EP=DFC(1899,12,30);
const N=v=>typeof v==='number'?v:v===null?0:v&&v.e?v:typeof v==='boolean'?+v:(m=NR.exec(v))?+m[1]/(m[2]?100:1):X;
const S=v=>typeof v==='string'?v:v===null?'':v&&v.e?v:typeof v==='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v==='boolean'?v:v&&v.e?v:v===null?false:typeof v==='number'?!!v:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:X;
const fin=x=>isFinite(x)?x:Q;
const W=v=>v&&v.e?v:Math.trunc(v);
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
function ord(a,b){if(a===null&&b===null)return 0;if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const r=rk(a),s=rk(b);if(r!==s)return r<s?-1:1;if(r===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}
function lookup(v,l,t){let f=-1;const r=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||x&&x.e||rk(x)!==r)continue;const o=ord(x,v);if(!t){if(!o)return k;}else if(t*o<=0)f=k;else break;}return f;}
function P(s){
const T=[];TR.lastIndex=0;
while(TR.lastIndex<s.length&&(m=TR.exec(s)))T.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[1,m[3]]:m[4]?[2,m[4].toUpperCase()]:[3,m[5]]);
let i=0;
const op=v=>T[i]&&T[i][0]===3&&T[i][1]===v;
const rc=s=>{const q=/\$?([A-Z])\$?(\d+)/.exec(s);return[q[1].charCodeAt(0)-64,+q[2]];};
function E(p){let a=u();for(;;){const t=T[i];if(!t||t[0]!==3)break;const o=t[1],q=pr[o]||0;if(!q||q<p)break;i++;if(o==='%'){a=[7,a];continue;}a=[5,o,a,E(q+1)];}return a;}
const u=()=>op('-')||op('+')?[6,T[i++][1],u()]:R();
function R(){const t=T[i++];if(t[0]===0)return[0,t[1]];if(t[0]===1){const p=t[1].split(':'),a=rc(p[0]);if(p.length===1)return[1,a[0],a[1]];const b=rc(p[1]);return[2,a[0],a[1],b[0],b[1]];}if(t[0]===2){if(op('(')){i++;const a=[];while(!op(')')){a.push(E(1));if(op(','))i++;else break;}i++;return[4,t[1],a];}if(t[1]==='TRUE')return[0,true];if(t[1]==='FALSE')return[0,false];return[3,t[1]];}const e=E(1);i++;return e;}
return E(1);
}
function K(text){
const M=new Map();
for(const L of text.split('\n')){if(!L)continue;const t=L.indexOf('\t'),f=L.slice(0,t),s=L.slice(t+1),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r,ref:f};if(s[0]==='='){x.a=P(s.slice(1));}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(r*32+c,x);}
const Fm=[...M.values()].filter(x=>x.a);
for(const f of Fm){const d=new Set(),st=[f.a];while(st.length){const n=st.pop();if(n[0]===1){const g=M.get(n[2]*32+n[1]);if(g&&g.a)d.add(g);}else if(n[0]===2){for(const g of Fm)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])d.add(g);}else if(n[0]===4){for(const a of n[2])st.push(a);}else if(n[0]===5){st.push(n[2],n[3]);}else if(n[0]===6){st.push(n[2]);}else if(n[0]===7){st.push(n[1]);}}f.d=[...d];}
const circ=new Set();
for(const f of Fm){const s=new Set();const go=g=>g===f&&s.size?1:s.has(g)?0:(s.add(g),g.d.some(go));if(go(f))circ.add(f);}
function V(c,r){const x=M.get(r*32+c);if(!x||!x.a)return x?x.v:null;if(circ.has(x))return J;if(x.v===undefined)x.v=ev(x.a)??0;return x.v;}
const rect=n=>n[0]===2?n.slice(1):n[0]===1?[n[1],n[2],n[1],n[2]]:null;
function cells(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o;}
const sm=a=>a.reduce((s,y)=>s+y,0);
const U=(a,f)=>{const o=[];for(const x of a){const q=rect(x);if(q){for(const v of cells(q)){if(v&&v.e)return v;if(typeof v==='number')o.push(v);}}else{const v=N(ev(x));if(v&&v.e)return v;o.push(v);}}return f(o);};
function side(a,l){const t=S(ev(a[0]));if(t&&t.e)return t;const n=a[1]?W(N(ev(a[1]))):1;if(n&&n.e)return n;if(n<0)return X;return l?t.slice(0,n):n===0?'':t.slice(-n);}
function part(a,k){let n=N(ev(a[0]));if(n&&n.e)return n;if((n=fl(n))<61||n>2958465)return Q;return CFD(n+EP)[k];}
const H={
SUM:a=>U(a,x=>fin(sm(x))),
AVERAGE:a=>U(a,x=>x.length?fin(sm(x)/x.length):D),
MIN:a=>U(a,x=>x.length?Math.min(...x):0),
MAX:a=>U(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of cells(q))typeof v==='number'&&n++;}else{const v=ev(x);if(typeof v==='number'||typeof v==='boolean')n++;else if(typeof v==='string'&&!((m=N(v))&&m.e))n++;}}return n;},
IF:a=>{const c=B(ev(a[0]));if(c&&c.e)return c;return c?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);if(v&&v.e)return v;if(v===null)return A;const q=rect(a[1]);if(!q)return X;const col=W(N(ev(a[2])));if(col&&col.e)return col;const ap=a[3]?B(ev(a[3])):true;if(ap&&ap.e)return ap;if(col<1)return X;if(col>q[2]-q[0]+1)return G;const i=lookup(v,cells([q[0],q[1],q[0],q[3]]),ap?1:0);if(i<0)return A;return V(q[0]+col-1,q[1]+i);},
INDEX:a=>{const q=rect(a[0]);if(!q)return X;let row=W(N(ev(a[1])));if(row&&row.e)return row;let col=a[2]?W(N(ev(a[2]))):1;if(col&&col.e)return col;if(!a[2]&&q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}if(row<1||col<1)return X;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return G;return V(q[0]+col-1,q[1]+row-1);},
MATCH:a=>{const v=ev(a[0]);if(v&&v.e)return v;if(v===null)return A;const q=rect(a[1]);if(!q)return X;let t=a[2]?W(N(ev(a[2]))):1;if(t&&t.e)return t;if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lookup(v,cells(q),Math.sign(t));return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cells(q):[ev(x)]){const t=S(v);if(t&&t.e)return t;s+=t;}}return s;},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{const t=S(ev(a[0]));return t&&t.e?t:t.length;},
DATE:a=>{const p=a.map(x=>W(N(ev(x))));for(const v of p)if(v&&v.e)return v;if(p[0]<1900||p[0]>9999)return Q;const mo=p[0]*12+p[1]-1,yy=fl(mo/12),s=DFC(yy,mo-yy*12+1,1)+p[2]-1-EP;return s<61||s>2958465?Q:s;},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2)};
const fn=n=>{const f=H[n[1]];return f?f(n[2]):Y;};
const ng=n=>{if(n[1]==='+')return ev(n[2]);const x=N(ev(n[2]));return x&&x.e?x:-x||0;};
const pc=n=>{const x=N(ev(n[1]));return x&&x.e?x:x/100;};
const ED=[n=>n[1],n=>V(n[1],n[2]),()=>X,()=>Y,fn,n=>bi(n[1],n[2],n[3]),ng,pc];
const ev=n=>ED[n[0]](n);
function bi(o,a,b){const x=ev(a);if(o==='&'){const s=S(x);if(s&&s.e)return s;const t=S(ev(b));return t&&t.e?t:s+t;}if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(x&&x.e)return x;const y=ev(b);if(y&&y.e)return y;const d=ord(x,y);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0;}const u=N(x);if(u&&u.e)return u;const v=N(ev(b));if(v&&v.e)return v;if(o==='/')return v===0?D:fin(u/v);if(o==='^'){if(u===0)return v===0?Q:v<0?D:0;const p=Math.pow(u,v);return isNaN(p)?Q:fin(p);}return fin(o==='+'?u+v:o==='-'?u-v:u*v);}
const g=v=>v&&v.e?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):(v||0)+'';
return Fm.map(x=>x.ref+'\t'+g(V(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I))try{fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',K(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}catch{}
