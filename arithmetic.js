
/* Interactive views — arithmetic review 06. */
const arSelect=(id,label,opts,value)=>'<label class="ar-field">'+label+'<select id="ar-'+id+'">'+opts.map(o=>{const [k,t]=Array.isArray(o)?o:[o,o];return '<option value="'+k+'" '+(String(k)===String(value)?'selected':'')+'>'+t+'</option>'}).join('')+'</select></label>';
const arInput=(id,label,value,min,max,step='any')=>'<label class="ar-field">'+label+'<input id="ar-'+id+'" type="number" value="'+value+'" min="'+min+'" max="'+max+'" step="'+step+'" required></label>';
const arFlags=rows=>'<div class="ar-flags">'+rows.map(([k,v])=>'<span class="ar-flag"><span>'+k+'</span><b class="'+(v===1?'high':v===0?'low':'')+'">'+v+'</b></span>').join('')+'</div>';
const arBits=(v,n)=>Array.from({length:n},(_,i)=>Math.floor(v/2**(n-i-1))%2);
function arWordView(label,v,n,key='',first=-1){
 return '<div class="ar-wordrow"><strong>'+label+'</strong><div class="ar-wordbits">'+arBits(v,n).map((bit,j)=>{const i=n-j-1,cls='ar-bit '+(bit?'high':'low')+(i===first?' different':'')+(j&&i%8===7?' byte':'');return key?'<button type="button" class="'+cls+'" data-ar-bit="'+key+':'+i+'" aria-label="'+label+' bit '+i+'" aria-pressed="'+!!bit+'"><small>'+i+'</small>'+bit+'</button>':'<span class="'+cls+'"><small>'+i+'</small>'+bit+'</span>'}).join('')+'</div><span class="ar-wordhex">16#'+v.toString(16).toUpperCase().padStart(Math.ceil(n/4),0)+'</span></div>';
}
const arWire=(d,v)=>'<path d="'+d+'" class="ar-wire '+(v?'high':'low')+'"/>';
const arTxt=(x,y,t,extra='')=>'<text x="'+x+'" y="'+y+'" '+extra+'>'+t+'</text>';
const arSvg=(w,h,body,label)=>'<div class="ar-diagram"><svg viewBox="0 0 '+w+' '+h+'" style="min-width:'+Math.min(520,w)+'px" role="img" aria-label="'+label+'">'+body+'</svg></div>';
function arGate(op,x,y,v){const or=op==='OR'||op==='XOR';return '<g transform="translate('+x+' '+y+')">'+(op==='NOT'?'<path d="M0 -18L50 0L0 18Z" class="ar-shape"/><circle cx="55" cy="0" r="5" class="ar-shape"/>':or?'<path d="M0 -25Q39 -25 64 0Q39 25 0 25Q20 0 0 -25Z" class="ar-shape"/>'+(op==='XOR'?'<path d="M-8 -25Q12 0 -8 25" class="ar-wire neutral"/>':''):'<path d="M0 -25H32A25 25 0 0 1 32 25H0Z" class="ar-shape"/>')+arTxt(op==='NOT'?19:31,4,v,'text-anchor="middle" font-weight="700"')+'</g>'}
// Gate bank: shared named signals, no crossing wires. Each gate has its own two input
// terminals, and intermediate signal names identify connections between the rows.
function arGateBank(gates,label){
 const body=gates.map((g,i)=>{const [op,inputs,out,v]=g,y=55+i*92;return arTxt(18,y-13,inputs[0][0]+' = '+inputs[0][1])+arWire('M120 '+(op==='NOT'?y:y-15)+'H260',inputs[0][1])+(inputs.length>1?arTxt(18,y+21,inputs[1][0]+' = '+inputs[1][1])+arWire('M120 '+(y+15)+'H260',inputs[1][1]):'')+arGate(op,260,y,v)+arWire('M'+(op==='NOT'?320:op==='AND'?317:324)+' '+y+'H465',v)+arTxt(480,y+5,out+' = '+v,'font-weight="700"')+arTxt(291,y-33,op,'text-anchor="middle" font-size="10"')}).join('');
 return arSvg(650,gates.length*92+10,body,label);
}
function arStage(r,sub,half){
 const {A,B,c,S,next}=r,X=A^B,P=(sub?1-A:A)&B,T=(sub?1-X:X)&c;
 const gates=[['XOR',[['A',A],['B',B]],half?(sub?'D':'S'):'X',X]];
 if(sub)gates.push(['NOT',[['A',A]],'NA',1-A]);
 gates.push(['AND',[[sub?'NA':'A',sub?1-A:A],['B',B]],half?(sub?'Bout':'Cout'):'P',P]);
 if(!half){gates.push(['XOR',[['X',X],[sub?'Bin':'Cin',c]],sub?'D':'S',S]);if(sub)gates.push(['NOT',[['X',X]],'NX',1-X]);gates.push(['AND',[[sub?'NX':'X',sub?1-X:X],[sub?'Bin':'Cin',c]],'T',T],['OR',[['P',P],['T',T]],sub?'Bout':'Cout',next])}
 return '<p class="small">Las conexiones entre puertas se identifican mediante las señales comunes X, P, T'+(sub?', NA y NX':'')+'. Cada terminal muestra su nivel.</p>'+arGateBank(gates,sub?'Equivalencia ANSI del restador':'Equivalencia ANSI del sumador');
}
function arQuiz(el,make){
 let q=make(),attempts=0,score=0,done=false,feedback='';
 const draw=()=>{el.innerHTML='<h3>Práctica autocorregible</h3><p>'+q.text+'</p><div class="ar-config"><label class="ar-field">Respuesta<input data-ar-answer type="text" autocomplete="off"></label><button class="btn" data-ar-check '+(done?'disabled':'')+'>Comprobar</button><button class="btn secondary" data-ar-new>Nuevo ejercicio</button></div><p role="status">'+feedback+' Aciertos: '+score+' / '+attempts+'</p>';el.querySelector('[data-ar-check]').onclick=()=>{if(done)return;const v=el.querySelector('[data-ar-answer]').value.trim().replace(',','.');if(!v)return;attempts++;const ok=String(q.answer)===v||(typeof q.answer==='number'&&Number(v)===q.answer);if(ok)score++;done=true;feedback=(ok?'Correcto. ':'Incorrecto. ')+'Solución: '+q.answer+'.';draw()};el.querySelector('[data-ar-new]').onclick=()=>{q=make();done=false;feedback='';draw()}};draw();
}
function arBinaryLab(el,compare=false){
 let n=4,a=compare?15:7,b=1,sub=false,carry=0,half=false,stage=0,mode='unsigned';
 const $=id=>el.querySelector('#ar-'+id);
 el.innerHTML='<section class="panel ar-lab"><h2>'+(compare?'Comparadores digitales':'Sumadores y restadores')+'</h2><p>Modifica los bits o el valor decimal del patrón. Las dos interpretaciones se muestran simultáneamente.</p><div id="ar-config" class="ar-config"></div><div class="btnrow" id="ar-examples"></div><p id="ar-error" class="error" role="status"></p><div id="ar-result"></div></section><section class="panel ar-lab" id="ar-quiz"></section>';
 function config(){const max=2**n-1,min=mode==='signed'?-(2**(n-1)):0,hi=mode==='signed'?2**(n-1)-1:max;$('config').innerHTML=arSelect('n','Anchura (bits)',arWidths,n)+(compare?'':arSelect('op','Operación',[['add','Suma'],['sub','Resta']],sub?'sub':'add')+arSelect('half','Circuito por etapa',[['full','Completo'],['half','Semicircuito (1 bit)']],half?'half':'full'))+arSelect('mode','Entrada decimal',[['unsigned','Patrón sin signo'],['signed','Valor con signo']],mode)+arInput('a','Operando A',mode==='signed'?arSigned(a,n):a,min,hi,1)+arInput('b','Operando B',mode==='signed'?arSigned(b,n):b,min,hi,1)+(compare||half?'':arSelect('carry',sub?'Préstamo de entrada':'Acarreo de entrada',[0,1],carry));
 $('n').onchange=()=>{n=+$('n').value;if(n!==1)half=false;a=Math.min(a,2**n-1);b=Math.min(b,2**n-1);stage=Math.min(stage,n-1);config();draw()};
 if($('op'))$('op').onchange=()=>{sub=$('op').value==='sub';config();draw()};
 if($('half'))$('half').onchange=()=>{half=$('half').value==='half';if(half){n=1;a%=2;b%=2;carry=0;stage=0}config();draw()};
 $('mode').onchange=()=>{mode=$('mode').value;config();draw()};
 for(const k of ['a','b'])$(k).oninput=()=>{const v=$(k).valueAsNumber;if(!$(k).validity.valid||!Number.isInteger(v)){$('error').textContent='Revisa los operandos para la anchura seleccionada.';$('result').innerHTML='';return}const x=v<0?v+2**n:v;if(k==='a')a=x;else b=x;draw()};
 if($('carry'))$('carry').onchange=()=>{carry=+$('carry').value;draw()};
 }
 function draw(){
  if(!['a','b'].every(k=>$(k).validity.valid)){$('error').textContent='Revisa los operandos.';$('result').innerHTML='';return}
  $('error').textContent='';let body='';
  if(compare){const r=arCompare(a,b,n),rel=v=>v===0?'A = B':v>0?'A > B':'A &lt; B';body=arWordView('A',a,n,'a',r.first)+arWordView('B',b,n,'b',r.first)+metrics([['A sin signo',a],['B sin signo',b],['A con signo',r.as],['B con signo',r.bs]])+'<div class="ar-comparison"><section><h3>Sin signo · '+rel(r.unsigned)+'</h3>'+arFlags([['GT',+(r.unsigned>0)],['EQ',+(r.unsigned===0)],['LT',+(r.unsigned<0)]])+'</section><section><h3>Con signo · '+rel(r.signed)+'</h3>'+arFlags([['GT',+(r.signed>0)],['EQ',+(r.signed===0)],['LT',+(r.signed<0)]])+'</section></div>';
  if(r.first>=0){const i=r.first,A=Math.floor(a/2**i)%2,B=Math.floor(b/2**i)%2;body+='<p class="note">Primer bit distinto: b'+i+'. '+(i===n-1?'Con signo, el MSB tiene peso negativo; se invierte la comparación de este bit.':'Los bits superiores son iguales; este bit determina la relación.')+'</p>'}else body+='<p class="note">Las palabras son idénticas: EQ=1 en ambas interpretaciones.</p>';
  const i=Math.max(0,r.first),A=Math.floor(a/2**i)%2,B=Math.floor(b/2**i)%2;body+='<h3>Comparador elemental · bit '+i+'</h3><p class="small">Equivalencia ANSI de un comparador de un bit sin signo. Para palabras, se aplica de MSB a LSB mientras exista igualdad.</p>'+arGateBank([['NOT',[['A',A]],'NA',1-A],['NOT',[['B',B]],'NB',1-B],['XOR',[['A',A],['B',B]],'X',A^B],['NOT',[['X',A^B]],'EQ',1-(A^B)],['AND',[['A',A],['NB',1-B]],'GT',A&(1-B)],['AND',[['NA',1-A],['B',B]],'LT',(1-A)&B]],'Comparador ANSI de un bit');
  }else{
   const r=arAdd(a,b,n,half?0:carry,sub),row=r.rows[stage];body=arWordView('A',a,n,'a')+arWordView('B',b,n,'b')+arWordView('OUT',r.word,n)+metrics([['Resultado matemático sin signo',r.unsignedExact],['Resultado matemático con signo',r.signedExact],['Palabra sin signo',r.word],['Palabra con signo',r.signed]])+arFlags([[sub?'B · Préstamo':'C · Acarreo',r.flag],['V · Overflow con signo',r.overflow],['Z · Cero',r.zero],['N · MSB',r.negative]])+'<p class="note">C/B y V son indicadores didácticos diferentes. No representan un registro de estado específico de Siemens.</p><h3>Propagación '+(sub?'del préstamo':'del acarreo')+'</h3><div class="ar-stages">'+r.rows.map(z=>'<button type="button" class="ar-stage '+(z.i===stage?'selected':'')+'" data-ar-stage="'+z.i+'"><small>Bit '+z.i+'</small><span>'+z.A+' '+(sub?'−':'+')+' '+z.B+'</span><b>OUT '+z.S+'</b><small>'+z.c+' → '+z.next+'</small></button>').join('')+'</div><h3>'+ (half?(sub?'Semirrestador':'Semisumador'):(sub?'Restador completo':'Sumador completo'))+' · bit '+stage+'</h3><div class="formula">'+(sub?'D = A ⊕ B'+(half?'':' ⊕ Bin')+'; Bout = <span class="cb-neg">A</span> · B'+(half?'':' + Bin · <span class="cb-neg">(A ⊕ B)</span>'):'S = A ⊕ B'+(half?'':' ⊕ Cin')+'; Cout = A · B'+(half?'':' + Cin · (A ⊕ B)'))+'</div>'+arStage(row,sub,half)+tableHTML(['Bit','A','B',sub?'Bin':'Cin','OUT',sub?'Bout':'Cout'],r.rows.map(z=>[z.i,z.A,z.B,z.c,z.S,z.next]));
  }
  $('result').innerHTML=body;
  el.querySelectorAll('[data-ar-bit]').forEach(btn=>btn.onclick=()=>{const [k,i]=btn.dataset.arBit.split(':'),v=k==='a'?a:b,bit=Math.floor(v/2**+i)%2,x=v+(bit?-1:1)*2**+i;if(k==='a')a=x;else b=x;$(k).value=mode==='signed'?arSigned(x,n):x;draw()});
  el.querySelectorAll('[data-ar-stage]').forEach(btn=>btn.onclick=()=>{stage=+btn.dataset.arStage;draw()});
 }
 const examples=compare?[['Con y sin signo',4,15,1,false],['Igualdad',8,128,128,false],['32 bits',32,4294967295,1,false]]:[['Overflow 7 + 1',4,7,1,false],['Acarreo 15 + 1',4,15,1,false],['Préstamo 0 − 1',4,0,1,true],['Límite 32 bits',32,4294967295,1,false]];
 $('examples').innerHTML=examples.map((e,i)=>'<button class="btn secondary" data-ar-example="'+i+'">'+e[0]+'</button>').join('');
 $('examples').querySelectorAll('button').forEach(btn=>btn.onclick=()=>{const [,N,A,B,S]=examples[+btn.dataset.arExample];n=N;a=A;b=B;sub=S;half=false;carry=0;stage=0;config();draw()});
 config();draw();
 arQuiz($('quiz'),()=>{const A=Math.floor(Math.random()*16),B=Math.floor(Math.random()*16);if(compare){const signed=Math.random()<.5,r=arCompare(A,B,4);return {text:'En 4 bits '+(signed?'con signo':'sin signo')+', compara '+A.toString(2).padStart(4,'0')+' y '+B.toString(2).padStart(4,'0')+'. Responde -1 (A menor), 0 (igual) o 1 (A mayor).',answer:signed?r.signed:r.unsigned}}const c=+(Math.random()<.5),s=Math.random()<.5,r=arAdd(A,B,4,c,s);return {text:'En 4 bits, calcula la palabra resultante sin signo: '+A+(s?' − ':' + ')+B+(s?' − ':' + ')+c+'.',answer:r.word}});
}
function arMathLab(el){
 let op='ADD',type='INT',dest='INT',a=12,b=3,c=100,en=1;
 const $=id=>el.querySelector('#ar-'+id),names=Object.keys(arTypes);
 el.innerHTML='<section class="panel ar-lab"><h2>Instrucciones matemáticas PLC</h2><p>Selecciona la instrucción y el tipo. Los operandos se convierten al formato de entrada antes de ejecutar la operación.</p><div id="ar-config" class="ar-config"></div><div class="btnrow" id="ar-examples"></div><div id="ar-result"></div><p class="note">Modelo didáctico inspirado en STEP 7: ENO=1 significa operación habilitada y resultado válido. En error o EN=0 se muestra OUT sin resultado; no se emula el valor residual, estado de CPU ni todas las combinaciones de tipos de una instrucción real.</p><a class="textlink" href="https://docs.tia.siemens.cloud/r/en-us/v20/lad-s7-1200-s7-1500/math-functions-s7-1200-s7-1500" target="_blank" rel="noopener noreferrer">Funciones matemáticas STEP 7 ↗</a><br><a class="textlink" href="https://docs.tia.siemens.cloud/r/en-us/v20/lad-s7-1200-s7-1500/conversion-operations-s7-1200-s7-1500" target="_blank" rel="noopener noreferrer">Conversiones STEP 7 ↗</a></section><section class="panel ar-lab" id="ar-quiz"></section>';
 function config(){
  const cfg=arMathConfig(op,type,dest),range=arTypes[cfg.src]||[-3.4028234663852886e38,3.4028234663852886e38],typeOptions=op==='MOD'?names.filter(t=>t!=='REAL'):names;
  $('config').innerHTML=arSelect('op','Instrucción',arOps,op)+(!['SQRT','EXPT','REAL_TO_INT','INT_TO_REAL',...arRoundOps].includes(op)?arSelect('type','Tipo de entrada',typeOptions,type):'')+(op==='CONV'||arRoundOps.includes(op)?arSelect('dest','Tipo de salida',names,dest):'')+arSelect('en','EN · Habilitación',[0,1],en)+cfg.keys.map((k,i)=>arInput(['a','b','c'][i],k+' · '+cfg.src,[a,b,c][i],range[0],range[1],cfg.src==='REAL'?'any':1)).join('');
  $('op').onchange=()=>{op=$('op').value;if(op==='MOD'&&type==='REAL')type='INT';config();draw()};
  if($('type'))$('type').onchange=()=>{type=$('type').value;config();draw()};
  if($('dest'))$('dest').onchange=()=>{dest=$('dest').value;config();draw()};
  $('en').onchange=()=>{en=+$('en').value;draw()};
  for(const k of ['a','b','c'])if($(k))$(k).oninput=()=>{const v=$(k).valueAsNumber;if(k==='a')a=v;if(k==='b')b=v;if(k==='c')c=v;draw()};
 }
 function draw(){
  const r=arMath({op,type,dest,a,b,c,en}),cfg=r.cfg||arMathConfig(op,type,dest),input=[a,b,c],h=165+cfg.keys.length*44,show=v=>Number.isFinite(v)?String(v):'—';
  let svg='<rect x="250" y="20" width="220" height="'+(h-35)+'" rx="4" class="ar-shape"/>'+arTxt(360,47,op,'text-anchor="middle" font-size="21" font-weight="750"')+arTxt(360,66,cfg.src+' → '+cfg.dst,'text-anchor="middle" font-size="12"')+arWire('M110 86H250',en)+arTxt(20,90,'EN = '+en)+arTxt(260,90,'EN')+arWire('M470 86H590',r.eno)+arTxt(460,90,'ENO','text-anchor="end"')+arTxt(600,90,r.eno);
  cfg.keys.forEach((k,i)=>{const y=120+i*44;svg+=arTxt(12,y-8,show(input[i]),'font-weight="650" font-size="11"')+'<path d="M115 '+y+'H250" class="ar-wire neutral"/>'+arTxt(260,y+4,k)});
  const yy=h-42;svg+=arTxt(460,yy+4,'OUT','text-anchor="end"')+'<path d="M470 '+yy+'H555" class="ar-wire '+(r.eno?'valid':'invalid')+'"/>'+arTxt(565,yy-8,r.value===null?'—':show(r.value),'font-weight="700" font-size="11"');
  const ref=op==='CONV'?cfg.src+'_TO_'+cfg.dst:op;
  const scl=['ADD','SUB','MUL','DIV','MOD'].includes(op)?'OUT := IN1 '+({ADD:'+',SUB:'-',MUL:'*',DIV:'/',MOD:'MOD'}[op])+' IN2;':op==='NEG'?'OUT := -IN;':op==='LIMIT'?'OUT := LIMIT(MN := MN, IN := IN, MX := MX);':op==='CONV'&&cfg.src===cfg.dst?'OUT := IN;':'OUT := '+ref+'('+(cfg.keys.length===1?'IN':'IN1, IN2')+');';
  $('result').innerHTML=arSvg(800,h,svg,'Bloque '+op+' de estilo FBD')+arFlags([['EN',en],['ENO (modelo)',r.eno]])+metrics([['OUT',r.value===null?'—':r.value],['Tipo',cfg.dst],['Resultado previo',r.exact??'—']])+'<p class="'+(r.eno||!en?'note':'error')+'" role="status">'+esc(r.status)+'</p>'+(r.operands.length?tableHTML(['Entrada','Introducido','Representado como '+cfg.src],r.operands.map((v,i)=>[cfg.keys[i],show(input[i]),show(v)])):'')+(r.quantized?'<p class="note">Existe pérdida de precisión o redondeo por representación/conversión del tipo.</p>':'')+'<h3>Equivalencia conceptual en SCL</h3><pre class="ar-scl">'+esc(scl)+'</pre><p class="small">Ejemplo con variables previamente declaradas del tipo correcto; no es un programa compilable completo.</p>';
 }
 const examples=[['INT overflow','ADD','INT','INT',32767,1,100],['DINT exacto','MUL','DINT','DINT',2147483647,2147483647,100],['REAL precisión','SUB','REAL','REAL',16777217,16777216,100],['ROUND 2,5','ROUND','REAL','INT',2.5,0,100],['DIV negativo','DIV','INT','INT',-7,2,100],['Límite','LIMIT','INT','INT',120,0,100]];
 $('examples').innerHTML=examples.map((x,i)=>'<button class="btn secondary" data-ar-example="'+i+'">'+x[0]+'</button>').join('');
 $('examples').querySelectorAll('button').forEach(btn=>btn.onclick=()=>{[,op,type,dest,a,b,c]=examples[+btn.dataset.arExample];en=1;config();draw()});config();draw();
 arQuiz($('quiz'),()=>{const x=Math.floor(Math.random()*20)-10,y=1+Math.floor(Math.random()*5),o=Math.random()<.5?'DIV':'MOD',r=arMath({op:o,type:'INT',a:x,b:y});return {text:'Calcula '+o+' para INT: '+x+' y '+y+'.',answer:r.value}});
}
function arWindowLab(el){
 let a=48,b=50,lo=45,hi=55,alarm=0,unit='bar';
 const $=id=>el.querySelector('#ar-'+id),presets=[['Presión',48,50,45,55,'bar'],['Temperatura',23,25,20,28,'°C'],['Nivel',60,50,30,80,'%'],['Dimensiones',10,10,9.9,10.1,'mm']];
 el.innerHTML='<section class="panel ar-lab"><h2>Comparaciones y ventanas</h2><div class="btnrow" id="ar-examples"></div><div class="ar-config" id="ar-config"></div><div id="ar-result"></div><button id="ar-reset" class="btn secondary">Reiniciar memoria de alarma</button><p class="note">IN_RANGE incluye los dos límites. La histéresis es un ejemplo separado de alarma: activa al alcanzar MAX y desactiva al alcanzar MIN, conservando el estado entre ambos. No es una función de seguridad.</p></section><section class="panel ar-lab" id="ar-quiz"></section>';
 function config(){
 $('config').innerHTML=arInput('a','IN · '+unit,a,-1e9,1e9)+arInput('b','Referencia · '+unit,b,-1e9,1e9)+arInput('lo','MIN · '+unit,lo,-1e9,1e9)+arInput('hi','MAX · '+unit,hi,-1e9,1e9)+'<label class="ar-field ar-slider-field">Variar señal IN ('+unit+')<input id="ar-slider" type="range" step="any"></label>';
 for(const k of ['a','b','lo','hi'])$(k).oninput=()=>{const v=$(k).valueAsNumber;if(k==='a')a=v;if(k==='b')b=v;if(k==='lo')lo=v;if(k==='hi')hi=v;draw()};
 $('slider').oninput=e=>{a=+e.target.value;$('a').value=a;draw(true)};
 }
 function draw(sliding=false){
 try{if(!['a','b','lo','hi'].every(k=>$(k).validity.valid))throw Error('Revisa los campos numéricos.');const r=arWindow(a,b,lo,hi,alarm);alarm=r.alarm;
 const low=Math.min(a,b,lo,hi),high=Math.max(a,b,lo,hi),pad=Math.max((high-low)*.13,.01),mn=low-pad,mx=high+pad,x=v=>40+(v-mn)/(mx-mn)*680;
 const body='<path d="M40 77H720" class="ar-wire neutral"/><rect x="'+x(lo)+'" y="65" width="'+Math.max(1,x(hi)-x(lo))+'" height="24" rx="3" class="ar-window-zone"/><path d="M'+x(b)+' 46V108" class="ar-ref"/><path d="M'+x(a)+' 36V119" class="ar-pointer"/>'+arTxt(40,20,'IN '+fmt(a,5)+' '+unit)+arTxt(720,20,'Referencia '+fmt(b,5)+' '+unit,'text-anchor="end"')+arTxt(40,143,'MIN '+fmt(lo,5)+' '+unit)+arTxt(720,143,'MAX '+fmt(hi,5)+' '+unit,'text-anchor="end"')+arTxt(380,165,'Zona verde = rango permitido','text-anchor="middle" font-size="11"');
 $('result').innerHTML=arSvg(760,178,body,'Ventana de comparación')+arFlags(Object.entries(r).filter(([k])=>k!=='alarm'))+'<h3>Alarma con histéresis</h3>'+arFlags([['Alarma memorizada',alarm]])+'<p class="small">Reinicio: vuelve a evaluar el valor actual con memoria inicial 0. Línea azul: referencia; línea naranja: IN.</p>';
 $('slider').disabled=false;if(!sliding){$('slider').min=Math.max(-1e9,mn);$('slider').max=Math.min(1e9,mx);$('slider').value=a}
 }catch(e){$('slider').disabled=true;$('result').innerHTML='<p class="error" role="status">'+esc(e.message)+'</p>'}
 }
 $('reset').onclick=()=>{alarm=0;draw()};
 $('examples').innerHTML=presets.map((x,i)=>'<button class="btn secondary" data-ar-example="'+i+'">'+x[0]+'</button>').join('');$('examples').querySelectorAll('button').forEach(btn=>btn.onclick=()=>{[,a,b,lo,hi,unit]=presets[+btn.dataset.arExample];alarm=0;config();draw()});config();draw();
 arQuiz($('quiz'),()=>{const x=40+Math.floor(Math.random()*21);return {text:'IN='+x+', MIN=45, MAX=55. ¿Cuánto vale IN_RANGE (0 o 1)?',answer:arWindow(x,50,45,55).IN_RANGE}});
}
function arAdder(el){arBinaryLab(el,false)}function arComparator(el){arBinaryLab(el,true)}
