const G='https://github.com/abdulrazakbilal/';
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Projects and credentials */
const P=[
['s6 blue','Voice Khata','Nov 2026','A voice-first point of sale and ledger for small shops. Shopkeepers speak sales, udhaar, stock and expenses; it records them and answers aloud in 11 Indian languages.',[['GitHub',G+'voice-khata']]],
['s6 lime','WorldSim 2026','Jun 2026','Live World Cup simulator using Elo ratings, Poisson goal models and 10,000 Monte Carlo runs per update, shown in a 9-page dashboard.',[['GitHub',G+'worldsim-2026'],['Live demo','https://worldsim-2026.streamlit.app/']]],
['s4','Guardian Twin','2026','Privacy-preserving digital twin for home patient monitoring with wearables. Detects falls and anomalies and alerts caregivers in under 10 seconds. Built during my UNT research internship.',[]],
['s4','Bayyinah Dream Big','May 2026','Free Duolingo-style app for Quranic Arabic with 400+ exercises, streaks, badges, Arabic speech and a global leaderboard.',[['Live demo','https://bayyinah-dream-big.lovable.app']]],
['s4','Multi-Agent Patent Strategy','Feb 2026','Five cooperating agents for patent retrieval, analysis and strategy on IBM watsonx Orchestrate, with human approval checkpoints.',[]],
['s3','WASP','Nov 2025','IPL win probability from 130k+ ball-by-ball records, with momentum flips on a live curve.',[['GitHub',G+'wasp-win-probability-project']]],
['s3','MedIQ','Feb 2026','Quality control for chest X-rays using computer vision, linked to patient metadata.',[['GitHub',G+'MedIQ-Health-Informatics']]],
['s3','Play11 Prism','May 2025','T20 playing XI optimizer, taken from a notebook to a live web app.',[['GitHub',G+'Optimized-T20-Play-11'],['Live demo','https://play11prism.lovable.app/']]],
['s3','that32bloke','Nov 2025','Cricket analytics blog with accounts, a CMS and a newsletter.',[['Live demo','https://that32bloke.lovable.app/']]],
['s4','Ryze Pocket Cashier','Jan 2026','Multi-shop point of sale with inventory and billing, built in one day.',[['Live demo','https://ryze-pocket-cashier.lovable.app/']]],
['s4','MetroBot','Jan 2026','Metro passenger chatbot using the Gemini API and retrieval-augmented generation.',[]],
['s4','Applied Data Science Lab','2025 to 2026','Eight WorldQuant University projects: forecasting, classification, clustering and A/B testing.',[['Credential','https://www.credly.com/badges/484dee99-c198-4cdf-843d-a62279ea110e/linked_in_profile']]]];
const C=[
['SAP Generative AI Developer','SAP, Dec 2026','https://www.credly.com/badges/4ff45df0-23e8-45bf-a4e3-dbc5e4a44e18'],
['Machine Learning Foundation','Infosys Springboard, Jan 2026','https://abdulrazakbilal.github.io/certificates/infosys-ml-foundation/'],
['Applied Data Science Lab','WorldQuant University, Jan 2026','https://www.credly.com/badges/484dee99-c198-4cdf-843d-a62279ea110e/linked_in_profile'],
['Data Analyst Professional Certificate','Meta on Coursera, Feb 2025','https://www.coursera.org/account/accomplishments/specialization/AOLPO1DIDA57'],
['Google AI Essentials','Google on Coursera, Aug 2024','https://www.credly.com/badges/2e962897-131e-46c9-8b34-6714f3de8844/linked_in_profile'],
['Python Programming','HCL GUVI, Aug 2023','https://www.guvi.in/certificate?id=jYJ342Dr1649k1211B']];
document.getElementById('projects').innerHTML=P.map(p=>`<article class="t ${p[0]} proj"><h3>${p[1]}</h3><span class="yr">${p[2]}</span><p>${p[3]}</p>${p[4].length?`<div class="links">${p[4].map(l=>`<a class="pill" href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('')}</div>`:''}</article>`).join('');
document.getElementById('certs').innerHTML=C.map(c=>`<li><a href="${c[2]}" target="_blank" rel="noopener"><b>${c[0]}</b><span>${c[1]}</span></a></li>`).join('');

/* Tile spotlight follows the cursor */
document.addEventListener('pointermove',e=>{const t=e.target.closest&&e.target.closest('.t');if(!t)return;const b=t.getBoundingClientRect();t.style.setProperty('--mx',e.clientX-b.left+'px');t.style.setProperty('--my',e.clientY-b.top+'px')});

/* Kinetic name: letters swell and widen near the cursor, and ripple on their own when it is idle */
const nm=document.getElementById('name'),words=['Abdul Razak','Bilal'];
nm.innerHTML=words.map(w=>`<span class="w" aria-hidden="true">${[...w].map(c=>c===' '?' ':`<span class="c">${c}</span>`).join('')}</span>`).join('');
const L=[...nm.querySelectorAll('.c')];let px=null,py=null,last=0;
nm.addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;last=performance.now()});
nm.addEventListener('pointerleave',()=>{px=null});
function kin(now){const t=now/1000;
L.forEach((el,i)=>{let k;
if(px!==null){const b=el.getBoundingClientRect(),d=Math.hypot(px-(b.left+b.width/2),py-(b.top+b.height/2));k=Math.max(0,1-d/190)}
else k=.5+.5*Math.sin(t*1.6-i*.55);
el.style.fontVariationSettings=`"wght" ${Math.round(200+700*k)},"wdth" ${Math.round(75+60*k)}`});
requestAnimationFrame(kin)}
if(RM)L.forEach(el=>el.style.fontVariationSettings='"wght" 600,"wdth" 100');else requestAnimationFrame(kin);

/* Signal: one line that morphs between the shapes of my projects */
const S=[
['Win probability, from WASP',(x,t)=>.5+.3*Math.sin(5.2*x+.8+t*.25)*(.35+x)+.08*Math.sin(17*x-t*.4)],
['Monte Carlo fan, from WorldSim',(x,t,i)=>.5+(i-3)*.058*Math.pow(x,1.15)+.035*x*Math.sin(9*x+i*1.7+t*.3)],
['Heartbeat, from Guardian Twin',(x,t)=>{const p=((x*3-t*.12)%1+1)%1,g=(c,w,h)=>h*Math.exp(-Math.pow((p-c)/w,2));return .55+g(.18,.03,.05)-g(.36,.008,.09)+g(.4,.01,.38)-g(.44,.012,.2)+g(.68,.05,.08)}],
['Voice, from Voice Khata',(x,t)=>.5+.3*Math.pow(Math.sin(Math.PI*x),2)*(.45+.55*Math.sin(6*x+t*.4))*Math.sin(70*x-t*3)]];
const cv=document.getElementById('sig'),cx=cv.getContext('2d'),pick=document.getElementById('pick');
let cur=0,prev=0,mix=1,mx=-1,T=0,auto;
S.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s[0];b.onclick=()=>go(i,true);pick.appendChild(b)});
function go(i,user){if(i===cur)return;prev=cur;cur=i;mix=0;mark();if(user){clearInterval(auto);auto=setInterval(()=>go((cur+1)%S.length),6000)}}
function mark(){[...pick.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===cur))}
function fit(){const r=devicePixelRatio||1,b=cv.getBoundingClientRect();cv.width=b.width*r;cv.height=b.height*r;cx.setTransform(r,0,0,r,0,0)}
function draw(){const w=cv.clientWidth,h=cv.clientHeight;cx.clearRect(0,0,w,h);
const fan=cur===1||(prev===1&&mix<1),n=fan?7:1,e=mix*mix*(3-2*mix);
cx.lineJoin='round';cx.lineCap='round';cx.lineWidth=3;cx.strokeStyle='#2D3BFF';
for(let i=0;i<n;i++){cx.beginPath();cx.globalAlpha=n>1?(i===3?1:.3):1;
for(let q=0;q<=w;q+=2){const x=q/w,j=fan?i:0,v=S[cur][1](x,T,j),u=S[prev][1](x,T,j),f=u+(v-u)*e,d=mx<0?0:.05*Math.exp(-Math.pow((x-mx)/.07,2)),yy=h-Math.min(.95,Math.max(.05,f+d))*h;q?cx.lineTo(q,yy):cx.moveTo(q,yy)}
cx.stroke()}cx.globalAlpha=1}
function loop(){T+=.016;if(mix<1)mix=Math.min(1,mix+.025);draw();if(!RM)requestAnimationFrame(loop)}
cv.addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();mx=(e.clientX-b.left)/b.width});
cv.addEventListener('pointerleave',()=>mx=-1);
addEventListener('resize',()=>{fit();draw()});
fit();mark();loop();if(!RM)auto=setInterval(()=>go((cur+1)%S.length),6000);
