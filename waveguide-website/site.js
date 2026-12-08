
{
  const box=document.getElementById('passes');
  if(box){
  const passes=[
    {k:'FESTIVAL',d:'Open Air',t:'Festivals und Open Airs',c:'#4da3ff',r:'-2deg',p:'Mehrtägige Produktionen mit wechselnden Acts.',l:['Hauptbühne und Nebenbühnen','Rider-Abgleich und Changeover','Stromversorgung im Freien','Wetter- und Windkonzept']},
    {k:'INDUSTRIE',d:'Corporate',t:'Industrie und Unternehmen',c:'#ffd84d',r:'1.5deg',p:'Präsentationen, Hausmessen und Mitarbeiterevents.',l:['Klare Sprachübertragung','LED-Wand und Zuspielung','Licht im Corporate Design','Sicherheitskonzept']},
    {k:'TOURING',d:'On the road',t:'Touring mit Künstlern',c:'#f4f6fa',r:'-1deg',p:'Wir sind viel unterwegs, mit verschiedensten Künstlern und Produktionen.',l:['Tourtaugliches Material in Cases','Feste Crew über die ganze Tour','Anpassung an jede Venue','Rider- und Logistikplanung']},
    {k:'GALA',d:'Show',t:'Galas und Shows',c:'#ffd84d',r:'1.5deg',p:'Abendprogramm mit Reden, Band und Showacts.',l:['Showlicht und Stimmungen','Funkmikrofone und Monitoring','Show-Control nach Ablauf','Dezenter Aufbau im Saal']},
    {k:'KONZERT',d:'Live',t:'Konzerte',c:'#4da3ff',r:'2deg',p:'Hallen- und Open-Air-Konzerte nach Rider.',l:['Line-Array, geflogen','FOH und Monitorplatz','Moving Heads und Effektlicht','Rigging und Kettenzüge']}
  ];
  const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const mark='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="#1f6fd6" stroke-width="3"/><path d="M5 23c6-1 9-9 15-10s9 5 15 3" fill="none" stroke="#1f6fd6" stroke-width="3" stroke-linecap="round"/></svg>';
  box.innerHTML=passes.map(p=>`<article class="pass" style="--c:${p.c};--r:${p.r}"><div class="hole"></div><div class="head"><b>${esc(p.k)}</b><span>${esc(p.d)}</span></div><div class="body"><h3>${esc(p.t)}</h3><p>${esc(p.p)}</p><ul>${p.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="aaa"><span>ACCESS ALL AREAS<br>WAVEGUIDE CREW</span>${mark}</div></article>`).join('');
  const step=d=>{const w=box.querySelector('.pass').offsetWidth+22;box.scrollBy({left:d*w,behavior:'smooth'})};
  document.getElementById('prev').onclick=()=>step(-1);
  document.getElementById('next').onclick=()=>step(1);
  box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
  }
  const rig=document.getElementById('beams');
  if(rig){
  const fills=['bw','bb','by','bb','bw','by','bb','bw'];
  const n=8,beams=[],heads=[];
  for(let i=0;i<n;i++){
    const x=110+i*(1220/(n-1)),a=-18+((i*37)%30),b=a+(i%2?-24:24);
    beams.push(`<polygon class="beam" style="--a:${a}deg;--b:${b}deg;transform-origin:${x}px 108px" points="${x-7},108 ${x+7},108 ${x+120},900 ${x-120},900" fill="url(#${fills[i]})"/>`);
    heads.push(`<rect x="${x-14}" y="96" width="28" height="12" rx="3" fill="#1b2336"/><circle cx="${x}" cy="114" r="9" fill="#0d1220" stroke="#3a4766" stroke-width="2"/><circle cx="${x}" cy="114" r="4" fill="#fff" opacity=".9"/>`);
  }
  rig.innerHTML=beams.join('');
  document.getElementById('heads').innerHTML=heads.join('');
  let lace='';for(let x=0;x<1440;x+=40)lace+=`M${x} 70L${x+20} 96L${x+40} 70`;
  document.getElementById('lace').setAttribute('d',lace);
  const stage=document.querySelector('.stage'),spot=document.getElementById('spot');
  stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();spot.style.setProperty('--x',(e.clientX-r.left)+'px');spot.style.setProperty('--y',(e.clientY-r.top)+'px')});
  }
  const form=document.getElementById('form');
  if(form)form.addEventListener('submit',e=>{e.preventDefault();document.getElementById('ok').hidden=false});
}
