import fs from'node:fs';
const E=c=>({e:c}),e=v=>v?.e;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TRX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
const k=s=>{s=s.trim();const t=[];let a=0;while(a<s.length){TRX.lastIndex=a;const m=TRX.exec(s);if(!m)throw 0;a=TRX.lastIndex;const q=m.slice(1),j=q.findIndex(x=>x);t.push([j,q[j]])}return t};
const g=s=>[s.charCodeAt()-64,+s.slice(1)];
const p=src=>{const ts=k(src);let i=0;const is=v=>ts[i]?.[0]==4&&ts[i][1]==v;const n=(x,y)=>x<y?[x,y]:[y,x];const pr=()=>{const t=ts[i++];if(!t)throw 0;if(t[0]==0)return ['l',+t[1]];if(t[0]==1)return ['l',t[1].slice(1,-1).replaceAll('""','"')];if(t[0]==2){const a=g(t[1].replaceAll('$',''));if(is(':')){i++;const b=g(ts[i++][1].replaceAll('$',''));const j=n(a[0],b[0]),k2=n(a[1],b[1]);return ['g',j[0],k2[0],j[1],k2[1]]}return ['r',a[0],a[1]]}if(t[0]==3){const u=t[1].toUpperCase();if(is('(')){i++;const a=[];while(!is(')')){a.push(xc(1));if(is(','))i++}if(!is(')'))throw 0;i++;return ['f',u,a]}if(u=='TRUE'||u=='FALSE')return ['l',u=='TRUE'];return ['n',u]}if(t[1]=='('){const z=xc(1);if(!is(')'))throw 0;i++;return z}throw 0};const pc=()=>{let a=is('-')||is('+')?['u',ts[i++][1],pc()]:pr();while(is('%')){i++;a=['p',a]}return a};const xc=m=>{let a=pc();while(ts[i]?.[0]==4){const o=ts[i][1],q='=<>'.includes(o[0])?1:o=='&'?2:'+-'.includes(o)?3:'*/'.includes(o)?4:o=='^'?5:0;if(q<m)break;i++;a=['b',o,a,xc(q+1)]}return a};const tr=xc(1);if(i<ts.length)throw 0;return tr};
function s(cells){
const m=[];for(const cl of cells){const t=cl.t,f=t[0]=='=';m[cl.r*32+cl.c]={...cl,f,a:f?p(t.slice(1)):null,v:f?undefined:t[0]=="'"?t.slice(1):t=='TRUE'?true:t=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t}}
const y=m.filter(x=>x.f);
const w=n=>{const s2=new Set();const r=t=>{if(t[0]=='r'){const g2=m[t[2]*32+t[1]];if(g2&&g2.f)s2.add(g2)}else if(t[0]=='g'){for(const g2 of y)if(g2.c>=t[1]&&g2.c<=t[3]&&g2.r>=t[2]&&g2.r<=t[4])s2.add(g2)}else for(const x of t)if(Array.isArray(x))r(x)};r(n);return s2};
const c=new Set();const d=(r,x,s2)=>{for(const z of w(x.a)){if(z==r)c.add(r);else if(!s2.has(z)){s2.add(z);d(r,z,s2)}}};for(const x of y)d(x,x,new Set());
function v(cc,rr){const x=m[rr*32+cc];if(!x)return null;if(c.has(x))return E('#CIRC!');if(!x.f)return x.v;return x.v===undefined?x.v=V(x.a)??0:x.v}
const F=x=>isFinite(x)?x:E('#NUM!');
const N=z=>typeof z=='number'?z:z==null?0:e(z)?z:typeof z=='boolean'?+z:(q=>q?q[2]?+q[1]/100:+q[1]:E('#VALUE!'))(NR.exec(z));
const T=z=>typeof z=='string'?z:z===null?'':e(z)?z:typeof z=='boolean'?z?'TRUE':'FALSE':''+(+z.toPrecision(15));
const B=z=>typeof z=='boolean'?z:e(z)?z:z==null?false:typeof z=='number'?z!=0:/^true$/i.test(z)?true:/^false$/i.test(z)?false:E('#VALUE!');
const K=z=>typeof z=='number'?0:typeof z=='string'?1:2;
const O=(a,b)=>{const q=(x,y)=>x<y?-1:x>y?1:0,B2=(x,y)=>x===null?(typeof y=='number'?0:typeof y=='string'?'':false):x;a=B2(a,b);b=B2(b,a);const ra=K(a),rb=K(b);return ra!=rb?ra<rb?-1:1:ra==1?q(a.toLowerCase(),b.toLowerCase()):q(Number(a),Number(b))};
const Q=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const C=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(v(c,r));return o};
const L=(z,l,t)=>{let f2=-1,j=-1;for(const x of l){j++;if(x===null||z===null||e(x)||e(z)||K(x)!=K(z))continue;const o=O(x,z);if(t==0){if(o==0)return j}else if(t==1?o<=0:o>=0)f2=j;else break}return f2};
const X=n=>(q=>e(q)?q:Math.trunc(q))(N(V(n)));
const A=(a,op)=>{const x=[];for(const y of a){const q=Q(y),vs=q?C(q):[N(V(y))];for(const z of vs){if(e(z))return z;if(!q||typeof z=='number')x.push(z)}}if(!x.length)return op==3?E('#DIV/0!'):0;let s3=op==1||op==2?x[0]:0;for(const n of x)s3=op==1?Math.min(s3,n):op==2?Math.max(s3,n):s3+n;return op==3?F(s3/x.length):op==0?F(s3):s3};
function Y(a,l){const t=T(V(a[0]));if(e(t))return t;const n=a[1]?X(a[1]):1;if(e(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)}
function Z(a,j){let n=N(V(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');const t=new Date((n-25569)*864e5).toISOString();return +t.slice([0,5,8][j],[4,7,10][j])}
const H={
SUM:a=>A(a,0),
AVERAGE:a=>A(a,3),
MIN:a=>A(a,1),
MAX:a=>A(a,2),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);for(const z of q?C(q):[V(x)]){if(typeof z=='number')n++;else if(!q&&(typeof z=='boolean'||typeof z=='string'&&!e(N(z))))n++}}return n},
IF:[2,3,a=>{const z=B(V(a[0]));if(e(z))return z;return z?V(a[1]):a.length==3?V(a[2]):false}],
VLOOKUP:[3,4,a=>{const z=V(a[0]);if(e(z))return z;if(z===null)return E('#N/A');const q=Q(a[1]);if(!q)return E('#VALUE!');const col=X(a[2]);if(e(col))return col;const ap=a.length==4?B(V(a[3])):true;if(e(ap))return ap;if(col<1||col>q[3]-q[1]+1)return E(col<1?'#VALUE!':'#REF!');const k2=L(z,C(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return k2<0?E('#N/A'):v(q[1]+col-1,q[2]+k2)}],
INDEX:[2,3,a=>{const q=Q(a[0]);if(!q)return E('#VALUE!');let row=X(a[1]),col=a.length==3?X(a[2]):1;if(e(row))return row;if(e(col))return col;if(a.length<3&&q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return E('#VALUE!');if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return E('#REF!');return v(q[1]+col-1,q[2]+row-1)}],
MATCH:[2,3,a=>{const z=V(a[0]);if(e(z))return z;if(z===null)return E('#N/A');const q=Q(a[1]);if(!q)return E('#VALUE!');let t=a.length==3?X(a[2]):1;if(e(t))return t;if(q[2]!=q[4]&&q[1]!=q[3])return E('#N/A');const k2=L(z,C(q),Math.sign(t));return k2<0?E('#N/A'):k2+1}],
CONCAT:a=>{let s3='';for(const x of a){const q=Q(x);for(const z of q?C(q):[V(x)]){const t=T(z);if(e(t))return t;s3+=t}}return s3},
LEFT:[1,2,a=>Y(a,true)],
RIGHT:[1,2,a=>Y(a,false)],
LEN:[1,1,a=>{const t=T(V(a[0]));return e(t)?t:t.length}],
DATE:[3,3,a=>{const q=a.map(X);if(q.some(e))return q.find(e);if(q[0]<1900||q[0]>9999)return E('#NUM!');const s3=Date.UTC(q[0],q[1]-1,1)/864e5+25569+q[2]-1;if(!(s3>=61&&s3<=2958465))return E('#NUM!');return s3}],
YEAR:[1,1,a=>Z(a,0)],
MONTH:[1,1,a=>Z(a,1)],
DAY:[1,1,a=>Z(a,2)]};
function b(o,x,y){if(o=='&'){const s3=T(x);if(e(s3))return s3;const t=T(y);return e(t)?t:s3+t}if('=<>'.includes(o[0])){if(e(x))return x;if(e(y))return y;const r=O(x,y);return {'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}const X2=N(x);if(e(X2))return X2;const Y2=N(y);if(e(Y2))return Y2;if(o!='^')return o=='+'?F(X2+Y2):o=='-'?F(X2-Y2):o=='*'?F(X2*Y2):Y2==0?E('#DIV/0!'):F(X2/Y2);const q=X2**Y2;return X2==0&&Y2<=0?E(Y2==0?'#NUM!':'#DIV/0!'):q!=q?E('#NUM!'):F(q)}
function V(n){switch(n[0]){case 'l':return n[1];case 'r':return v(n[1],n[2]);case 'g':return E('#VALUE!');case 'n':return E('#NAME?');case 'u':{if(n[1]=='+')return V(n[2]);const x=N(V(n[2]));return e(x)?x:-x}case 'p':{const x=N(V(n[1]));return e(x)?x:x/100}case 'f':{const f2=H[n[1]];if(!f2)return E('#NAME?');return Array.isArray(f2)?n[2].length<f2[0]|n[2].length>f2[1]?E('#VALUE!'):f2[2](n[2]):f2(n[2])}case 'b':return b(n[1],V(n[2]),V(n[3]))}throw 0}
return v}
const f=z=>e(z)?z.e:typeof z=='boolean'?z?'TRUE':'FALSE':typeof z=='string'?JSON.stringify(z):!isFinite(z)?'#NUM!':''+z;
const w=text=>{const z=[];for(const ln of text.split('\n')){if(!ln)continue;const q=ln.split('\t'),G2=g(q[0]);z.push({ref:q[0],c:G2[0],r:G2[1],t:q[1]})}const V2=s(z);return z.filter(x=>x.t[0]=='=').map(x=>x.ref+'\t'+f(V2(x.c,x.r))+'\n').join('')};
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',w(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
