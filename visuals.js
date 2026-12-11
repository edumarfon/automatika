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
