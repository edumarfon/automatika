/* Automatika — biblioteca vectorial de identidad visual.
 * Iconos de asignaturas inspirados en la propuesta 01: azul petróleo, turquesa y ámbar.
 * Las ilustraciones son decorativas; no representan esquemas de conexión. */
const subjectArtwork = Object.freeze({
  ssp: '<path d="M22 30 39 15h73L95 30z" fill="#eef9f8"/><path d="M95 30l17-15v57L95 87z" fill="#40717c"/><rect x="22" y="30" width="73" height="57" rx="3" fill="#d0e6e9"/><rect x="22" y="30" width="29" height="57" rx="3" fill="#153c50"/><path d="M51 31v55m15-55v55m15-55v55M39 15 22 30m32-15L37 30m33-15L53 30m33-15L69 30m32-15L84 30" fill="none"/><rect x="28" y="38" width="17" height="10" rx="2" fill="#56e1d3" stroke="none"/><path d="M29 56h11m-11 7h8" stroke="#f7bb45"/><path d="M31 70h11v10H31z" fill="#eaf7f7"/><g fill="#008c86" stroke="none"><circle cx="59" cy="48" r="3"/><circle cx="59" cy="60" r="3"/><circle cx="59" cy="72" r="3"/><circle cx="74" cy="48" r="3"/><circle cx="74" cy="60" r="3"/><circle cx="74" cy="72" r="3"/><circle cx="88" cy="48" r="3"/><circle cx="88" cy="60" r="3"/><circle cx="88" cy="72" r="3"/></g>',
  potencia: '<path d="M20 78h87M29 85V16" stroke="#173c50" fill="none"/><path d="m25 21 4-7 4 7m67 53 7 4-7 4" fill="none"/><path d="M29 48C39 48 40 22 51 22S64 74 75 74 88 22 99 22" fill="none" stroke="#008d88" stroke-width="4"/><path d="m60 78 28-23v23z" fill="#f7bb45" stroke-width="2"/><path d="M60 78l47-39M107 39v39" fill="none" stroke="#173c50"/><path d="m101 41 6-2-1 7" fill="none"/>',
  senh: '<rect x="16" y="32" width="78" height="38" rx="3" fill="#f7fcfc"/><rect x="16" y="29" width="13" height="44" rx="3" fill="#139e9e"/><rect x="79" y="29" width="15" height="44" rx="3" fill="#139e9e"/><path d="M29 37h50M29 65h50" fill="none"/><rect x="94" y="44" width="19" height="14" rx="2" fill="#d1e5e8"/><rect x="113" y="42" width="8" height="18" rx="2" fill="#f8ffff"/><path d="M23 29V19h10M86 29V19h11" fill="none" stroke="#f2a91e" stroke-width="4"/><circle cx="22.5" cy="39" r="2" fill="#fff" stroke="none"/><circle cx="22.5" cy="63" r="2" fill="#fff" stroke="none"/><circle cx="86.5" cy="39" r="2" fill="#fff" stroke="none"/><circle cx="86.5" cy="63" r="2" fill="#fff" stroke="none"/><path d="M39 79h27m-23-4-4 4 4 4m19-8 4 4-4 4" fill="none" stroke="#008d88"/>',
  documentacion: '<path d="M28 13h53l16 16v57H28z" fill="#f9fdfd"/><path d="M81 13v16h16M35 74h55M69 74v12M80 80h10" fill="none"/><path d="M39 38h37v25H39zM48 38v25M39 50h37" fill="none" stroke="#008b88"/><path d="M39 32h37m-37-3v6m37-6v6M33 38v25m-3-25h6m-6 25h6" fill="none" stroke-width="1.5"/><path d="m83 63 21-28 8 6-21 28-11 4z" fill="#f7bb45"/><path d="m99 41 8 6m-24 16 8 6" fill="none"/>'
});
const hasSubjectArtwork = id => Object.prototype.hasOwnProperty.call(subjectArtwork, id);
function subjectIllustration(id){
  return '<svg class="technical-icon" viewBox="0 0 128 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect x="5" y="4" width="118" height="92" rx="17" fill="#e0f3f2"/><g stroke="#123b4e" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">'+subjectArtwork[id]+'</g></svg>';
}
function industrialHero(){
return `<svg class="industrial-hero" viewBox="0 0 560 342" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<defs>
 <linearGradient id="cellDeck" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#416778"/><stop offset="1" stop-color="#214554"/></linearGradient>
 <linearGradient id="cellRobot" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#a1f2e4"/><stop offset=".48" stop-color="#42c4ba"/><stop offset="1" stop-color="#118780"/></linearGradient>
 <linearGradient id="cellSteel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e6f4f3"/><stop offset="1" stop-color="#92b6bc"/></linearGradient>
 <radialGradient id="cellGlow"><stop stop-color="#48d5c9" stop-opacity=".23"/><stop offset="1" stop-color="#48d5c9" stop-opacity="0"/></radialGradient>
 <pattern id="cellGrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#96d7d2" stroke-opacity=".10"/></pattern>
</defs>
<rect x="8" y="7" width="544" height="328" rx="19" fill="url(#cellGrid)" stroke="#82b8c0" stroke-opacity=".18"/>
<ellipse cx="288" cy="174" rx="248" ry="155" fill="url(#cellGlow)"/>
<g fill="none" stroke="#65c8c0" stroke-width="1.5" stroke-dasharray="4 5" opacity=".8"><path d="M109 97v24h83v67"/><path d="M467 115v28h-47v45"/><path d="M109 251h-38v-40"/><path d="M457 268h43v-46"/></g>
<g fill="#79e3d3"><circle cx="109" cy="97" r="3"/><circle cx="467" cy="115" r="3"/><circle cx="71" cy="211" r="3"/><circle cx="500" cy="222" r="3"/></g>
<!-- Plataforma isométrica -->
<g stroke="#102c3c" stroke-width="2.6" stroke-linejoin="round">
 <path d="m64 239 223-91 220 92-223 88z" fill="#0d2735" opacity=".55" transform="translate(0 9)"/>
 <path d="m64 226 223-91 220 92-223 88z" fill="url(#cellDeck)"/>
 <path d="M64 226v12l220 89v-12z" fill="#183848"/><path d="m284 315 223-88v12l-223 88z" fill="#102e3e"/>
 <path d="m85 227 202-82 199 83-202 79z" fill="none" stroke="#66939d" stroke-width="1.2"/>
 <path d="m92 241 33 14m15 6 33 13m15 6 33 13m15 6 33 13" fill="none" stroke="#6b969e" stroke-width="1.4"/>
 <!-- Cinta transportadora -->
 <g transform="translate(285 176)">
  <path d="M18 45v32l12 5V48m121 51v25l12-5V93M211 70v29l-12 5V75" fill="#6d959f"/>
  <path d="m0 31 62-25 151 62-64 25z" fill="#b0c9ca"/>
  <path d="m8 31 54-22 142 59-55 22z" fill="#254858"/>
  <path d="m0 31 149 62v12L0 43z" fill="#86aeb4"/><path d="m149 93 64-25v12l-64 25z" fill="#43727b"/>
  <g stroke="#59858d" stroke-width="2"><path d="m20 36 53-21m-32 30 53-21m-32 30 53-21m-32 30 53-21m-32 30 53-21m-32 30 53-21m-32 30 53-21"/></g>
  <g stroke-width="1.8"><path d="m36 24 20-8 22 9-21 9z" fill="#f2ce7e"/><path d="M36 24v18l21 9V34z" fill="#e5a944"/><path d="m57 34 21-9v18l-21 8z" fill="#ba8030"/><path d="m113 55 20-8 22 9-21 9z" fill="#d8f4ec"/><path d="M113 55v17l21 9V65z" fill="#9dd8cd"/><path d="m134 65 21-9v17l-21 8z" fill="#579f9b"/></g>
 </g>
 <!-- Base del robot -->
 <path d="m133 220 48-20 62 25-48 21z" fill="#a2c6c7"/><path d="M133 220v16l62 26v-16z" fill="#537d88"/><path d="m195 246 48-21v16l-48 21z" fill="#305b68"/>
 <ellipse cx="188" cy="222" rx="30" ry="13" fill="#173c50"/><path d="M165 222v-20h46v20" fill="#307c85"/><ellipse cx="188" cy="202" rx="23" ry="10" fill="#a6e8df"/>
 <!-- Robot articulado -->
 <path d="m174 197-28-70 29-11 34 70z" fill="#174a5b" transform="translate(6 3)"/>
 <path d="m174 197-28-70 29-11 34 70z" fill="url(#cellRobot)"/>
 <path d="m154 119 95-65 19 29-99 63z" fill="#164b5b" transform="translate(6 3)"/>
 <path d="m154 119 95-65 19 29-99 63z" fill="url(#cellSteel)"/>
 <path d="m258 58 61 39-16 25-58-42z" fill="url(#cellRobot)"/>
 <circle cx="188" cy="192" r="24" fill="#277e85"/><circle cx="188" cy="192" r="16" fill="#b0eae2"/><circle cx="188" cy="192" r="7" fill="#1c5264"/>
 <circle cx="161" cy="128" r="23" fill="#247a83"/><circle cx="161" cy="128" r="15" fill="#b5eee7"/><circle cx="161" cy="128" r="6" fill="#1b5363"/>
 <circle cx="257" cy="69" r="20" fill="#277b83"/><circle cx="257" cy="69" r="12" fill="#ccf3ed"/><circle cx="257" cy="69" r="5" fill="#1b5363"/>
 <circle cx="311" cy="109" r="13" fill="#66bdb9"/><circle cx="311" cy="109" r="5" fill="#173c50"/>
 <path d="M302 120v16h19v-16" fill="#a7c7cb"/><path d="M298 136h27v12h-27z" fill="#183b50"/><path d="m301 148-5 12 7 7m19-19 5 12-7 7" fill="none" stroke="#c3e6e4" stroke-width="5" stroke-linecap="round"/>
 <path d="M311 172v19" stroke="#81e9d8" stroke-dasharray="3 4" stroke-width="1.4" fill="none"/>
 <path d="m160 231 7 3m4 2 7 3m4 2 7 3" stroke="#ffc450" stroke-width="3" fill="none"/>
</g>
<!-- Tarjeta PLC -->
<g stroke="#133b4d" stroke-width="2.2" stroke-linejoin="round" transform="translate(22 28)">
 <rect width="119" height="78" rx="10" fill="#d8f1ef"/>
 <rect x="9" y="10" width="42" height="40" rx="4" fill="#173c50"/>
 <rect x="16" y="17" width="28" height="11" rx="2" fill="#72e6d8" stroke="none"/><path d="M17 35h15m-15 6h9" stroke="#f6bc4f" stroke-linecap="round"/>
 <rect x="54" y="10" width="17" height="40" rx="3" fill="#effafa"/><rect x="73" y="10" width="17" height="40" rx="3" fill="#effafa"/><rect x="92" y="10" width="17" height="40" rx="3" fill="#effafa"/>
 <g fill="#0a9c92" stroke="none"><circle cx="62.5" cy="20" r="2.5"/><circle cx="62.5" cy="30" r="2.5"/><circle cx="62.5" cy="40" r="2.5"/><circle cx="81.5" cy="20" r="2.5"/><circle cx="81.5" cy="30" r="2.5"/><circle cx="81.5" cy="40" r="2.5"/><circle cx="100.5" cy="20" r="2.5"/><circle cx="100.5" cy="30" r="2.5"/><circle cx="100.5" cy="40" r="2.5"/></g>
 <text x="12" y="67" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#173c50" stroke="none">PLC · CONTROL</text>
 <circle cx="105" cy="63" r="3.5" fill="#0b9a90" stroke="none"/>
</g>
<!-- Tarjeta de monitorización -->
<g transform="translate(393 29)">
 <rect width="145" height="90" rx="10" fill="#d8f1ef" stroke="#123b4e" stroke-width="2"/>
 <rect x="9" y="9" width="127" height="55" rx="5" fill="#173c50"/>
 <path d="M18 51h109M18 37h109M18 23h109M34 16v42M57 16v42M80 16v42M103 16v42" stroke="#598b94" opacity=".45" stroke-width=".8" fill="none"/>
 <path d="M18 48h15l8-22 13 13 12-5 9 10 14-24 12 15 10-6 15 8" stroke="#79f0de" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
 <text x="10" y="79" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#173c50">SUPERVISIÓN</text><circle cx="130" cy="75" r="3.5" fill="#0b9a90"/>
</g>
<g font-family="ui-monospace,monospace" font-size="9" fill="#a7d2d3" letter-spacing="1"><text x="25" y="200">E/S</text><text x="441" y="306">SECUENCIA</text></g>
</svg>`;
}


/* v0.12 — biblioteca de iconos reutilizables para recursos y asignaturas.
 * Las miniaturas son ilustraciones, no símbolos normativos ni circuitos ejecutables. */
const iconShapes = Object.freeze({
  motor:'<path d="M25 35h10v30H25zM35 28h48v44H35zM83 36h13v28H83zM96 45h18v10H96z" fill="#cfe4e6"/><path d="M43 32v36m9-36v36m9-36v36m9-36v36" stroke="#168f8a"/><path d="M43 72v7h37v-7M47 28V18h24v10" fill="#f3bd56"/><ellipse cx="35" cy="50" rx="8" ry="22" fill="#80c7c6"/>',
  logic:'<rect x="44" y="23" width="39" height="54" rx="4" fill="#d4eeec"/><path d="M18 36h26m-26 28h26m39-14h26"/><text x="64" y="59" text-anchor="middle" font-size="26" fill="#173c50" stroke="none">&amp;</text><circle cx="18" cy="36" r="4" fill="#eeb953"/><circle cx="18" cy="64" r="4" fill="#eeb953"/>',
  karnaugh:'<rect x="30" y="18" width="68" height="64" rx="3" fill="#fff"/><path d="M47 18v64m17-64v64m17-64v64M30 34h68M30 50h68M30 66h68"/><rect x="32" y="20" width="30" height="28" rx="6" fill="#76d5cb" fill-opacity=".72" stroke="#008d88"/><g fill="#173c50" stroke="none" font-size="12" font-family="monospace" text-anchor="middle"><text x="39" y="30">1</text><text x="55" y="30">1</text><text x="39" y="45">1</text><text x="55" y="45">1</text><text x="72" y="61">0</text><text x="89" y="77">0</text></g>',
  bits:'<rect x="13" y="30" width="102" height="40" rx="5" fill="#f7fcfc"/><g fill="#8bd9cf"><rect x="18" y="36" width="20" height="28" rx="3"/><rect x="66" y="36" width="20" height="28" rx="3"/></g><g fill="#173c50" stroke="none" font-family="monospace" font-size="19" text-anchor="middle"><text x="28" y="57">1</text><text x="52" y="57">0</text><text x="76" y="57">1</text><text x="100" y="57">0</text></g>',
  mux:'<path d="M43 17 85 34v32L43 83z" fill="#bce9e4"/><path d="M17 28h26m-26 15h26m-26 15h26m-26 15h26m42-23h25M62 75v14"/><path d="M43 43l42 7" stroke="#008c87" stroke-width="4"/><circle cx="17" cy="43" r="4" fill="#f4b746"/>',
  display:'<rect x="37" y="10" width="54" height="80" rx="8" fill="#173c50"/><g stroke="#75ead8" stroke-width="6"><path d="M51 24h26M51 50h26M51 76h26M47 29v15M81 29v15M47 56v15M81 56v15"/></g>',
  memory:'<rect x="35" y="19" width="58" height="62" rx="7" fill="#163c50"/><rect x="45" y="29" width="38" height="42" rx="3" fill="#a5e5dd"/><path d="M22 30h13m-13 13h13m-13 14h13m-13 13h13m58-40h13m-13 13h13m-13 14h13m-13 13h13M52 39h24M52 50h24M52 61h17" stroke="#078b88"/>',
  timer:'<circle cx="64" cy="54" r="29" fill="#e5f4f3"/><path d="M64 54V35m0 19 14 9M56 16h16m-8 0v9m24 7 6-6" fill="none"/><circle cx="64" cy="54" r="4" fill="#f4b746"/>',
  counter:'<rect x="21" y="24" width="86" height="52" rx="8" fill="#173c50"/><rect x="29" y="32" width="70" height="36" rx="3" fill="#ccf0e9"/><text x="64" y="58" text-anchor="middle" font-size="24" font-family="monospace" fill="#173c50" stroke="none">024</text>',
  kop:'<path d="M19 18v64m90-64v64M19 40h23m12 0h19m18 0h18M42 31v18m12-18v18M73 31q-9 9 0 18m18-18q9 9 0 18M19 68h23m12 0h55M42 59v18m12-18v18" fill="none"/><path d="M19 40h23m12 0h19" stroke="#008d88" stroke-width="4"/>',
  fbd:'<rect x="15" y="19" width="37" height="27" rx="3" fill="#c5eae5"/><rect x="15" y="55" width="37" height="27" rx="3" fill="#d6e8ed"/><rect x="77" y="32" width="36" height="35" rx="3" fill="#f5d38c"/><path d="M52 32h12v10h13M52 68h12V56h13" fill="none"/><path d="M26 32h15m-8-7v14M26 68h15m62-25H87m0 11h16" fill="none"/>',
  grafcet:'<rect x="47" y="12" width="34" height="23" fill="#d6eeeb"/><rect x="51" y="16" width="26" height="15" fill="none"/><path d="M64 35v17m-11-8h22M64 75v13"/><rect x="47" y="52" width="34" height="23" fill="#f4d18c"/><path d="M81 63h15V28H81" fill="none" stroke="#008d88"/>',
  network:'<rect x="44" y="15" width="40" height="25" rx="4" fill="#bce8e3"/><rect x="14" y="65" width="40" height="23" rx="4" fill="#e9f4f4"/><rect x="74" y="65" width="40" height="23" rx="4" fill="#e9f4f4"/><path d="M64 40v14H34v11m30-11h30v11"/><circle cx="64" cy="54" r="5" fill="#f4b746"/>',
  calculator:'<rect x="37" y="9" width="54" height="82" rx="6" fill="#d4e9e9"/><rect x="44" y="16" width="40" height="17" rx="3" fill="#173c50"/><g fill="#f8ffff"><rect x="44" y="40" width="10" height="10" rx="2"/><rect x="59" y="40" width="10" height="10" rx="2"/><rect x="74" y="40" width="10" height="10" rx="2"/><rect x="44" y="55" width="10" height="10" rx="2"/><rect x="59" y="55" width="10" height="10" rx="2"/><rect x="44" y="70" width="25" height="10" rx="2"/><rect x="74" y="55" width="10" height="25" rx="2" fill="#f4b746"/></g>',
  wave:'<path d="M15 50h98M28 14v72" opacity=".55"/><path d="M15 50C27 50 30 20 44 20S61 80 75 80 92 20 106 20" fill="none" stroke="#008d88" stroke-width="4"/>',
  scope:'<rect x="15" y="18" width="98" height="64" rx="7" fill="#173c50"/><rect x="23" y="27" width="64" height="46" rx="3" fill="#e3f2ef"/><path d="M24 50h62M45 28v44M66 28v44" opacity=".25"/><path d="M25 51h9l8-14 12 27 10-19 8 7h14" fill="none" stroke="#008d88" stroke-width="3"/><circle cx="100" cy="38" r="5" fill="#f4b746"/><circle cx="100" cy="59" r="5" fill="#a5e5dd"/>',
  resistor:'<path d="M10 50h26m56 0h26" fill="none"/><rect x="36" y="37" width="56" height="26" rx="10" fill="#f0d7a4"/><path d="M47 39v22m10-22v22m12-22v22m13-22v22" stroke-width="5" stroke="#168f8a"/>',
  capacitor:'<path d="M13 50h43m16 0h43M56 25v50m16-50v50" fill="none" stroke-width="5"/><path d="M40 22h48" stroke="#008d88" stroke-width="2"/><path d="m44 18-4 4 4 4m40-8 4 4-4 4" fill="none" stroke="#008d88"/>',
  coil:'<path d="M12 57h22q-9-33 10-33t10 33q-9-33 10-33t10 33q-9-33 10-33t10 33h22" fill="none" stroke="#008d88" stroke-width="4"/><path d="M31 70h66m-66 8h66" stroke="#173c50"/>',
  diode:'<path d="M14 50h27m43 0h30M84 28v44" fill="none" stroke-width="4"/><path d="M41 29 82 50 41 71z" fill="#a5e1d9"/>',
  transistor:'<circle cx="64" cy="50" r="31" fill="#dfefee"/><path d="M15 50h34m0-18v36m0-13 31 22m-31-32 31-22m0 0v-9m0 63v9m-8-20 8 11-13-3" fill="none" stroke-width="3"/>',
  pwm:'<path d="M14 76h100M18 17v59" opacity=".5"/><path d="M18 66h12V28h19v38h13V28h25v38h12V28h13" fill="none" stroke="#008d88" stroke-width="4"/>',
  transformer:'<path d="M12 25h23m-23 50h23m58-50h23m-23 50h23M35 25q-23 8 0 16q-23 9 0 17q-23 8 0 17M93 25q23 8 0 16q23 9 0 17q23 8 0 17" fill="none" stroke-width="3"/><path d="M58 18v64m12-64v64" stroke="#008d88" stroke-width="4"/>',
  power:'<path d="M20 78h87V24z" fill="#f6d590"/><path d="M20 78 107 24M35 78a15 15 0 0 0-5-10" fill="none" stroke="#008d88" stroke-width="3"/><g fill="#173c50" stroke="none" font-family="system-ui" font-size="13"><text x="57" y="92">P</text><text x="114" y="55">Q</text><text x="50" y="42">S</text></g>',
  pid:'<path d="M18 17v65h96M18 37h96" fill="none" opacity=".5" stroke-dasharray="4 3"/><path d="M18 79C42 79 32 19 59 29S76 43 90 37 104 37 114 37" fill="none" stroke="#008d88" stroke-width="4"/>',
  valve:'<rect x="24" y="28" width="80" height="44" fill="#e8f4f2"/><path d="M64 28v44M34 61l20-22m-8 0h8v8M74 39l20 22m-8 0h8v-8M44 28V14m40 14V14M44 72v14m40-14v14" fill="none"/><path d="M14 50h10m80 0h10" stroke="#f4b746" stroke-width="4"/>',
  pump:'<circle cx="64" cy="50" r="29" fill="#c1e7e5"/><path d="M64 79v10m0-68V11M36 50h-16m72 0h16" fill="none"/><path d="m64 27 13 22H51z" fill="#008d88"/><circle cx="64" cy="64" r="4" fill="#f4b746"/>',
  contactor:'<rect x="29" y="15" width="70" height="72" rx="5" fill="#e5f1f0"/><rect x="39" y="35" width="50" height="30" rx="4" fill="#174052"/><path d="M43 21v10m21-10v10m21-10v10M43 70v11m21-11v11m21-11v11"/><rect x="48" y="42" width="32" height="15" rx="3" fill="#70d7cc"/>',
  conveyor:'<path d="M20 62h88v14H20zM29 76v12m69-12v12" fill="#b9d7d9"/><circle cx="28" cy="69" r="4" fill="#173c50"/><circle cx="100" cy="69" r="4" fill="#173c50"/><rect x="32" y="37" width="23" height="25" rx="2" fill="#f4c76d"/><rect x="70" y="37" width="23" height="25" rx="2" fill="#93d8cf"/><path d="M28 26h70m-8-7 8 7-8 7" fill="none" stroke="#008d88"/>',
  ruler:'<path d="m22 72 69-51 15 19-69 51z" fill="#f5d18c"/><path d="m33 64 6 8m5-16 5 7m5-15 6 8m4-16 5 7m6-15 6 8m4-15 6 7" fill="none"/>',
  book:'<path d="M64 28Q43 17 19 22v53q25-4 45 8 20-12 45-8V22Q85 17 64 28z" fill="#f7fcfc"/><path d="M64 28v55M29 36h24m-24 10h24m-24 10h18m28-20h24m-24 10h24m-24 10h18" stroke="#008d88"/>',
  checklist:'<rect x="36" y="17" width="56" height="70" rx="5" fill="#f6fcfb"/><rect x="52" y="11" width="24" height="13" rx="3" fill="#f5ca74"/><path d="m45 38 4 4 8-9m-12 24 4 4 8-9m-12 24 4 4 8-9" fill="none" stroke="#008d88"/><path d="M64 38h18M64 57h18M64 76h18"/>'
});
const iconGroups = {
 logic:'logica combinacion boole demorgan puertas',karnaugh:'karnaugh',bits:'numeracion signo bcd gray ascii registro desplazamiento bits',mux:'mux demux codificador decodificador',display:'display',memory:'memoria biestables fc-fb ciclo',timer:'temporizadores flancos',counter:'contadores',kop:'kop kop-avanzado',fbd:'fbd',grafcet:'grafcet grafcet-avanzado gemma',network:'modbus io',calculator:'sumadores comparadores comparacion matematicas escalado adc-dac complejos',wave:'trifasica armonicos',scope:'osciloscopio',resistor:'ohm circuitos caida caida-tension',capacitor:'transitorios compensacion filtros rectificador-filtro',coil:'resonancia',diode:'diodos rectificador',transistor:'mosfet-igbt puente-h buck boost buck-boost',pwm:'pwm spwm',transformer:'transformador',motor:'motor motores estrella-triangulo variador campo-giratorio curvas-motor',power:'potencias triangulo',pid:'pid',valve:'valvulas',pump:'hidraulica',contactor:'autorretencion inversion',conveyor:'cinta',ruler:'escalas tolerancias',book:'formulario simbolos',checklist:'ejercicios materiales proyectos'
};
const resourceIconKeys = Object.freeze(Object.fromEntries(Object.entries(iconGroups).flatMap(([k,ids])=>ids.split(' ').map(id=>[id,k]))));
function editorialIcon(body, color='#e5f2f1', square=true){
 return '<svg class="technical-icon editorial-icon" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect x="3" y="3" width="122" height="122" rx="25" fill="'+color+'"/><g transform="translate(0 14)" stroke="#163b4e" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">'+body+'</g></svg>';
}
const subjectColors={ssp:'#e1f3ef',potencia:'#fcf1da',senh:'#e5effa',documentacion:'#eee7f6'};
function editorialSubject(id){
 const files={ssp:'asignatura-ssp.webp',potencia:'asignatura-potencia.webp',senh:'asignatura-senh.webp',documentacion:'asignatura-documentacion.webp'};
 return files[id]?'<div class="subject-picture subject-picture-'+id+'" aria-hidden="true"><img src="'+files[id]+'" alt="" width="2048" height="2048" decoding="async"></div>':editorialIcon(subjectArtwork[id],subjectColors[id]||'#e5f2f1');
}
function resourceIllustration(t,s){
 const key=resourceIconKeys[t.id.split('/').pop()];
 if(t.id.endsWith('/cilindro'))return editorialSubject('senh');
 return key?editorialIcon(iconShapes[key],subjectColors[s.id]):editorialSubject(s.id);
}
function editorialHero(){
 // Reutiliza la geometría industrial, sin paneles flotantes ni texto incrustado.
 let svg=industrialHero();
 const start=svg.indexOf('<!-- Tarjeta PLC -->');
 if(start<0)return svg;
 svg=svg.slice(0,start)+'</svg>';
 svg=svg.replace(/<rect x="8" y="7" width="544" height="328"[^>]*\/>/,'<ellipse cx="283" cy="181" rx="263" ry="149" fill="#d8eeea"/>')
 .replace(/<ellipse cx="288" cy="174"[^>]*\/>/,'<ellipse cx="288" cy="174" rx="248" ry="155" fill="#b5e0d9" opacity=".33"/>')
 .replace(/<g fill="none" stroke="#65c8c0"[\s\S]*?<\/g>/,'')
 .replace(/<g fill="#79e3d3">[\s\S]*?<\/g>/,'')
 .replace('viewBox="0 0 560 342"','viewBox="42 35 480 306"')
 .replace('#416778','#a8c9cd').replace('#214554','#6d979f')
 .replace('fill="#0d2735" opacity=".55"','fill="#173c50" opacity=".12"')
 .replace('fill="#183848"','fill="#6a929c"').replace('fill="#102e3e"','fill="#416a78"');
 svg=svg.replace('</svg>','<g stroke="#163b4e" stroke-width="2.2" stroke-linejoin="round"><path d="m76 202 31-13 39 16-31 13z" fill="#284c59" opacity=".22" transform="translate(0 11)"/><path d="m78 140 30-12 36 15-30 12z" fill="#e1f1ef"/><path d="m78 140 36 15v66l-36-15z" fill="#abcbd0"/><path d="m114 155 30-12v66l-30 12z" fill="#537d88"/><path d="m84 150 24 10v55l-24-10z" fill="#e6f4f3"/><path d="m89 158 15 6v16l-15-6z" fill="#163b4e"/><path d="m92 162 9 4v5l-9-4z" fill="#70d7cc" stroke="none"/><circle cx="92" cy="187" r="2.5" fill="#008c87"/><circle cx="101" cy="191" r="2.5" fill="#f3bd56"/><path d="m121 169 16-6m-16 12 16-6m-16 12 16-6" fill="none" stroke="#284c59"/></g></svg>');
 return svg;
}
