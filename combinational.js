
/* Automatika — circuitos combinacionales. Modelo lógico ideal separado de los integrados comerciales. */
const cbRange=n=>Array.from({length:n},(_,i)=>i),cbBits=(v,n)=>cbRange(n).map(i=>v>>i&1),cbNum=a=>a.reduce((s,b,i)=>s+b*2**i,0);
const cbSegments=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
const cbLS47=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','cdefg','abc','abcdefg','abcfg','deg','cdg','bfg','adfg','defg',''];
const cbNames={mux:'Multiplexor',demux:'Demultiplexor',enc:'Codificador',dec:'Decodificador',display:'BCD a siete segmentos'};
const cbText=(x,y,t,extra='')=>'<text x="'+x+'" y="'+y+'" '+extra+'>'+t+'</text>';
const cbLine=(d,v,selected=false)=>'<path d="'+d+'" class="cb-line '+(v===1?'high':v===0?'low':'unknown')+(selected?' chosen':'')+'"/>';
const cbSvg=(w,h,s)=>'<div class="cb-canvas"><svg viewBox="0 0 '+w+' '+h+'" style="min-width:'+Math.min(w,560)+'px" role="img" aria-label="Esquema lógico interactivo">'+s+'</svg></div>';
const cbBar=s=>'<span class="cb-neg">'+s+'</span>';
function cbInitial(kind){return {n:kind==='display'?4:kind==='enc'?8:kind==='dec'?8:4,data:[0,1,0,1,0,0,0,0],code:kind==='display'?5:kind==='dec'?5:1,d:1,en:1,priority:false,low:false,target:0}}
function cbInputs(kind,s){
 const n=s.n,k=Math.log2(n),code=cbBits(s.code,kind==='display'?4:k),o={EN:s.en};
 if(kind==='mux'||kind==='enc')cbRange(n).forEach(i=>o['D'+i]=s.data[i]);
 if(kind==='demux')o.D=s.d;
 if(kind!=='enc')code.forEach((v,i)=>o[(kind==='display'?['A','B','C','D'][i]:'S'+i)]=v);
 return o;
}
function cbModel(kind,s){
 const n=s.n,k=Math.log2(n),active=cbRange(n).filter(i=>s.data[i]),out={};let selected=s.code,valid=true;
 if(kind==='mux')out.Q=s.en?s.data[s.code]:0;
 if(kind==='demux'||kind==='dec')cbRange(n).forEach(i=>out['Y'+i]=+(!!s.en&&i===s.code&&(kind==='dec'||s.d===1))^(s.low?1:0));
 if(kind==='enc'){selected=active.at(-1)??-1;valid=!!s.en&&active.length>0&&(s.priority||active.length===1);cbRange(k).forEach(i=>out['Q'+i]=valid?((selected>>i&1)^(s.low?1:0)):s.en?null:(s.low?1:0));out.V=+valid}
 if(kind==='display'){valid=s.code<10;const on=s.en?(cbSegments[s.code]||''):'';[...'abcdefg'].forEach(c=>out[c]=+on.includes(c)^(s.low?1:0));}
 return {out,selected,valid};
}
function cbSet(kind,s,key,value){
 if(key==='EN')s.en=value;else if(kind==='demux'&&key==='D')s.d=value;else if((kind==='mux'||kind==='enc')&&/^D\d+$/.test(key))s.data[+key.slice(1)]=value;
 else{const i=kind==='display'?'ABCD'.indexOf(key):+key.slice(1);s.code=(s.code&~(1<<i))|(value<<i)}
}
function cbSegmentDrawing(on,x=0,y=0){
 const seg={a:'25,12 75,12 84,20 75,28 25,28 16,20',b:'78,30 86,22 94,30 94,75 86,83 78,75',c:'78,94 86,86 94,94 94,139 86,147 78,139',d:'25,142 75,142 84,150 75,158 25,158 16,150',e:'6,94 14,86 22,94 22,139 14,147 6,139',f:'6,30 14,22 22,30 22,75 14,83 6,75',g:'25,77 75,77 84,85 75,93 25,93 16,85'};
 return '<g transform="translate('+x+' '+y+')"><rect width="100" height="170" rx="8" fill="#192d39"/>'+Object.entries(seg).map(([k,p])=>'<polygon points="'+p+'" fill="'+(on.includes(k)?'#63e3b1':'#344b58')+'"/>').join('')+'</g>';
}
function cbBlock(kind,s){
 const ins=Object.entries(cbInputs(kind,s)),r=cbModel(kind,s),outs=Object.entries(r.out),display=kind==='display',h=Math.max(270,Math.max(ins.length,outs.length)*30+130),x=210,right=410,w=display?760:620,top=38,bottom=h-38;
 const mid=h/2,pY=(i,n)=>n===1?mid:top+42+i*(bottom-top-84)/(n-1);
 let body='',shape=kind==='mux'?'M210 '+top+' L410 '+(top+36)+' V'+(bottom-36)+' L210 '+bottom+' Z':kind==='demux'?'M210 '+(top+36)+' L410 '+top+' V'+bottom+' L210 '+(bottom-36)+' Z':'M210 '+top+'H410V'+bottom+'H210Z';
 body+='<path d="'+shape+'" class="cb-body"/>'+cbText(310,mid-10,cbNames[kind],'text-anchor="middle" font-weight="750" font-size="17"')+cbText(310,mid+16,kind==='display'?'4 → 7':kind==='mux'?s.n+' → 1':kind==='demux'?'1 → '+s.n:kind==='enc'?s.n+' → '+Math.log2(s.n):Math.log2(s.n)+' → '+s.n,'text-anchor="middle"');
 ins.forEach(([key,v],i)=>{const yy=pY(i,ins.length),chosen=!!s.en&&kind==='mux'&&key==='D'+s.code;const xx=210;
 body+=(chosen?'<path d="M133 '+yy+'H'+xx+'" class="cb-selection"/>':'')+cbLine('M133 '+yy+'H'+xx,v)+'<circle cx="'+xx+'" cy="'+yy+'" r="3" class="cb-pin"/><g class="cb-click" tabindex="0" role="button" aria-label="'+key+' = '+v+', cambiar" data-cb-pin="'+key+'"><rect x="28" y="'+(yy-12)+'" width="105" height="24" rx="5" class="cb-switch '+(v?'high':'low')+'"/>'+cbText(39,yy+4,key,'font-weight="700"')+cbText(119,yy+4,v,'text-anchor="end" font-weight="700"')+'</g>';});
 outs.forEach(([key,v],i)=>{const yy=pY(i,outs.length),chosen=!!s.en&&(kind==='demux'||kind==='dec')&&key==='Y'+s.code,activeLow=s.low&&key!=='V'&&kind!=='mux';
 body+=(activeLow?'<circle cx="416" cy="'+yy+'" r="6" class="cb-body"/>':'')+ (chosen?'<path d="M'+(activeLow?422:410)+' '+yy+'H520" class="cb-selection"/>':'')+cbLine('M'+(activeLow?422:410)+' '+yy+'H'+(display?530:520),v)+cbText(432,yy-6,key,'font-weight="650"')+'<circle cx="'+(display?530:520)+'" cy="'+yy+'" r="5" class="cb-lamp '+(v===1?'high':v===0?'low':'unknown')+'"/>'+cbText(display?543:535,yy+4,v===null?'X':v,'font-weight="700"');});
 if(display){const on=Object.keys(r.out).filter(c=>r.out[c]===(s.low?0:1)).join('');body+='<rect x="610" y="'+(top+14)+'" width="132" height="'+(bottom-top-28)+'" rx="8" class="cb-body"/>';outs.forEach(([key,v],i)=>{const yy=pY(i,outs.length);body+=cbLine('M530 '+yy+'H555 M585 '+yy+'H610',v)+'<rect x="555" y="'+(yy-5)+'" width="30" height="10" class="cb-body"/>'+cbText(570,yy-9,'R'+(i+1),'text-anchor="middle" font-size="9"')+cbText(615,yy+4,key,'font-size="10"')});body+=cbSegmentDrawing(on,636,mid-85)+cbText(676,bottom+12,s.low?'Común → VCC':'Común → GND','text-anchor="middle" font-size="11"');}
 return cbSvg(w,h,body);
}
// Terms for one output. Each literal is [input, required level]. The OR of products is
// the active-high function; polarity inversion is applied after it, except for V.
function cbTerms(kind,s,key){
 const n=s.n,k=Math.log2(n),sel=i=>cbBits(i,k).map((b,j)=>['S'+j,b]),en=[['EN',1]];
 if(kind==='mux')return cbRange(n).map(i=>[...en,['D'+i,1],...sel(i)]);
 if(kind==='demux'||kind==='dec')return [[...en,...(kind==='demux'?[['D',1]]:[]),...sel(+key.slice(1))]];
 if(kind==='enc')return cbRange(n).filter(i=>key==='V'||(i>>+key.slice(1)&1)).map(i=>[...en,['D'+i,1],...cbRange(n).filter(j=>s.priority?j>i:j!==i).map(j=>['D'+j,0])]);
 return cbRange(10).filter(i=>cbSegments[i].includes(key)).map(i=>[...en,...cbBits(i,4).map((b,j)=>['ABCD'[j],b])]);
}
function cbExpression(kind,s,key){const terms=cbTerms(kind,s,key),t=terms.map(r=>r.map(([k,b])=>b?k:cbBar(k)).join(' · ')).join(' + ')||'0';return key+' = '+(s.low&&kind!=='mux'&&key!=='V'?cbBar(t):t)}
function cbGateView(kind,s,key){
 const terms=cbTerms(kind,s,key),ins=cbInputs(kind,s),neg=s.low&&kind!=='mux'&&key!=='V',r=cbModel(kind,s),rowH=110,mid=55+Math.max(0,terms.length-1)*rowH/2,w=790,h=Math.max(150,terms.length*rowH+40);let body='';
 // Each product is a multi-input ANSI AND gate with labelled literals; a barred
 // terminal means the input is already inverted. This is a gate-equivalent view, not a chip netlist.
 terms.forEach((row,i)=>{const y=55+i*rowH,active=row.every(([k,b])=>ins[k]===b),count=row.length;
 row.forEach(([k,b],j)=>{const yy=count===1?y:y-31+j*62/(count-1);body+=cbText(12,yy+3,(b?k:'<tspan text-decoration="overline">'+k+'</tspan>')+' = '+(b?ins[k]:1-ins[k]),'font-size="10"')+cbLine('M98 '+yy+'H198',b?ins[k]:1-ins[k]);});
 body+='<path d="M198 '+(y-38)+'H233A38 38 0 0 1 233 '+(y+38)+'H198Z" class="cb-body"/>'+cbText(228,y+4,active?1:0,'text-anchor="middle" font-weight="700"')+cbLine('M271 '+y+'H'+(330+i*12)+'V'+((terms.length===1?mid:mid-32+i*64/(terms.length-1)))+'H'+(terms.length===1?555:532),+active);});
 const actual=terms.some(row=>row.every(([k,b])=>ins[k]===b))?1:0;
 if(terms.length>1){body+='<path d="M510 '+(mid-42)+'Q562 '+(mid-42)+' 605 '+mid+'Q562 '+(mid+42)+' 510 '+(mid+42)+'Q554 '+mid+' 510 '+(mid-42)+'Z" class="cb-body"/>';if(neg)body+='<circle cx="611" cy="'+mid+'" r="6" class="cb-body"/>';body+=cbLine('M'+(neg?617:605)+' '+mid+'H678',actual^+neg)}
 else if(terms.length===1){if(neg){body+='<path d="M555 '+(mid-24)+'L605 '+mid+'L555 '+(mid+24)+'Z" class="cb-body"/><circle cx="611" cy="'+mid+'" r="6" class="cb-body"/>';body+=cbLine('M617 '+mid+'H678',1-actual)}else body+=cbLine('M555 '+mid+'H678',actual)}
 body+=cbText(690,mid+5,key+' = '+(r.out[key]===null?'X':r.out[key]),'font-weight="750"');
 return cbSvg(w,h,body);
}
/* Commercial device pin names are physical logic levels. A slash denotes active-low. */
const cbChipDefs={
 '74HC151':{pins:['D3','D2','D1','D0','Y','W','/G','GND','C','B','A','D7','D6','D5','D4','VCC'],inputs:['D0','D1','D2','D3','D4','D5','D6','D7','A','B','C','/G'],defaults:{D1:1,A:1},url:'sn74hc151',note:'A es el bit de selección menos significativo. /G=1 fuerza Y=0 y W=1. W es la salida complementaria.'},
 '74HC153':{pins:['/1G','B','1C3','1C2','1C1','1C0','1Y','GND','2Y','2C0','2C1','2C2','2C3','A','/2G','VCC'],inputs:['1C0','1C1','1C2','1C3','2C0','2C1','2C2','2C3','A','B','/1G','/2G'],defaults:{'1C1':1,'2C2':1,A:1},url:'sn74hc153',note:'Dos multiplexores 4:1 con selección A/B común y habilitaciones independientes activas a cero.'},
 '74HC138':{pins:['A','B','C','/G2A','/G2B','G1','/Y7','GND','/Y6','/Y5','/Y4','/Y3','/Y2','/Y1','/Y0','VCC'],inputs:['A','B','C','G1','/G2A','/G2B'],defaults:{A:1,G1:1},url:'sn74hc138',note:'Se habilita con G1=1, /G2A=0 y /G2B=0. La salida seleccionada es 0. En modo demultiplexor se puede aplicar el dato a G1.'},
 '74HC148':{pins:['/I4','/I5','/I6','/I7','/EI','/A2','/A1','GND','/A0','/I0','/I1','/I2','/I3','/GS','/EO','VCC'],inputs:[...cbRange(8).map(i=>'/I'+i),'/EI'],defaults:Object.fromEntries(cbRange(8).map(i=>['/I'+i,i===2?0:1])),url:'sn74hc148',note:'Entradas y código activos a cero; I7 tiene prioridad. GS=0 indica una entrada activa válida; EO=0 indica habilitado sin entrada activa.'},
 'CD4511B':{pins:['B','C','/LT','/BL','LE','D','A','VSS','e','d','c','b','a','g','f','VDD'],inputs:['A','B','C','D','/LT','/BL','LE'],defaults:{A:1,C:1,'/LT':1,'/BL':1},url:'cd4511b',note:'Cátodo común. LE=0 transparente, LE=1 memoriza el código anterior; /LT prueba lámparas y /BL apaga el display.'},
 '74LS47':{pins:['B','C','/LT','/BI-RBO','/RBI','D','A','GND','e','d','c','b','a','g','f','VCC'],inputs:['A','B','C','D','/LT','/BI-RBO','/RBI'],defaults:{A:1,C:1,'/LT':1,'/BI-RBO':1,'/RBI':1},url:'sn74ls47',note:'Ánodo común, salidas de colector abierto (1 significa liberada con carga/pull-up). /BI domina el apagado; /RBI=0 suprime el cero. Se representa RBO resultante por separado, sin simular cascadas eléctricas.'}
};
function cbChipStart(name){const d=cbChipDefs[name];return {name,inputs:Object.fromEntries(d.inputs.map(k=>[k,d.defaults[k]??0])),latch:0}}
function cbChipModel(st){
 const p=st.inputs,name=st.name,o={},code=(p.A||0)+2*(p.B||0)+4*(p.C||0)+8*(p.D||0);
 let on=null;
 if(name==='74HC151'){o.Y=p['/G']?0:p['D'+code];o.W=1-o.Y}
 if(name==='74HC153'){for(const k of ['1','2'])o[k+'Y']=p['/'+k+'G']?0:p[k+'C'+code]}
 if(name==='74HC138')cbRange(8).forEach(i=>o['/Y'+i]=+(p.G1!==1||p['/G2A']!==0||p['/G2B']!==0||code!==i));
 if(name==='74HC148'){const i=cbRange(8).filter(i=>!p['/I'+i]).at(-1)??-1,valid=!p['/EI']&&i>=0;cbRange(3).forEach(j=>o['/A'+j]=valid?1-(i>>j&1):1);o['/GS']=+!valid;o['/EO']=+(!!p['/EI']||valid)}
 if(name==='CD4511B'){if(!p.LE)st.latch=code;on=!p['/LT']?'abcdefg':!p['/BL']?'':cbSegments[st.latch]||'';[...'abcdefg'].forEach(c=>o[c]=+on.includes(c))}
 if(name==='74LS47'){const blank=!p['/BI-RBO']||(p['/LT']===1&&!p['/RBI']&&code===0);on=blank?'':!p['/LT']?'abcdefg':cbLS47[code];[...'abcdefg'].forEach(c=>o[c]=+!on.includes(c));o.RBO=+!blank}
 return {out:o,on};
}
function cbChipView(st){
 const def=cbChipDefs[st.name],r=cbChipModel(st),pins={...st.inputs,...r.out},label=k=>k.startsWith('/')?'<tspan text-decoration="overline">'+k.slice(1)+'</tspan>':k;
 let body='<rect x="230" y="24" width="200" height="310" rx="12" class="cb-chip"/><path d="M310 24 Q330 60 350 24" fill="#f3f8fa" stroke="#173c50" stroke-width="2"/>'+cbText(330,177,st.name,'text-anchor="middle" font-size="19" font-weight="750" fill="white"')+cbText(330,199,'DIP-16 · vista superior','text-anchor="middle" fill="#d5e5e9" font-size="11"');
 def.pins.forEach((k,i)=>{const left=i<8,y=52+(left?i:15-i)*36,x=left?230:430,end=left?188:472,v=pins[k],click=Object.hasOwn(st.inputs,k);body+=cbLine('M'+x+' '+y+'H'+end,v)+cbText(left?218:442,y-7,i+1,'text-anchor="'+(left?'end':'start')+'" font-size="10"')+'<g '+(click?'data-cb-chip="'+k+'" tabindex="0" role="button" aria-label="'+k+' cambiar"':'')+' class="'+(click?'cb-click':'')+'"><rect x="'+(left?36:472)+'" y="'+(y-12)+'" width="152" height="24" rx="4" class="cb-switch '+(v===1?'high':v===0?'low':'')+'"/>'+cbText(left?48:484,y+4,label(k),'font-weight="650"')+cbText(left?176:612,y+4,v??'—','text-anchor="end"')+'</g>';});
 return cbSvg(660,356,body)+(r.on!==null?'<div class="cb-chip-display">'+cbSvg(130,190,cbSegmentDrawing(r.on,15,10))+'</div>':'')+'<p class="note">'+def.note+' Alimentación indicada, no simulada. No se modelan corrientes, tiempos de propagación ni niveles eléctricos analógicos.</p><a class="textlink" href="https://www.ti.com/lit/ds/symlink/'+def.url+'.pdf" target="_blank" rel="noopener noreferrer">Hoja de datos de Texas Instruments ↗</a>';
}
function cbLab(el,kind){
 let s=cbInitial(kind),tab='sim',target='',chip=null,question=null,score=0,attempts=0,answered=false,feedback='';
 const $=id=>el.querySelector('#cb-'+id),chips=kind==='mux'?['74HC151','74HC153']:kind==='demux'||kind==='dec'?['74HC138']:kind==='enc'?['74HC148']:['CD4511B','74LS47'];
 chip=cbChipStart(chips[0]);
 const select=(id,label,opts,v)=>'<label class="cb-field">'+label+'<select id="cb-'+id+'">'+opts.map(([k,t])=>'<option value="'+k+'" '+(String(k)===String(v)?'selected':'')+'>'+t+'</option>').join('')+'</select></label>';
 const title=cbNames[kind];
 el.innerHTML='<section class="panel cb-lab"><h2>'+title+' · laboratorio interactivo</h2><p>Modifica los niveles lógicos y observa el resultado. Verde = 1, gris = 0, ámbar = indefinido. Azul discontinuo = canal seleccionado, no nivel lógico.</p><div class="cb-tabs" id="cb-tabs">'+[['sim','Simulador'],['gate','Puertas ANSI'],['math','Desarrollo y tabla'],['chip','Circuitos integrados'],['practice','Práctica']].map(([k,t])=>'<button data-cb-tab="'+k+'" type="button">'+t+'</button>').join('')+'</div><div id="cb-body"></div></section>';
 function bindPins(){el.querySelectorAll('[data-cb-pin],[data-cb-chip]').forEach(node=>{const act=()=>{if(node.dataset.cbPin){const k=node.dataset.cbPin;cbSet(kind,s,k,1-cbInputs(kind,s)[k])}else{const k=node.dataset.cbChip;chip.inputs[k]^=1}draw()};node.onclick=act;node.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act()}}})}
 function controls(){
 const nopts=kind==='dec'?[[4,'2 bits / 4 salidas'],[8,'3 bits / 8 salidas'],[16,'4 bits / 16 salidas']]:[[2,'2 canales'],[4,'4 canales'],[8,'8 canales']];
 return '<div class="cb-config">'+(kind!=='display'?select('n',kind==='dec'?'Resolución':'Número de canales',nopts,s.n):select('code','Código BCD decimal',cbRange(16).map(i=>[i,i+(i>9?' · inválido':'')]),s.code))+(kind==='enc'?select('priority','Modo',[[0,'Convencional'],[1,'Prioritario (índice mayor)']],+s.priority):'')+(kind==='enc'||kind==='dec'||kind==='demux'||kind==='display'?select('low',kind==='display'?'Tipo de display':'Polaridad de salida',[[0,kind==='display'?'Cátodo común':'Activa a 1'],[1,kind==='display'?'Ánodo común':'Activa a 0']],+s.low):'')+'</div>';
 }
 function bindControls(){if($('n'))$('n').onchange=()=>{s.n=+$('n').value;s.code=Math.min(s.code,s.n-1);target='';draw()};if($('code'))$('code').onchange=()=>{s.code=+$('code').value;draw()};if($('priority'))$('priority').onchange=()=>{s.priority=!!+$('priority').value;draw()};if($('low'))$('low').onchange=()=>{s.low=!!+$('low').value;draw()}}
 function pinControls(){return '<div class="cb-pin-controls">'+Object.entries(cbInputs(kind,s)).map(([k,v])=>'<button type="button" class="btn secondary" data-cb-pin="'+k+'" aria-pressed="'+!!v+'">'+k+' = '+v+'</button>').join('')+'</div>'}
 function truth(){
  let rows=[],heads=[];
  if(kind==='enc'){heads=['Entrada activa','Código','V'];rows=cbRange(s.n).map(i=>['D'+i,cbBits(i,Math.log2(s.n)).reverse().map(v=>v^+s.low).join(''),1]);rows.push(['Ninguna','X',0],['Varias',s.priority?'Mayor índice':'X',s.priority?1:0]);return '<p>Tabla resumida con EN=1. Pulsa una entrada para activarla individualmente. Los códigos de entradas múltiples solo son válidos en modo prioritario.</p><div class="tablewrap"><table><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,i)=>'<tr><td>'+(i<s.n?'<button type="button" class="btn secondary" data-cb-enc-row="'+i+'">'+r[0]+'</button>':r[0])+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+'</tbody></table></div>'}
  const n=kind==='display'?16:s.n;heads=[kind==='display'?'BCD (DCBA)':'Selección (MSB→LSB)',...Object.keys(cbModel(kind,s).out)];
  return '<p>Tabla para los niveles de datos y habilitación actuales. Pulsa una combinación para cargarla.</p><div class="tablewrap"><table><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+cbRange(n).map(i=>'<tr class="'+(i===s.code?'current':'')+'"><td><button class="btn secondary" data-cb-row="'+i+'">'+cbBits(i,kind==='display'?4:Math.log2(s.n)).reverse().join('')+'</button></td>'+Object.values(cbModel(kind,{...s,code:i}).out).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 }
 function newQuestion(){const n=kind==='display'?4:s.n,z={...s,data:cbRange(8).map(()=>+(Math.random()>.5)),code:Math.floor(Math.random()*(kind==='display'?16:n)),d:+(Math.random()>.5),en:+(Math.random()>.25)};const out=cbModel(kind,z).out,k=Object.keys(out)[Math.floor(Math.random()*Object.keys(out).length)];question={state:z,key:k,answer:out[k]};answered=false;feedback=''}
 function draw(){
  el.querySelectorAll('[data-cb-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cbTab===tab)));
  const out=cbModel(kind,s),keys=Object.keys(out.out);if(!keys.includes(target))target=keys[0];
  const info=kind==='enc'&&!out.valid?'Código no válido: comprueba EN, la cantidad de entradas activas y el modo de prioridad.':kind==='display'&&s.code>9?'Código BCD inválido: el modelo ideal apaga el display.':'';
  if(tab==='sim')$('body').innerHTML=controls()+cbBlock(kind,s)+'<div class="cb-output">'+Object.entries(out.out).map(([k,v])=>'<span>'+k+' <b class="'+(v===1?'high':v===0?'low':'unknown')+'">'+(v===null?'X':v)+'</b></span>').join('')+'</div>'+(info?'<p class="note">'+info+'</p>':'')+(kind==='display'?'<p class="note">Cada segmento requiere su propia resistencia limitadora. Cátodo común: común a GND y salidas activas altas. Ánodo común: común a alimentación y salidas activas bajas. La figura es un diagrama funcional, no un esquema de montaje.</p>':'')+'<p class="small">Aplicación: '+({mux:'selección de sensores',demux:'distribución de órdenes',enc:'codificación de teclas o peticiones de prioridad',dec:'selección de un dispositivo por dirección',display:'indicación numérica de un proceso'}[kind])+'.</p>';
  if(tab==='gate'||tab==='math')$('body').innerHTML=controls()+pinControls()+select('target','Salida a estudiar',keys.map(k=>[k,k]),target)+'<div class="formula cb-formula">'+cbExpression(kind,s,target)+'</div>'+ (tab==='gate'?'<p class="small">Equivalencia mediante productos AND y suma OR, sin minimizar. Las entradas con barra ya están invertidas; el dibujo no reproduce el circuito interno de un integrado.</p>'+cbGateView(kind,s,target):truth())+(info?'<p class="note">'+info+'</p>':'');
  if(tab==='chip')$('body').innerHTML=select('chipname','Componente comercial',chips.map(k=>[k,k]),chip.name)+'<p class="small">Pulsa un pin de entrada para cambiar su nivel físico. La barra identifica señales activas a nivel bajo.</p>'+cbChipView(chip);
  if(tab==='practice'){if(!question)newQuestion();$('body').innerHTML='<h3>Calcula la salida '+question.key+'</h3><p>'+Object.entries(cbInputs(kind,question.state)).map(([k,v])=>k+'='+v).join(' · ')+'</p><p class="small">'+(kind==='enc'?(question.state.priority?'Prioritario':'Convencional')+' · ':'')+'Salida '+(question.state.low?'activa a 0':'activa a 1')+'</p>'+select('answer','Respuesta',[['','Selecciona'],[0,'0'],[1,'1'],['X','X · no válido']],'')+'<div class="btnrow"><button id="cb-check" class="btn">Comprobar</button><button id="cb-reveal" class="btn secondary">Ver solución</button><button id="cb-next" class="btn secondary">Nuevo ejercicio</button></div><p role="status">'+feedback+'</p><p>Aciertos: '+score+' / '+attempts+'</p>'+(answered?'<div class="formula cb-formula">'+cbExpression(kind,question.state,question.key)+'</div>':'');const grade=reveal=>{if(answered)return;const v=$('answer').value;if(!reveal&&v==='')return;const expected=question.answer===null?'X':String(question.answer);attempts++;if(!reveal&&v===expected)score++;answered=true;feedback=(!reveal&&v===expected?'Correcto. ':'Solución: ')+question.key+' = '+expected+'.';draw()};$('check').onclick=()=>grade(false);$('reveal').onclick=()=>grade(true);$('next').onclick=()=>{newQuestion();draw()}}
  bindControls();bindPins();if($('target'))$('target').onchange=()=>{target=$('target').value;draw()};if($('chipname'))$('chipname').onchange=()=>{chip=cbChipStart($('chipname').value);draw()};el.querySelectorAll('[data-cb-row]').forEach(b=>b.onclick=()=>{s.code=+b.dataset.cbRow;draw()});el.querySelectorAll('[data-cb-enc-row]').forEach(b=>b.onclick=()=>{s.en=1;s.data=cbRange(8).map(i=>+(i===+b.dataset.cbEncRow));draw()});
 }
 el.querySelectorAll('[data-cb-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.cbTab;draw()});draw();
}
function cbMux(el){cbLab(el,'mux')}function cbDemux(el){cbLab(el,'demux')}function cbEncoder(el){cbLab(el,'enc')}function cbDecoder(el){cbLab(el,'dec')}function cbDisplay(el){cbLab(el,'display')}
