
/* Pure arithmetic models. Review 06 — no DOM dependencies. */
const arWidths=[1,4,8,16,32];
function arWord(v,n){if(!arWidths.includes(n)||!Number.isSafeInteger(v)||v<0||v>=2**n)throw Error('Patrón fuera del rango de '+n+' bits.');return BigInt(v)}
function arSigned(v,n){return v>=2**(n-1)?v-2**n:v}
function arAdd(a,b,n,carry=0,sub=false){
 let x=arWord(a,n),y=arWord(b,n);if(carry!==0&&carry!==1)throw Error('Acarreo/préstamo de entrada inválido.');
 let c=carry,rows=[],word=0n;
 for(let i=0;i<n;i++){const A=Number(x>>BigInt(i)&1n),B=Number(y>>BigInt(i)&1n),t=sub?A-B-c:A+B+c,S=((t%2)+2)%2,next=+(sub?t<0:t>1);rows.push({i,A,B,c,S,next});word|=BigInt(S)<<BigInt(i);c=next}
 const us=sub?a-b-carry:a+b+carry,as=arSigned(a,n),bs=arSigned(b,n),ss=sub?as-bs-carry:as+bs+carry,R=Number(word);
 return {rows,word:R,flag:c,unsignedExact:us,signedExact:ss,signed:arSigned(R,n),overflow:+(ss<-(2**(n-1))||ss>=2**(n-1)),zero:+(R===0),negative:+(R>=2**(n-1)),as,bs};
}
function arCompare(a,b,n){arWord(a,n);arWord(b,n);const as=arSigned(a,n),bs=arSigned(b,n),relation=(x,y)=>x===y?0:x>y?1:-1;let first=-1;for(let i=n-1;i>=0;i--)if(Math.floor(a/2**i)%2!==Math.floor(b/2**i)%2){first=i;break}return {unsigned:relation(a,b),signed:relation(as,bs),as,bs,first}}
const arTypes={SINT:[-128,127],USINT:[0,255],INT:[-32768,32767],UINT:[0,65535],DINT:[-2147483648,2147483647],UDINT:[0,4294967295],REAL:null};
const arOps=['ADD','SUB','MUL','DIV','MOD','ABS','NEG','SQRT','EXPT','MIN','MAX','LIMIT','ROUND','TRUNC','CEIL','FLOOR','CONV','REAL_TO_INT','INT_TO_REAL'];
const arRoundOps=['ROUND','TRUNC','CEIL','FLOOR'];
function arRoundEven(v){const floor=Math.floor(v),d=v-floor;return d===.5?(floor%2===0?floor:floor+1):Math.round(v)}
function arTyped(v,t,label='Valor'){
 if(!Object.hasOwn(arTypes,t)||typeof v!=='number'||!Number.isFinite(v))throw Error(label+': valor o tipo no válido.');
 if(t==='REAL'){const f=Math.fround(v);if(!Number.isFinite(f))throw Error(label+': desbordamiento REAL.');return f}
 const [lo,hi]=arTypes[t];if(!Number.isInteger(v)||v<lo||v>hi)throw Error(label+': debe ser entero entre '+lo+' y '+hi+' ('+t+').');return v;
}
function arMathConfig(op,type,dest){
 if(!arOps.includes(op)||!Object.hasOwn(arTypes,type)||!Object.hasOwn(arTypes,dest))throw Error('Instrucción o tipo no válido.');
 if(arRoundOps.includes(op))return {src:'REAL',dst:dest,keys:['IN']};
 if(op==='REAL_TO_INT')return {src:'REAL',dst:'INT',keys:['IN']};
 if(op==='INT_TO_REAL')return {src:'INT',dst:'REAL',keys:['IN']};
 if(op==='CONV')return {src:type,dst:dest,keys:['IN']};
 if(op==='SQRT'||op==='EXPT')return {src:'REAL',dst:'REAL',keys:op==='EXPT'?['IN1','IN2']:['IN']};
 if(op==='LIMIT')return {src:type,dst:type,keys:['IN','MN','MX']};
 return {src:type,dst:type,keys:['ABS','NEG'].includes(op)?['IN']:['IN1','IN2']};
}
function arMath({op,type='INT',dest='INT',a,b=0,c=0,en=1}){
 let cfg,operands=[];try{
 cfg=arMathConfig(op,type,dest);
 if(en===0)return {eno:0,value:null,status:'Deshabilitado. No se calcula OUT.',cfg,operands};
 const vals=[a,b,c].slice(0,cfg.keys.length);operands=vals.map((v,i)=>arTyped(v,cfg.src,cfg.keys[i]));
 const [x,y,z]=operands,integer=cfg.src!=='REAL';let q,exact=null;
 if(op==='MOD'&&!integer)throw Error('MOD requiere operandos enteros.');
 if((op==='DIV'||op==='MOD')&&y===0)throw Error('Divisor cero.');
 if(op==='LIMIT'&&y>z)throw Error('MN debe ser menor o igual que MX.');
 if(op==='SQRT'&&x<0)throw Error('La raíz cuadrada exige IN ≥ 0.');
 if(arRoundOps.includes(op)||['REAL_TO_INT','CONV','INT_TO_REAL'].includes(op)){
  q=op==='TRUNC'?Math.trunc(x):op==='CEIL'?Math.ceil(x):op==='FLOOR'?Math.floor(x):op==='ROUND'||op==='REAL_TO_INT'||(op==='CONV'&&cfg.src==='REAL'&&cfg.dst!=='REAL')?arRoundEven(x):x;
 }else if(integer){
  const A=BigInt(x),B=BigInt(y??0),C=BigInt(z??0);let r;
  switch(op){case 'ADD':r=A+B;break;case 'SUB':r=A-B;break;case 'MUL':r=A*B;break;case 'DIV':r=A/B;break;case 'MOD':r=A%B;break;case 'ABS':r=A<0n?-A:A;break;case 'NEG':r=-A;break;case 'MIN':r=A<B?A:B;break;case 'MAX':r=A>B?A:B;break;case 'LIMIT':r=A<B?B:A>C?C:A;break;default:throw Error('Operación no disponible.')}
  exact=String(r);const [lo,hi]=arTypes[cfg.dst];if(r<BigInt(lo)||r>BigInt(hi))return {eno:0,value:null,status:'Desbordamiento del resultado '+cfg.dst+'.',cfg,operands,exact};q=Number(r);
 }else{
  switch(op){case 'ADD':q=x+y;break;case 'SUB':q=x-y;break;case 'MUL':q=x*y;break;case 'DIV':q=x/y;break;case 'ABS':q=Math.abs(x);break;case 'NEG':q=-x;break;case 'SQRT':q=Math.sqrt(x);break;case 'EXPT':q=Math.pow(x,y);break;case 'MIN':q=Math.min(x,y);break;case 'MAX':q=Math.max(x,y);break;case 'LIMIT':q=Math.max(y,Math.min(z,x));break;default:throw Error('Operación no disponible.')}
 }
 if(exact===null)exact=Number.isFinite(q)?String(q):'No finito';
 const value=arTyped(q,cfg.dst,'OUT');
 return {eno:1,value,status:'Operación válida.',cfg,operands,exact,quantized:operands.some((v,i)=>v!==vals[i])||value!==q};
 }catch(e){return {eno:0,value:null,status:e.message,cfg,operands}}
}
function arWindow(a,b,lo,hi,previous=0){if(![a,b,lo,hi].every(Number.isFinite)||lo>hi)throw Error('Introduce valores finitos y MIN ≤ MAX.');return {EQ:+(a===b),NE:+(a!==b),GT:+(a>b),GE:+(a>=b),LT:+(a<b),LE:+(a<=b),IN_RANGE:+(a>=lo&&a<=hi),OUT_RANGE:+(a<lo||a>hi),alarm:lo===hi?+(a>=hi):a>=hi?1:a<=lo?0:+!!previous}}
