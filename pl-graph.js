'use strict';
// v0.13.4 — graphical PLC laboratories. The schema-1 simulation engines remain independent.
const pgW=1160,pgH=800;
const pgWire=(d,v,extra='')=>'<path d="'+d+'" class="pg-wire '+(v===null||!Number.isFinite(v)?'unknown':v?'high':'low')+' '+extra+'"/>';
const pgText=(x,y,t,cls='',anchor='middle')=>'<text x="'+x+'" y="'+y+'" class="'+cls+'" text-anchor="'+anchor+'">'+esc(t)+'</text>';
const pgPin=(x,y,id,port,value)=>'<circle cx="'+x+'" cy="'+y+'" r="6" class="pg-pin '+(value===null||!Number.isFinite(value)?'unknown':value?'high':'low')+'" data-pg-terminal="'+id+'" data-pg-port="'+port+'" tabindex="0" role="button" aria-label="'+esc(id+' '+port)+'"><title>'+esc(id+' · '+port)+'</title></circle>';
const pgNumber=v=>Number.isFinite(v)?(Math.abs(v)>=1e7||Math.abs(v)>0&&Math.abs(v)<.001?v.toExponential(2):String(+v.toFixed(4))):'ERR';
const pgButton=(id,label,primary=false)=>'<button type="button" id="'+id+'" class="btn '+(primary?'':'secondary')+'">'+label+'</button>';
const pgChoice=(key,label,opts,v)=>'<label class="pg-field">'+esc(label)+plSel(key,opts,v,label)+'</label>';
const pgCheck=(key,label,v)=>'<label class="pg-check"><input type="checkbox" data-key="'+key+'" '+(v?'checked':'')+'> '+esc(label)+'</label>';
function pgStatus(el,text){$(el,'pgStatus').textContent=text}
function pgInputPanel(el,s,draw){
 $(el,'pgInputs').innerHTML=plInputButtons(s);
 $(el,'pgInputs').querySelectorAll('[data-pl-input]').forEach(b=>b.onclick=()=>{s.v[b.dataset.plInput]^=1;draw()});
}
function pgProjectHeader(kind,title,desc){return '<div class="pg-heading"><div><p class="eyebrow">LABORATORIO '+kind.toUpperCase()+'</p><h2>'+title+'</h2><p class="small">'+desc+'</p></div><div id="pgBadge" class="pg-badge"></div></div>'+plProjectBar()}
function pgLayout(palette,toolbar,canvas,inspector=true){
 return '<div class="pg-workspace"><aside class="pg-palette"><h3>Componentes</h3>'+palette+'</aside><div class="pg-main"><div class="pg-toolbar">'+toolbar+'</div><p id="pgStatus" class="pg-status" role="status"></p><div class="pg-paper" id="pgPaper">'+canvas+'</div><div class="pg-legend"><span><i class="high"></i> Activo / 1</span><span><i></i> Inactivo / 0</span><span><i class="unknown"></i> Sin evaluar / error</span></div></div></div>'+(inspector?'<div id="pgInspector" class="pg-inspector"></div>':'');
}
function pgZoom(){return '<label class="pg-zoom">Zoom <select id="pgZoom"><option value="50">50 %</option><option value="75" selected>75 %</option><option value="100">100 %</option><option value="125">125 %</option><option value="150">150 %</option></select></label>'}
function pgCanvas(){return '<svg id="pgSVG" viewBox="0 0 '+pgW+' '+pgH+'" width="'+pgW+'" height="'+pgH+'" class="pg-svg pg-draggable" aria-label="Lienzo de programación gráfica"></svg>'}
function pgTool(id,label,icon){return '<button type="button" class="pg-tool" id="'+id+'" aria-pressed="false"><span class="pg-tool-icon">'+icon+'</span><span>'+label+'</span></button>'}
function pgPaletteItem(op,label,body){return '<button type="button" class="pg-palette-item" data-pg-add="'+op+'" aria-pressed="false">'+body+'<span>'+label+'</span></button>'}
function pgPlaceOK(p,index,x,y,opt){
 return Number.isInteger(x)&&Number.isInteger(y)&&x%10===0&&y%10===0&&x>=opt.minX&&x<=opt.maxX&&y>=opt.minY&&y<=opt.maxY&&!p.some((r,i)=>i!==index&&Math.abs(r.x-x)<opt.gapX&&Math.abs(r.y-y)<opt.gapY);
}
const pgFOpt={minX:230,maxX:940,minY:80,maxY:730,gapX:180,gapY:120};
const pgGOpt={minX:120,maxX:950,minY:90,maxY:650,gapX:280,gapY:160};
function pgFindFree(p,opt,x,y,index=-1){
 const cells=[];for(let xx=opt.minX;xx<=opt.maxX;xx+=10)for(let yy=opt.minY;yy<=opt.maxY;yy+=10)if(pgPlaceOK(p,index,xx,yy,opt))cells.push({x:xx,y:yy});
 return cells.sort((a,b)=>Math.abs(a.x-x)+Math.abs(a.y-y)-Math.abs(b.x-x)-Math.abs(b.y-y))[0]||null;
}
function pgNormalizePositions(p,opt,arrange){
 const copy=plClone(p);const placed=[];
 for(let i=0;i<copy.length;i++){const r=copy[i];if(!pgPlaceOK(placed,-1,r.x,r.y,opt)){arrange(copy);return copy}placed.push(r)}
 return copy;
}
function pgFLayout(p){
 const depths=[];p.forEach(r=>depths.push(1+Math.max(0,...[r.a,...(r.op==='NOT'?[]:[r.b])].filter(x=>/^B\d+$/.test(x)).map(x=>depths[+x.slice(1)-1]||0))));
 const placed=[];
 p.forEach((r,i)=>{const slot=pgFindFree(placed,pgFOpt,Math.min(900,280+(depths[i]-1)*190),300);if(!slot)throw Error('No hay espacio en el lienzo FBD.');Object.assign(r,slot);placed.push(r)});
}
function pgGLayout(p){p.forEach((r,i)=>{r.x=140+Math.floor(i/4)*300;r.y=110+(i%4)*170})}
function pgRoute(rects,nets,reservedPoints){
 // Orthogonal A* routing on a ten-pixel grid. Distinct nets cannot share edges.
 const cols=pgW/10+1,rows=pgH/10+1,n=cols*rows,key=(x,y)=>y*cols+x,blocked=new Uint8Array(n),reserved=new Set(reservedPoints.map(([x,y])=>key(x/10,y/10))),edgeOwners=new Map(),vertexOwners=new Map(),out=[];
 for(const [x0,y0,x1,y1] of rects)for(let y=Math.max(0,Math.ceil(y0/10));y<=Math.min(rows-1,Math.floor(y1/10));y++)for(let x=Math.max(0,Math.ceil(x0/10));x<=Math.min(cols-1,Math.floor(x1/10));x++)blocked[key(x,y)]=1;
 const edge=(a,b)=>a<b?a+':'+b:b+':'+a;
 for(const net of nets){
  const start=key(net.from[0]/10,net.from[1]/10),end=key(net.to[0]/10,net.to[1]/10),prev=new Int32Array(n).fill(-1),dist=new Float64Array(n).fill(Infinity),heap=[];
  function push(v,c){let i=heap.length;heap.push([v,c]);while(i){const p=(i-1)>>1;if(heap[p][1]<=c)break;heap[i]=heap[p];i=p}heap[i]=[v,c]}
  function pop(){const a=heap[0],z=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let k=i*2+1;if(k+1<heap.length&&heap[k+1][1]<heap[k][1])k++;if(heap[k][1]>=z[1])break;heap[i]=heap[k];i=k}heap[i]=z}return a}
  const h=k=>Math.abs(k%cols-end%cols)+Math.abs(Math.floor(k/cols)-Math.floor(end/cols));
  dist[start]=0;push(start,h(start));
  while(heap.length){const [k,cost]=pop();if(cost>dist[k]+h(k)+1e-8)continue;if(k===end)break;const x=k%cols,y=Math.floor(k/cols);
   for(const [dx,dy] of [[1,0],[0,1],[0,-1],[-1,0]]){const nx=x+dx,ny=y+dy;if(nx<1||nx>=cols-1||ny<1||ny>=rows-1)continue;const z=key(nx,ny),ek=edge(k,z);
    if((blocked[z]||reserved.has(z))&&z!==end&&z!==start)continue;
    if(edgeOwners.has(ek)&&edgeOwners.get(ek)!==net.group)continue;
    const turn=prev[k]>=0&&k-prev[k]!==z-k?.8:0,other=vertexOwners.has(z)&&!vertexOwners.get(z).has(net.group)?8:0;
    const nd=dist[k]+1+turn+other;if(nd<dist[z]){dist[z]=nd;prev[z]=k;push(z,nd+h(z))}
   }
  }
  if(start!==end&&prev[end]===-1){out.push({...net,failed:true,points:[]});continue}
  const cells=[];for(let k=end;k!==-1;k=prev[k]){cells.push(k);if(k===start)break}cells.reverse();
  cells.forEach((k,i)=>{if(!vertexOwners.has(k))vertexOwners.set(k,new Set());vertexOwners.get(k).add(net.group);if(i)edgeOwners.set(edge(cells[i-1],k),net.group)});
  out.push({...net,failed:false,points:cells.map(k=>[k%cols*10,Math.floor(k/cols)*10])});
 }
 return out;
}
function pgPath(points){return points.map(([x,y],i)=>{if(i>0&&i<points.length-1){const a=points[i-1],b=points[i+1];if(a[0]===x&&b[0]===x||a[1]===y&&b[1]===y)return ''}return (i?'L':'M')+x+' '+y}).join('')}
function pgRouteSVG(routes,junctions=false){
 let p='',dots='';const degree=new Map(),seen=new Set(),values=new Map();
 for(const r of routes){if(r.failed)continue;const d=pgPath(r.points);p+='<path d="'+d+'" class="pg-wire-halo"/>'+pgWire(d,r.value,r.alternate?'alternate':'');values.set(r.group,r.value);
  for(let i=1;i<r.points.length;i++){const a=r.points[i-1].join(','),b=r.points[i].join(','),key=r.group+'|'+[a,b].sort().join('|');if(seen.has(key))continue;seen.add(key);for(const v of [a,b]){const k=r.group+'|'+v;degree.set(k,(degree.get(k)||0)+1)}}
 }
 if(junctions)for(const [k,d] of degree){if(d<3)continue;const [group,xy]=k.split('|'),[x,y]=xy.split(',');dots+='<circle cx="'+x+'" cy="'+y+'" r="3.2" class="pg-junction '+(values.get(group)?'high':'low')+'"/>'}
 return p+dots;
}
function pgBindCanvas(el,cb){
 const svg=$(el,'pgSVG');let drag=null;
 const point=e=>{const m=svg.getScreenCTM();if(!m)return [0,0];const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const s=p.matrixTransform(m.inverse());return [Math.round(s.x/10)*10,Math.round(s.y/10)*10]};
 function activate(t){
  const pin=t.closest('[data-pg-terminal]');if(pin){cb.terminal(pin.dataset.pgTerminal,pin.dataset.pgPort);return true}
  const input=t.closest('[data-pg-input]');if(input&&cb.input){cb.input(input.dataset.pgInput);return true}
  return false
 }
 svg.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType!=='touch')return;if(activate(e.target)){e.preventDefault();return}const [x,y]=point(e);if(cb.place(x,y)){e.preventDefault();return}
  const component=e.target.closest('[data-pg-component]');if(component){const i=+component.dataset.pgComponent,position=cb.select(i);if(position){drag={i,dx:position.x-x,dy:position.y-y};svg.setPointerCapture?.(e.pointerId)}e.preventDefault()}else cb.deselect()});
 svg.addEventListener('pointermove',e=>{if(!drag)return;const [x,y]=point(e);cb.move(drag.i,x+drag.dx,y+drag.dy)});
 function end(e){if(drag){drag=null;try{svg.releasePointerCapture?.(e.pointerId)}catch{}cb.finish()}}
 svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
 svg.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){if(activate(e.target)){e.preventDefault();return}const c=e.target.closest('[data-pg-component]');if(c){cb.select(+c.dataset.pgComponent);e.preventDefault()}}});
 svg.addEventListener('dragover',e=>{e.preventDefault();e.dataTransfer.dropEffect='copy'});svg.addEventListener('drop',e=>{e.preventDefault();cb.drop(e.dataTransfer.getData('text/plain'),...point(e))});
 el.addEventListener('keydown',e=>{if(['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;if(e.key==='Escape'){cb.cancel();e.preventDefault()}if(e.key==='Delete'){cb.remove();e.preventDefault()}});
 $(el,'pgZoom').value='75';$(el,'pgZoom').onchange=()=>{const z=+$(el,'pgZoom').value;svg.style.width=pgW*z/100+'px';svg.style.height=pgH*z/100+'px'};
 $(el,'pgZoom').onchange();
}
function pgBindPalette(el,choose){
 el.querySelectorAll('[data-pg-add]').forEach(b=>{b.onclick=()=>choose(b.dataset.pgAdd);b.draggable=true;b.ondragstart=e=>{e.dataTransfer.setData('text/plain',b.dataset.pgAdd);e.dataTransfer.effectAllowed='copy'}});
}
// KOP: fixed rung topology, edited directly on schematic. Keep schema 1 and shared conveyor projects.
function pgKScan(p,s,dt=100){
 const snapshots=[],details=[];
 p.forEach((r,i)=>{
  const a=+(!!plRead(s.v,r.a)!==r.na),b=+(!!plRead(s.v,r.b)!==r.nb),c=+(!!plRead(s.v,r.c)!==r.nc);
  const local={v:s.v,blocks:[s.blocks[i]],cycle:0,history:[]},d=plScanModel([r],local,dt)[0];s.blocks[i]=local.blocks[0];d[0]=i+1;details.push(d);snapshots.push({a,b,c,en:d[1],q:d[3],data:d[4]})
 });
 s.cycle++;s.history.push([s.cycle,...plVars.map(k=>s.v[k])]);if(s.history.length>12)s.history.shift();return {snapshots,details};
}
function pgKContact(x,y,name,neg,pre,post,slot,index,selected){
 return '<g class="pg-k-item '+(selected?'selected':'')+'" data-pg-row="'+index+'" data-pg-slot="'+slot+'" tabindex="0" role="button" aria-label="'+esc('Red '+(index+1)+' contacto '+name)+'"><rect x="'+(x-28)+'" y="'+(y-35)+'" width="76" height="65" rx="6" class="pg-select-box"/>'+pgText(x+10,y-20,name,'pg-label')+'<path d="M'+x+' '+(y-13)+'V'+(y+13)+'M'+(x+20)+' '+(y-13)+'V'+(y+13)+(neg?'M'+(x-5)+' '+(y+16)+'L'+(x+25)+' '+(y-16):'')+'" class="pg-symbol '+(post===1?'energized':'')+'"/></g>';
}
function pgKOutput(x,y,r,snap,i,selected){
 const v=snap?.q??null,op=r.op;let p='<g class="pg-k-item '+(selected?'selected':'')+'" data-pg-row="'+i+'" data-pg-slot="out" tabindex="0" role="button" aria-label="'+esc('Red '+(i+1)+' '+op+' '+r.out)+'"><rect x="'+(x-57)+'" y="'+(y-49)+'" width="114" height="104" rx="6" class="pg-select-box"/>';
 if(['COIL','SET','RESET'].includes(op)){p+=pgText(x,y-22,r.out,'pg-label')+'<path d="M'+(x-13)+' '+(y-15)+'Q'+(x-29)+' '+y+' '+(x-13)+' '+(y+15)+'M'+(x+13)+' '+(y-15)+'Q'+(x+29)+' '+y+' '+(x+13)+' '+(y+15)+'" class="pg-symbol '+(v===1?'energized':'')+'"/>'+pgText(x,y+5,op==='SET'?'S':op==='RESET'?'R':'','pg-label')+pgText(x,y+33,v===null?'—':v,'pg-value')}
 else {p+='<rect x="'+(x-48)+'" y="'+(y-28)+'" width="96" height="65" rx="3" class="pg-block '+(v===1?'energized':'')+'"/>'+pgText(x,y-35,r.out,'pg-label')+pgText(x,y-8,op,'pg-label')+pgText(x,y+10,op==='TON'?'PT '+r.pv*100+' ms':'PV '+r.pv,'pg-small')+pgText(x,y+25,snap?.data??'—','pg-small')}
 return p+'</g>';
}
function pgKSVG(p,trace,selected,slot){
 const width=850,height=p.length*186+20;let svg='<path d="M35 10V'+(height-10)+'M815 10V'+(height-10)+'" class="pg-rail"/>';
 p.forEach((r,i)=>{const y=i*186+52,t=trace[i],a=t?.a??null,b=t?.b??null,c=t?.c??null,en=t?.en??null,series=r.join==='AND',ab=t?(series?a&&b:a||b):null,mainY=y,altY=y+45,third=y+95,coilX=720,active=selected===i;
  const wire=(d,v)=>pgWire(d,v);
  let lines=wire('M35 '+y+'H110',1),items='';
  if(series){
   lines+=wire('M110 '+y+'H190',1)+wire('M210 '+y+'H365',a)+wire('M385 '+y+'H590',ab);
   items+=pgKContact(190,y,r.a,r.na,1,a,'a',i,active&&slot==='a')+pgKContact(365,y,r.b,r.nb,a,ab,'b',i,active&&slot==='b');
  }else{
   lines+=wire('M110 '+y+'H190M110 '+y+'V'+altY+'H190',1)+wire('M210 '+y+'H590',a)+wire('M210 '+altY+'H590',b);
   items+=pgKContact(190,y,r.a,r.na,1,a,'a',i,active&&slot==='a')+pgKContact(190,altY,r.b,r.nb,1,b,'b',i,active&&slot==='b');
  }
  if(r.branch){
   lines+=wire('M110 '+y+'V'+third+'H365',1)+wire('M385 '+third+'H590',c);
   items+=pgKContact(365,third,r.c,r.nc,1,c,'c',i,active&&slot==='c');
  }
  if(!series)lines+=wire('M590 '+altY+'V'+y,t?(b||r.branch&&c?1:0):null);if(r.branch)lines+=wire('M590 '+third+'V'+(series?y:altY),c);
  const block=['TON','CTU'].includes(r.op),left=coilX-(block?48:20),right=coilX+(block?48:20);
  lines+=wire('M590 '+y+'H'+left,en)+wire('M'+right+' '+y+'H815',block?t?.q??null:en);
  items+=pgKOutput(coilX,y,r,t,i,active&&slot==='out');
  svg+='<g><rect x="48" y="'+(y-43)+'" width="75" height="22" rx="5" class="pg-network-tag '+(active?'active':'')+'" data-pg-row="'+i+'" data-pg-slot="row" tabindex="0" role="button"/>'+pgText(85,y-28,'RED '+(i+1),'pg-small')+lines+items+'<path d="M48 '+(y+122)+'H800" class="pg-divider"/></g>';
 });
 return '<svg viewBox="0 0 '+width+' '+height+'" width="'+width+'" height="'+height+'" class="pg-svg pg-kop-svg" aria-label="Redes Ladder interactivas"><g>'+svg+'</g></svg>';
}
function pgKop(el){
 let p=plLoad('kop'),s=plState(),trace=[],details=[],selected=0,slot='a',tool=null,timer=null;
 const get=id=>$(el,id),stop=()=>{if(timer!==null){clearInterval(timer);timer=null}},reset=()=>{stop();s=plState();trace=[];details=[]};
 const palette=[['NA','Contacto NA','—| |—'],['NC','Contacto NC','—|/|—'],['AND','Serie','—| |—| |—'],['OR','Paralelo','┬—| |—┬'],['BRANCH','Rama adicional','└—| |—┘'],['COIL','Bobina','—( )—'],['SET','Set','—(S)—'],['RESET','Reset','—(R)—'],['TON','Temporizador TON','[ TON ]'],['CTU','Contador CTU','[ CTU ]']].map(([op,label,txt])=>pgPaletteItem(op,label,'<b class="pg-ladder-icon">'+txt+'</b>')).join('');
 el.innerHTML='<section class="panel pg-lab">'+pgProjectHeader('KOP','Editor gráfico Ladder','Edita los símbolos sobre cada red. Las redes se ejecutan de arriba abajo, igual que el modelo de scan del laboratorio.')+pgLayout(palette,pgButton('pgNew','Nuevo')+pgButton('pgAdd','Añadir red',true)+pgButton('pgUp','Subir')+pgButton('pgDown','Bajar')+pgButton('pgDelete','Eliminar red'),'<div id="pgRungs"></div>')+'</section><section class="panel pg-monitor"><h2>Simulación de PLC</h2><div id="pgInputs"></div><div class="btnrow">'+pgButton('pgStep','Ejecutar ciclo · 100 ms',true)+pgButton('pgRun','Continuo')+pgButton('pgPause','Pausa')+pgButton('pgReset','Reiniciar')+'</div><div id="pgResults"></div><details><summary>Traza de ejecución y últimos ciclos</summary><div id="pgTrace" class="tablewrap"></div></details><p class="note">Modelo didáctico: dos contactos por red en serie o paralelo, una rama adicional y una instrucción. TON usa ciclos de 100 ms y CTU conserva CV hasta reiniciar. No es un compilador TIA Portal. Comparte proyectos con la cinta transportadora.</p></section>';
 function setStatus(t){pgStatus(el,t)}
 function drawDiagram(){get('pgRungs').innerHTML=pgKSVG(p,trace,selected,slot)}
 function inspect(){const r=p[selected],refs=[...plVars,'0','1'];get('pgInspector').innerHTML='<div class="pg-inspector-heading"><h3>Red '+(selected+1)+'</h3><span class="small">Elemento seleccionado: '+({a:'contacto A',b:'contacto B',c:'rama C',out:'instrucción',row:'red'}[slot])+'</span></div><div class="pg-fields">'+pgChoice('a','Contacto A',refs,r.a)+pgCheck('na','A negado (NC)',r.na)+pgChoice('join','Unión',[['AND','Serie'],['OR','Paralelo']],r.join)+pgChoice('b','Contacto B',refs,r.b)+pgCheck('nb','B negado (NC)',r.nb)+pgCheck('branch','Rama C activa',r.branch)+pgChoice('c','Contacto C',refs,r.c)+pgCheck('nc','C negado (NC)',r.nc)+pgChoice('op','Instrucción',plOps,r.op)+pgChoice('out','Destino',plOut,r.out)+'<label class="pg-field">PV'+plNum('pv',r.pv,1,1000,'Consigna')+'</label></div>';
  get('pgInspector').querySelectorAll('[data-key]').forEach(c=>c.onchange=()=>{if(c.validity&&!c.validity.valid){inspect();return}r[c.dataset.key]=c.type==='checkbox'?c.checked:c.type==='number'?c.valueAsNumber:c.value;reset();draw();setStatus('Red modificada. Estado de ejecución reiniciado.')});
 }
 function draw(){drawDiagram();inspect();get('pgBadge').textContent=p.length+' redes · ciclo '+s.cycle;get('pgAdd').disabled=p.length>=12;get('pgDelete').disabled=p.length<=1;get('pgUp').disabled=selected===0;get('pgDown').disabled=selected===p.length-1;el.querySelectorAll('[data-pg-add]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pgAdd===tool)));monitor()}
 function monitor(){pgInputPanel(el,s,monitor);get('pgResults').innerHTML=metrics([['Ciclos',s.cycle],...plOut.map(k=>[k,s.v[k]])]);get('pgTrace').innerHTML=(details.length?tableHTML(['Red','EN','Destino','Q','ET / CV'],details):'')+(s.history.length?tableHTML(['Ciclo',...plVars],s.history):'');get('pgRun').disabled=timer!==null;get('pgPause').disabled=timer===null}
 function step(){const r=pgKScan(p,s);trace=r.snapshots;details=r.details;drawDiagram();monitor();get('pgBadge').textContent=p.length+' redes · ciclo '+s.cycle}
 function apply(op,i,part){selected=i;slot=part;const r=p[i];if(op==='NA'||op==='NC'){if(!['a','b','c'].includes(part)){setStatus('Selecciona un contacto para aplicar NA o NC.');return}if(part==='c')r.branch=true;r['n'+part]=op==='NC'}else if(op==='AND'||op==='OR')r.join=op;else if(op==='BRANCH')r.branch=!r.branch;else if(plOps.includes(op)){r.op=op;slot='out'}tool=null;reset();draw();setStatus('Red '+(i+1)+' actualizada. Configura la dirección en el inspector.')}
 function choose(op){tool=op;setStatus('Selecciona una red o un contacto para aplicar '+op+'.');el.querySelectorAll('[data-pg-add]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pgAdd===op)))}
 function target(t){return t.closest('[data-pg-row]')}
 function click(t){const a=target(t);if(!a)return;const i=+a.dataset.pgRow,part=a.dataset.pgSlot;if(tool)apply(tool,i,part);else{selected=i;slot=part;draw();setStatus('Elemento seleccionado. Edita sus parámetros en el inspector.')}}
 get('pgRungs').onclick=e=>click(e.target);get('pgRungs').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){click(e.target);e.preventDefault()}};
 get('pgRungs').ondragover=e=>e.preventDefault();get('pgRungs').ondrop=e=>{e.preventDefault();const a=target(e.target),op=e.dataTransfer.getData('text/plain');if(a&&['NA','NC','AND','OR','BRANCH',...plOps].includes(op))apply(op,+a.dataset.pgRow,a.dataset.pgSlot)};
 pgBindPalette(el,choose);
 function replace(v){p=v;selected=0;slot='a';tool=null;reset();draw()}
 plBindProject(el,'kop',()=>p,replace);
 const blank=()=>({a:'I0',na:false,b:'1',nb:false,join:'AND',c:'0',nc:false,branch:false,out:'Q0',op:'COIL',pv:5});
 get('pgNew').onclick=()=>replace([blank()]);get('pgAdd').onclick=()=>{if(p.length<12){p.push(blank());selected=p.length-1;reset();draw()}};get('pgDelete').onclick=()=>{if(p.length>1){p.splice(selected,1);selected=Math.min(selected,p.length-1);reset();draw()}};
 function shift(d){const j=selected+d;if(j<0||j>=p.length)return;[p[j],p[selected]]=[p[selected],p[j]];selected=j;reset();draw()}
 get('pgUp').onclick=()=>shift(-1);get('pgDown').onclick=()=>shift(1);get('pgStep').onclick=()=>{stop();step()};get('pgRun').onclick=()=>{if(timer===null){timer=setInterval(()=>{if(!el.isConnected){stop();return}step()},100);monitor()}};get('pgPause').onclick=()=>{stop();monitor()};get('pgReset').onclick=()=>{reset();draw()};
 el.addEventListener('keydown',e=>{if(e.key==='Escape'){tool=null;draw();setStatus('Selecciona un elemento de la red.')}});
 setStatus('Pulsa un símbolo o arrastra una instrucción desde la paleta.');draw();
}


// FBD: blocks can be freely positioned; connections preserve the ordered, acyclic schema-1 model.
const pgFSources=['I0','I1','I2','I3','N0','N1','0','1'];
function pgFPin(p,id,port){
 const src=pgFSources.indexOf(id);if(src>=0)return [120,100+src*80];
 const r=p[+id.slice(1)-1];if(!r)return null;
 return port==='out'?[r.x+140,r.y]:[r.x-20,r.y+(r.op==='NOT'?0:port==='a'?-20:20)]
}
function pgFConnections(p,values){
 const rects=[[10,70,100,690],...p.map(r=>[r.x-10,r.y-50,r.x+130,r.y+50])],reserved=pgFSources.map(id=>pgFPin(p,id,'out')),nets=[];
 p.forEach((r,i)=>{const id='B'+(i+1);reserved.push(pgFPin(p,id,'out'));for(const port of r.op==='NOT'?['a']:['a','b']){const to=pgFPin(p,id,port);reserved.push(to);nets.push({group:r[port],source:r[port],target:id,port,from:pgFPin(p,r[port],'out'),to,value:values[r[port]]})}});
 return pgRoute(rects,nets,reserved);
}
function pgFRemove(p,index){
 const id='B'+(index+1);p.splice(index,1);
 for(const r of p)for(const k of ['a','b'])if(r[k]===id)r[k]='0';else if(/^B\d+$/.test(r[k])&&+r[k].slice(1)>index+1)r[k]='B'+(+r[k].slice(1)-1)
}
function pgFConnect(p,source,target,port){
 const i=+target.slice(1)-1,r=p[i];if(!r||!['a','b'].includes(port)||r.op==='NOT'&&port==='b'||!plFsrc(i).includes(source))return false;
 r[port]=source;return true;
}
function pgFSVG(p,s,n,selected,pending){
 const result=plFBDModel(p,{...s.v,N0:n[0],N1:n[1]}),values={...s.v,N0:n[0],N1:n[1],'0':0,'1':1};result.forEach((r,i)=>values['B'+(i+1)]=r.q);
 const routes=pgFConnections(p,values);let shapes='';
 for(const id of pgFSources){const [x,y]=pgFPin(p,id,'out'),v=values[id],clickable=/^I[0-3]$/.test(id);shapes+='<g '+(clickable?'data-pg-input="'+id+'" tabindex="0" role="button" aria-label="Cambiar '+id+'"':'')+' class="pg-source"><rect x="15" y="'+(y-20)+'" width="85" height="40" rx="6" class="pg-block"/>'+pgText(25,y-3,id,'pg-label','start')+pgText(88,y+12,pgNumber(v),'pg-small','end')+'</g>'+pgWire('M100 '+y+'H120',v)+pgPin(x,y,id,'out',v)}
 p.forEach((r,i)=>{const id='B'+(i+1),{x,y}=r,v=result[i],on=Number.isFinite(v.q)&&v.q!==0;
  shapes+='<g class="pg-component '+(selected===i?'selected':'')+'" data-pg-component="'+i+'" tabindex="0" role="button" aria-label="Seleccionar '+id+' '+r.op+'"><rect x="'+(x-8)+'" y="'+(y-55)+'" width="136" height="105" rx="6" class="pg-select-box"/>'+pgText(x+60,y-45,id,'pg-label')+'<rect x="'+x+'" y="'+(y-39)+'" width="120" height="78" rx="3" class="pg-block '+(on?'energized':'')+'"/>'+pgText(x+60,y-17,r.op,'pg-label')+pgText(x+60,y+9,pgNumber(v.q),'pg-value')+pgText(x+60,y+27,'OUT','pg-tiny')+'</g>';
  for(const port of r.op==='NOT'?['a']:['a','b']){const [px,py]=pgFPin(p,id,port),value=v[port];shapes+=pgWire('M'+px+' '+py+'H'+x,value)+pgText(x+5,py+4,port==='a'?'1':'2','pg-tiny','start')+pgPin(px,py,id,port,value)}
  const [ox,oy]=pgFPin(p,id,'out');shapes+=pgWire('M'+(x+120)+' '+oy+'H'+ox,v.q)+pgPin(ox,oy,id,'out',v.q);
 });
 const pick=pending?pgFPin(p,pending,'out'):null;if(pick)shapes+='<circle cx="'+pick[0]+'" cy="'+pick[1]+'" r="10" class="pg-pending"/>';
 return {html:'<g>'+pgRouteSVG(routes,true)+shapes+'</g>',result,failed:routes.filter(r=>r.failed).length};
}
function pgFbd(el){
 let p=pgNormalizePositions(plLoad('fbd'),pgFOpt,pgFLayout),s=plState(),n=[10,4],selected=-1,pending=null,placing=null,mode='select';
 const get=id=>$(el,id),palette=plFops.map(op=>pgPaletteItem(op,op,'<svg viewBox="0 0 70 40" aria-hidden="true"><rect x="15" y="5" width="40" height="30" rx="2"/><path d="M4 13H15M4 27H15M55 20H66"/><text x="35" y="24" text-anchor="middle">'+op+'</text></svg>')).join('')+'<h3>Herramientas</h3>'+pgTool('pgSelect','Seleccionar / mover','↖')+pgTool('pgConnect','Conectar','↳')+pgTool('pgDisconnect','Quitar conexión','×')+pgTool('pgDelete','Eliminar bloque','−');
 el.innerHTML='<section class="panel pg-lab">'+pgProjectHeader('FBD','Editor gráfico de bloques','Arrastra bloques al lienzo, conecta salidas a entradas y modifica los valores para comprobar el resultado.')+pgLayout(palette,pgButton('pgNew','Nuevo')+pgButton('pgArrange','Ordenar')+pgZoom(),pgCanvas())+'</section><section class="panel pg-monitor"><h2>Entradas y supervisión</h2><div id="pgInputs"></div><div class="fieldrow"><label>N0<input id="pgN0" type="number" step="any" value="10"></label><label>N1<input id="pgN1" type="number" step="any" value="4"></label></div><div id="pgResults" class="tablewrap"></div><p class="note">Modelo combinacional de hasta 12 bloques, con conexión a fuentes o bloques anteriores (orden B1, B2…). El destino de un cable retirado vuelve a la constante 0. El color verde indica señal numérica distinta de cero (o BOOL a 1). Las operaciones lógicas interpretan cualquier valor distinto de cero como verdadero; SEL se conserva como selector didáctico de dos entradas (G ? IN : 0), no como la instrucción IEC completa. DIV por cero propaga ERROR.</p></section>';
 const say=t=>pgStatus(el,t);let status='Selecciona o arrastra un bloque de la paleta. Pulsa una salida y después una entrada para conectarlas.';
 function draw(full=true){const out=pgFSVG(p,s,n,selected,pending);get('pgSVG').innerHTML=out.html;get('pgSVG').dataset.mode=mode;get('pgBadge').textContent=p.length+' bloques';say(status+(out.failed?' · '+out.failed+' cable(s) sin ruta: mueve los bloques para dejar espacio.':''));if(!full)return;
  get('pgDelete').disabled=selected<0||p.length<=1;
  for(const [id,m] of [['pgSelect','select'],['pgConnect','wire'],['pgDisconnect','disconnect']])get(id).setAttribute('aria-pressed',String(mode===m));
  el.querySelectorAll('[data-pg-add]').forEach(b=>b.setAttribute('aria-pressed',String(placing===b.dataset.pgAdd)));
  const r=p[selected];
  get('pgInspector').innerHTML=r?'<div class="pg-inspector-heading"><h3>B'+(selected+1)+' · '+r.op+'</h3><span class="small">Los bloques se evalúan en orden B1 → B'+p.length+'.</span></div><div class="pg-fields">'+pgChoice('op','Operación',plFops,r.op)+pgChoice('a',r.op==='SEL'?'G':'IN1',plFsrc(selected),r.a)+(r.op==='NOT'?'':pgChoice('b',r.op==='SEL'?'IN':'IN2',plFsrc(selected),r.b))+'</div>':'<p class="small">Selecciona un bloque para editar sus propiedades y conexiones.</p>';
  if(r)get('pgInspector').querySelectorAll('[data-key]').forEach(c=>c.onchange=()=>{r[c.dataset.key]=c.value;draw()});
  pgInputPanel(el,s,draw);get('pgResults').innerHTML=tableHTML(['Bloque','Operación','IN1','IN2','OUT'],out.result.map((r,i)=>['B'+(i+1),p[i].op,pgNumber(r.a),p[i].op==='NOT'?'—':pgNumber(r.b),pgNumber(r.q)]));
 }
 function setMode(m){mode=m;pending=null;placing=null;status=m==='wire'?'Selecciona una salida y luego una entrada de un bloque posterior.':m==='disconnect'?'Pulsa una entrada para devolverla a la constante 0.':'Arrastra un bloque para cambiar su posición.';draw()}
 function choose(op){if(p.length>=12){say('Máximo de 12 bloques.');return}placing=op;pending=null;mode='place';status='Coloca el bloque '+op+' en una zona libre.';draw()}
 function add(op,x,y){if(!plFops.includes(op)||p.length>=12||!pgPlaceOK(p,-1,x,y,pgFOpt)){say('No se puede colocar aquí: utiliza una zona libre (máximo 12 bloques).');return false}p.push({op,a:'0',b:'0',x,y});selected=p.length-1;setMode('select');return true}
 function remove(){if(selected<0||p.length<=1)return;pgFRemove(p,selected);selected=-1;pending=null;status='Bloque eliminado. Las entradas afectadas vuelven a 0.';draw()}
 function terminal(id,port){
  if(port==='out'){if(mode==='disconnect'){say('Pulsa una entrada, no una salida.');return}pending=id;mode='wire';placing=null;status='Salida '+id+' seleccionada. Pulsa una entrada de destino.';draw();return}
  if(mode==='disconnect'){const r=p[+id.slice(1)-1];if(r)r[port]='0';status='Entrada desconectada: fuente 0.';draw();return}
  if(!pending){say('Selecciona primero una salida.');return}
  if(pgFConnect(p,pending,id,port)){status=pending+' → '+id+' conectado.';pending=null}else status='Conexión rechazada: el origen debe ser una fuente o un bloque anterior.';draw()
 }
 pgBindCanvas(el,{terminal,input:id=>{s.v[id]^=1;draw()},place:(x,y)=>{if(!placing)return false;add(placing,x,y);return true},drop:add,select:i=>{selected=i;draw();return mode==='select'?p[i]:null},deselect:()=>{if(mode==='select'){selected=-1;draw()}},move:(i,x,y)=>{if(pgPlaceOK(p,i,x,y,pgFOpt)&&(p[i].x!==x||p[i].y!==y)){Object.assign(p[i],{x,y});draw(false)}},finish:()=>draw(),cancel:()=>setMode('select'),remove});
 pgBindPalette(el,choose);get('pgSelect').onclick=()=>setMode('select');get('pgConnect').onclick=()=>setMode('wire');get('pgDisconnect').onclick=()=>setMode('disconnect');get('pgDelete').onclick=remove;
 function replace(v){p=pgNormalizePositions(v,pgFOpt,pgFLayout);s=plState();selected=-1;setMode('select')}
 plBindProject(el,'fbd',()=>p,replace);get('pgNew').onclick=()=>replace([{op:'AND',a:'0',b:'0'}]);get('pgArrange').onclick=()=>{pgFLayout(p);draw()};for(let i=0;i<2;i++)get('pgN'+i).oninput=()=>{n[i]=get('pgN'+i).valueAsNumber;draw()};draw();
}
// GRAFCET: free positioning of steps and explicit transition links, with original single-token engine.
function pgGRemove(p,index){
 if(index<=0||index>=p.length)return false;
 p.splice(index,1);for(const r of p)for(const k of ['target','target2'])r[k]=r[k]===index?0:r[k]>index?r[k]-1:r[k];return true;
}
function pgGConnect(p,source,port,target){
 if(!p[source]||!p[target]||!['main','alt'].includes(port))return false;
 if(port==='alt'){p[source].alt=true;p[source].target2=target}else p[source].target=target;return true
}
function pgGPin(p,i,port){const r=p[i];if(!r)return null;return port==='in'?[r.x,r.y-50]:[r.x+(r.alt?(port==='main'?-40:50):0),r.y+90]}
function pgGConnections(p,s){
 const nets=[],reserved=[],rects=p.map(r=>[r.x-90,r.y-40,r.x+170,r.y+80]);
 p.forEach((r,i)=>{reserved.push(pgGPin(p,i,'in'));for(const port of r.alt?['main','alt']:['main'])reserved.push(pgGPin(p,i,port))});
 p.forEach((r,i)=>{const active=s.step===i,main=!!plRead(s.v,r.a)!==r.not;
  for(const port of r.alt?['main','alt']:['main']){const target=port==='main'?r.target:r.target2;const value=+(active&&(port==='main'?main:!main&&!!plRead(s.v,r.b)));nets.push({group:'E'+target,from:pgGPin(p,i,port),to:pgGPin(p,target,'in'),value,alternate:port==='alt'})}
 });
 const routes=pgRoute(rects,nets,reserved);return routes.sort((a,b)=>a.value-b.value)
}
function pgGSVG(p,s,selected,pending){
 const routes=pgGConnections(p,s);let shapes='';
 p.forEach((r,i)=>{const {x,y}=r,active=s.step===i,id='E'+i,a=!!plRead(s.v,r.a)!==r.not,b=r.alt&&!!plRead(s.v,r.b),main=+(active&&a),alt=+(active&&!a&&b);
  shapes+=pgWire('M'+x+' '+(y-50)+'V'+(y-25),+active)+'<path d="M'+(x-4)+' '+(y-34)+'L'+x+' '+(y-28)+'L'+(x+4)+' '+(y-34)+'" class="pg-symbol"/>'+pgPin(x,y-50,id,'in',+active);
  shapes+='<g class="pg-component '+(selected===i?'selected':'')+'" data-pg-component="'+i+'" tabindex="0" role="button" aria-label="Seleccionar etapa '+i+'"><rect x="'+(x-34)+'" y="'+(y-35)+'" width="199" height="70" rx="6" class="pg-select-box"/><rect x="'+(x-25)+'" y="'+(y-25)+'" width="50" height="50" class="pg-block '+(active?'energized':'')+'"/>'+(i===0?'<rect x="'+(x-20)+'" y="'+(y-20)+'" width="40" height="40" class="pg-initial"/>':'')+pgText(x,y+5,String(i),'pg-stage-number')+pgWire('M'+(x+25)+' '+y+'H'+(x+45),+active)+'<rect x="'+(x+45)+'" y="'+(y-18)+'" width="115" height="36" rx="2" class="pg-block '+(active&&r.action!=='0'?'energized':'')+'"/>'+pgText(x+102,y+5,r.action==='0'?'Sin acción':r.action,'pg-label')+'</g>';
  if(active)shapes+=pgText(x-32,y+4,'ACTIVA','pg-active-text','end');
  shapes+=pgWire('M'+x+' '+(y+25)+'V'+(y+35),+active);
  for(const port of r.alt?['main','alt']:['main']){const [px,py]=pgGPin(p,i,port),isAlt=port==='alt',v=isAlt?alt:main,cond=isAlt?r.b:r.a,neg=!isAlt&&r.not;
   shapes+=pgWire('M'+x+' '+(y+35)+'H'+px+'V'+(y+57),+active)+'<path d="M'+(px-17)+' '+(y+57)+'H'+(px+17)+'" class="pg-transition '+(v?'energized':'')+'"/>'+pgWire('M'+px+' '+(y+57)+'V'+py,v);
   const tx=px+21,ty=y+61;
   shapes+='<text x="'+tx+'" y="'+ty+'" class="pg-label" text-anchor="start">'+(neg?'<tspan text-decoration="overline">'+esc(cond)+'</tspan>':esc(cond))+'</text>'+pgText(px,y+78,isAlt?'alt.':'t'+i,'pg-tiny');
   shapes+=pgPin(px,py,id,port,v)
  }
 });
 if(pending){const [px,py]=pgGPin(p,pending.index,pending.port);shapes+='<circle cx="'+px+'" cy="'+py+'" r="10" class="pg-pending"/>'}
 return {html:'<g>'+pgRouteSVG(routes)+shapes+'</g>',failed:routes.filter(r=>r.failed).length};
}
function pgGrafcet(el){
 let p=pgNormalizePositions(plLoad('grafcet'),pgGOpt,pgGLayout),s={...plState(),step:0},selected=-1,pending=null,placing=false,mode='select',timer=null;
 const get=id=>$(el,id),stop=()=>{if(timer!==null){clearInterval(timer);timer=null}},reset=()=>{stop();s={...plState(),step:0}},palette=pgPaletteItem('STEP','Etapa','<svg viewBox="0 0 70 40" aria-hidden="true"><rect x="23" y="6" width="24" height="24"/><text x="35" y="22" text-anchor="middle">n</text></svg>')+'<h3>Herramientas</h3>'+pgTool('pgSelect','Seleccionar / mover','↖')+pgTool('pgConnect','Conectar transición','↳')+pgTool('pgAlt','Añadir / quitar alternativa','Y')+pgTool('pgDelete','Eliminar etapa','−');
 el.innerHTML='<section class="panel pg-lab">'+pgProjectHeader('GRAFCET','Editor gráfico de etapas y transiciones','Construye secuencias con etapas, acciones y receptividades. Mueve las etapas o conecta los terminales de transición con una etapa de destino.')+pgLayout(palette,pgButton('pgNew','Nuevo')+pgButton('pgArrange','Ordenar')+pgZoom(),pgCanvas())+'</section><section class="panel pg-monitor"><h2>Simulación de la secuencia</h2><div id="pgInputs"></div><div class="btnrow">'+pgButton('pgStep','Evaluar transiciones',true)+pgButton('pgRun','Continuo')+pgButton('pgPause','Pausa')+pgButton('pgReset','Reiniciar en E0')+'</div><div id="pgResults"></div><details><summary>Historial de transiciones</summary><div id="pgTrace" class="tablewrap"></div></details><p class="note">Modelo didáctico de token único, E0 inicial, máximo 12 etapas, una acción continua por etapa y hasta dos transiciones alternativas con prioridad de la principal. Un cambio de etapa como máximo por ciclo. No incluye divergencias simultáneas AND, acciones memorizadas ni receptividades temporizadas.</p></section>';
 let status='Selecciona una etapa o coloca una nueva. Los terminales inferiores son transiciones; los superiores reciben conexiones.';
 function draw(full=true){const r=pgGSVG(p,s,selected,pending);get('pgSVG').innerHTML=r.html;get('pgSVG').dataset.mode=mode;get('pgBadge').textContent='E'+s.step+' · ciclo '+s.cycle;pgStatus(el,status+(r.failed?' · '+r.failed+' transición(es) sin ruta: reorganiza las etapas.':''));if(!full)return;
  get('pgDelete').disabled=selected<=0;get('pgAlt').disabled=selected<0;for(const [id,m] of [['pgSelect','select'],['pgConnect','wire']])get(id).setAttribute('aria-pressed',String(mode===m));el.querySelectorAll('[data-pg-add]').forEach(b=>b.setAttribute('aria-pressed',String(placing)));
  const stage=p[selected],ins=['0','1',...plVars.slice(0,4)],targets=p.map((_,i)=>[i,'E'+i]);
  get('pgInspector').innerHTML=stage?'<div class="pg-inspector-heading"><h3>E'+selected+(selected===0?' · Inicial':'')+'</h3><span class="small">Acciones y receptividades de la etapa.</span></div><div class="pg-fields">'+pgChoice('action','Acción',[['0','Sin acción'],...plOut],stage.action)+pgChoice('a','Receptividad',ins,stage.a)+pgCheck('not','Negar condición',stage.not)+pgChoice('target','Destino principal',targets,stage.target)+pgCheck('alt','Alternativa activa',stage.alt)+(stage.alt?pgChoice('b','Receptividad alternativa',ins,stage.b)+pgChoice('target2','Destino alternativo',targets,stage.target2):'')+'</div>':'<p class="small">Selecciona una etapa para editar su acción y sus transiciones.</p>';
  if(stage)get('pgInspector').querySelectorAll('[data-key]').forEach(c=>c.onchange=()=>{stage[c.dataset.key]=c.type==='checkbox'?c.checked:c.dataset.key.startsWith('target')?+c.value:c.value;reset();draw()});
  pgInputPanel(el,s,draw);get('pgResults').innerHTML=metrics([['Etapa activa','E'+s.step],['Acción activa',p[s.step].action==='0'?'Ninguna':p[s.step].action],['Ciclos',s.cycle]])+tableHTML(['Salida','Valor'],plOut.map(k=>[k,+(p[s.step].action===k)]));get('pgTrace').innerHTML=s.history.length?tableHTML(['Ciclo','Origen','Principal','Alternativa','Destino'],s.history.map(([c,a,b,d,e])=>[c,'E'+a,b,d,'E'+e])):'';get('pgRun').disabled=timer!==null;get('pgPause').disabled=timer===null
 }
 function setMode(m){mode=m;pending=null;placing=false;status=m==='wire'?'Pulsa una transición inferior y luego el terminal superior de una etapa.':'Arrastra una etapa para cambiar su posición.';draw()}
 function choose(){if(p.length>=12){pgStatus(el,'Máximo de 12 etapas.');return}placing=true;mode='place';pending=null;status='Coloca una etapa en una zona libre.';draw()}
 const blank=()=>({action:'0',a:'I0',not:false,target:0,alt:false,b:'I3',target2:0});
 function add(op,x,y){if(op!=='STEP'||p.length>=12||!pgPlaceOK(p,-1,x,y,pgGOpt)){pgStatus(el,'No se puede colocar aquí. Deja espacio para la acción y las transiciones.');return false}p.push({...blank(),x,y});selected=p.length-1;reset();setMode('select');return true}
 function remove(){if(pgGRemove(p,selected)){selected=-1;reset();setMode('select')}}
 function terminal(id,port){const index=+id.slice(1);
  if(port!=='in'){pending={index,port};mode='wire';placing=false;status='Transición de '+id+' seleccionada. Pulsa la entrada de la etapa destino.';draw();return}
  if(!pending){pgStatus(el,'Selecciona primero una transición inferior.');return}
  if(pgGConnect(p,pending.index,pending.port,index)){status='Transición E'+pending.index+' → E'+index+' conectada.';pending=null;reset()}draw()
 }
 pgBindCanvas(el,{terminal,place:(x,y)=>{if(!placing)return false;add('STEP',x,y);return true},drop:add,select:i=>{selected=i;draw();return mode==='select'?p[i]:null},deselect:()=>{if(mode==='select'){selected=-1;draw()}},move:(i,x,y)=>{if(pgPlaceOK(p,i,x,y,pgGOpt)&&(p[i].x!==x||p[i].y!==y)){Object.assign(p[i],{x,y});draw(false)}},finish:()=>draw(),cancel:()=>setMode('select'),remove});
 pgBindPalette(el,choose);get('pgSelect').onclick=()=>setMode('select');get('pgConnect').onclick=()=>setMode('wire');get('pgAlt').onclick=()=>{if(selected>=0){p[selected].alt=!p[selected].alt;reset();setMode('select')}};get('pgDelete').onclick=remove;
 function replace(v){p=pgNormalizePositions(v,pgGOpt,pgGLayout);selected=-1;reset();setMode('select')}
 plBindProject(el,'grafcet',()=>p,replace);get('pgNew').onclick=()=>replace([blank()]);get('pgArrange').onclick=()=>{pgGLayout(p);draw()};get('pgStep').onclick=()=>{stop();plGStep(p,s);draw()};get('pgRun').onclick=()=>{if(timer===null){timer=setInterval(()=>{if(!el.isConnected){stop();return}plGStep(p,s);draw()},500);draw()}};get('pgPause').onclick=()=>{stop();draw()};get('pgReset').onclick=()=>{reset();draw()};draw();
}
