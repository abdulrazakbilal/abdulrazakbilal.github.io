/* PORTFOLIO SCRIPT v3 | Abdul Razak Bilal
   Data render, particle canvas, typewriter, counters, drag carousel, reveals, cursor, active nav */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,G='https://github.com/abdulrazakbilal/';
const ARROW=' \u2192';

/* ---------- DATA ---------- */
const SKILLS=[
['Programming',['Python','Java (Basics)','MySQL','SQLite']],
['ML and data',['Pandas','NumPy','Scikit-learn','XGBoost','OpenCV','Computer Vision','GARCH']],
['Generative AI',['SAP Generative AI Hub','SAP AI Launchpad','IBM watsonx','Gemini API','Groq API','RAG','Prompt Engineering','Multi-Agent Systems','Foundation Models']],
['Tools',['Streamlit','Supabase','Power BI','Jupyter','GitHub','Lovable']]];

const PROJ=[
{hot:1,badge:'Nov 2026',t:'Voice Khata',p:'Voice-first point of sale and ledger for small shops. Shopkeepers speak sales, udhaar (credit), stock, purchases and expenses; it records them and answers aloud in 11 Indian languages. A deterministic rule-based parser with undo/redo and an SQLite audit trail runs offline, with no paid APIs.',s:['Python','SQLite','Voice','11 languages','Rule-based NLP'],l:[['GitHub',G+'voice-khata']]},
{hot:1,badge:'Jun 2026',t:'WorldSim 2026: FIFA World Cup Prediction Engine',p:'Live Bayesian World Cup simulation. Custom Elo ratings with Poisson goal modeling, calibrated against live results, 10,000 Monte Carlo runs per update across all 32 teams, and a 9-page Streamlit dashboard.',s:['Python','Elo Engine','Monte Carlo','Streamlit','Bayesian'],l:[['GitHub',G+'worldsim-2026'],['Live','https://worldsim-2026.streamlit.app/']]},
{hot:1,badge:'May 2026',t:'Bayyinah Dream Big: Quranic Arabic PWA',p:'Free Duolingo-style Progressive Web App for Quranic Arabic. 400+ exercises, XP, streaks, hearts and 45 badges, Arabic TTS, certificates and a global leaderboard, with Google OAuth, Magic Link auth, offline support and an admin dashboard.',s:['React','TypeScript','Supabase','PWA','Tailwind'],l:[['Live','https://bayyinah-dream-big.lovable.app']]},
{badge:'UNT Research Internship, 2026',t:'Guardian Twin',p:'Privacy-preserving AI digital twin for home patient monitoring. Streams data from Samsung Galaxy Watch and iHealth FLOW AM6, detects falls and cardiac anomalies, and guides caregivers in plain language, all under 10 seconds end to end.',s:['Digital Twin','Wearables','Anomaly Detection','ML','Python'],f:'Completed under Dr. Pretom Roy Ovi, UNT'},
{badge:'IBM Dev Day Hackathon 2026',t:'Multi-Agent Patent System',p:'Five-agent patent strategy system built as Team Lead and AI Architect. Designed reasoning flows, agent personas, TRIZ-based workarounds and human-in-the-loop approval checkpoints on IBM watsonx Orchestrate.',s:['IBM watsonx','Agentic AI','Orchestrate'],f:'Team Lead and AI Architect'},
{t:'WASP: IPL Win Probability',p:'Win probability model trained on 130k+ IPL ball-by-ball records. Engineered match-context features, trained Logistic Regression and XGBoost, and visualized live probability curves with momentum flip detection.',s:['Python','XGBoost','Streamlit','Pandas'],l:[['GitHub',G+'wasp-win-probability-project']]},
{t:'MedIQ: Medical Image QC',p:'Automated quality control for medical imaging using computer vision (Laplacian Variance, SNR). Correlates NIH Chest X-ray artifacts with patient metadata, with a real-time Accept/Reject dashboard.',s:['OpenCV','Python','Streamlit','NIH Data'],l:[['GitHub',G+'MedIQ-Health-Informatics']]},
{t:'Play11 Prism',p:'AI-powered T20 XI optimizer that turns player performance data into lineup recommendations. Shipped from a Jupyter prototype to a live web app.',s:['Python','Lovable','Supabase'],l:[['GitHub',G+'Optimized-T20-Play-11'],['Live','https://play11prism.lovable.app/']]},
{t:'that32bloke',p:'Sports storytelling and analytics platform with secure auth, rich-text CMS, image uploads and newsletter automation. Home of “The Gambhir Experiment” analysis.',s:['Lovable','Supabase','CMS'],l:[['Live','https://that32bloke.lovable.app/']]},
{t:'Ryze Pocket Cashier',p:'Full POS system for small businesses, vibe-coded in a single day. Real-time database, multi-shop support, billing, inventory and daily sales history.',s:['Lovable','Supabase','React'],f:'Built in 1 day',l:[['Live','https://ryze-pocket-cashier.lovable.app/']]},
{t:'WorldQuant DS Lab: 8 Projects',p:'Eight end-to-end projects: housing regression, air quality forecasting (Nairobi), earthquake damage classification (Nepal), bankruptcy prediction, customer segmentation, A/B testing and GARCH volatility modeling.',s:['Python','Scikit-learn','MongoDB'],f:'WorldQuant University, 2025 to 2026'},
{badge:'AIIgnite 2.0, Jan 2026',t:'MetroBot: AI Metro Query Chatbot',p:'Metro passenger chatbot built with the Gemini API and retrieval-augmented generation. Document retrieval pipelines grounded on metro data give accurate, context-aware answers in real time.',s:['Gemini API','RAG','Python','LangChain']}];

const EXP=[
{b:'UNT',g:'https://upload.wikimedia.org/wikipedia/en/thumb/e/ef/University_of_North_Texas_seal.svg/200px-University_of_North_Texas_seal.svg.png',bg:'#1a3a5c',r:'Research Intern, Data Science and Health Informatics',c:'University of North Texas, USA. GPREC–UNT MoU Program',d:'May 2026 to Jun 2026, remote',u:['Conducted research under <b>Dr. Pretom Roy Ovi</b>, Assistant Professor of Data Science at UNT, through a competitive remote internship.','Contributed to <b>Guardian Twin</b>, a privacy-preserving digital twin for home patient monitoring using consumer wearables.','Covered wearable data pipelines, real-time anomaly detection, fall detection (accelerometer + ML), 5-level event classification and caregiver alerts under 10 seconds.'],t:['Digital Twin','Wearables','Anomaly Detection','Health Informatics','Python','ML']},
{b:'IBM',g:'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',bg:'#060606',x:'filter:invert(1);',r:'AI Agent Architect and Team Lead',c:'IBM Dev Day AI Demystified Hackathon',d:'2026, hackathon',u:['Led <b>The DataMind Squad</b> (5 members) as Team Lead and AI Architect.','Designed reasoning logic, agent personas and delegation flows for a 5-agent patent strategy system on IBM watsonx Orchestrate.','Implemented TRIZ-based workarounds, safety guardrails and human-in-the-loop approval checkpoints.'],t:['IBM watsonx','Agentic AI','Team Leadership','AI Architecture']},
{b:'iTUX',g:'https://media.licdn.com/dms/image/v2/D4D0BAQEXh1YTYP2VKQ/company-logo_200_200/0/1719590847427',bg:'#fff',r:'Data Analytics Intern',c:'iTUX Solutions',d:'Dec 2023 to May 2024, remote',u:['Built interactive Power BI dashboards that turned raw business data into decision-ready insights.','Created training documentation and presentations for non-technical team members.','Collaborated cross-functionally on analytics workflows and website content structuring.'],t:['Power BI','Data Analysis','Documentation','Business Intelligence']}];

const CERT=[
['SAP','SAP Certified: SAP Generative AI Developer','SAP','Dec 2026','https://www.credly.com/badges/4ff45df0-23e8-45bf-a4e3-dbc5e4a44e18','assets/img/sap-generative-ai-developer-badge.png'],
['INF','Machine Learning Foundation','Infosys Springboard','Jan 2026','https://abdulrazakbilal.github.io/certificates/infosys-ml-foundation/','https://upload.wikimedia.org/wikipedia/commons/2/2f/Infosys_BPM_logo.svg'],
['WQU','Applied Data Science Lab','WorldQuant University','Jan 2026','https://www.credly.com/badges/484dee99-c198-4cdf-843d-a62279ea110e/linked_in_profile','https://upload.wikimedia.org/wikipedia/commons/e/e4/WorldQuant_University_logo.png'],
['Meta','Data Analyst Professional Certificate','Meta / Coursera','Feb 2025','https://www.coursera.org/account/accomplishments/specialization/AOLPO1DIDA57','https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg'],
['G','Google AI Essentials','Google / Coursera','Aug 2024','https://www.credly.com/badges/2e962897-131e-46c9-8b34-6714f3de8844/linked_in_profile','https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg'],
['GUVI','Python Programming','HCL GUVI','Aug 2023','https://www.guvi.in/certificate?id=jYJ342Dr1649k1211B','https://upload.wikimedia.org/wikipedia/commons/3/3e/HCL_Technologies_old_logo.svg']];

/* ---------- RENDER ---------- */
const pad=n=>String(n).padStart(2,'0');
$('#skillGrid').innerHTML=SKILLS.map((g,i)=>`<div class="card rv" style="--i:${i}"><h3>${g[0]}</h3><div class="pills">${g[1].map(s=>`<span>${s}</span>`).join('')}</div></div>`).join('');
$('#track').innerHTML=PROJ.map((p,i)=>`<article class="pc${p.hot?' hot':''}"><span class="no">${pad(i+1)}</span>${p.badge?`<span class="badge">${p.badge}</span>`:''}<h3>${p.t}</h3><p>${p.p}</p><div class="stack">${p.s.map(s=>`<span>${s}</span>`).join('')}</div>${p.l||p.f?`<div class="foot">${(p.l||[]).map(l=>`<a href="${l[1]}" target="_blank" rel="noopener" draggable="false">${l[0]}${ARROW}</a>`).join('')}${p.f?`<em>${p.f}</em>`:''}</div>`:''}</article>`).join('');
$('#exp').innerHTML=EXP.map((e,i)=>`<article class="exp rv" style="--i:${i}"><div class="logo-b" style="background:${e.bg}"><img src="${e.g}" alt="${e.c} logo" style="${e.x||''}" onerror="this.onerror=null;this.replaceWith(document.createTextNode('${e.b}'))"></div><div><h3>${e.r}</h3><div class="co">${e.c}</div><div class="dt">${e.d}</div><ul>${e.u.map(x=>`<li>${x}</li>`).join('')}</ul><div class="pills">${e.t.map(x=>`<span>${x}</span>`).join('')}</div></div></article>`).join('');
$('#certs').innerHTML=CERT.map((c,i)=>`<a class="cc rv${i?'':' first'}" style="--i:${i%3}" href="${c[4]}" target="_blank" rel="noopener"><div class="lg"><img src="${c[5]}" alt="${c[2]} logo" loading="lazy" onerror="this.onerror=null;this.replaceWith(document.createTextNode('${c[0]}'))"></div><div><h4>${c[1]}</h4><div class="is">${c[2]}</div><div class="dd">${c[3]}</div><span class="go">View credential${ARROW}</span></div></a>`).join('');
const M=['Data Science','Machine Learning','Generative AI','Multi-Agent Systems','Sports Analytics','Computer Vision','Hackathon Builder'];
$('#marq').innerHTML=[...M,...M,...M,...M].map(m=>`<span>${m} &#9670;</span>`).join('');

/* ---------- CURSOR ---------- */
if(matchMedia('(pointer:fine)').matches){
 const c=$('#cur'),r=$('#ring');let mx=0,my=0,rx=0,ry=0;
 addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;c.style.left=mx+'px';c.style.top=my+'px'});
 (function f(){rx+=(mx-rx)*.14;ry+=(my-ry)*.14;r.style.left=rx+'px';r.style.top=ry+'px';requestAnimationFrame(f)})();
 document.addEventListener('mouseover',e=>r.classList.toggle('big',!!e.target.closest('a,button,.pc,.cc')));
}

/* ---------- SCROLL PROGRESS + MOBILE MENU ---------- */
addEventListener('scroll',()=>{$('#prog').style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
const burger=$('#burger'),nav=$('#nav');
burger.onclick=()=>{const o=nav.classList.toggle('open');burger.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.classList.remove('open')}));

/* ---------- PARTICLE CANVAS ---------- */
(function(){
 const cv=$('#cv'),x=cv.getContext('2d');let W,H,D=[],mx=-9999,my=-9999;
 function build(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;D=[];const c=Math.ceil(W/64),r=Math.ceil(H/64);
  for(let i=0;i<r;i++)for(let j=0;j<c;j++)D.push({x:(j+.5)*W/c,y:(i+.5)*H/r,ox:(j+.5)*W/c,oy:(i+.5)*H/r,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:Math.random()<.15?2:1.2,a:Math.random()*.4+.2})}
 addEventListener('mousemove',e=>{const b=cv.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top});
 function draw(){x.clearRect(0,0,W,H);
  D.forEach(d=>{const dx=mx-d.x,dy=my-d.y;if(Math.hypot(dx,dy)<130){d.x-=dx*.025;d.y-=dy*.025}else{d.x+=(d.ox-d.x)*.04+d.vx;d.y+=(d.oy-d.y)*.04+d.vy}
   x.beginPath();x.arc(d.x,d.y,d.r,0,6.283);x.fillStyle=`rgba(59,75,255,${d.a})`;x.fill()});
  for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){const d=Math.hypot(D[i].x-D[j].x,D[i].y-D[j].y);
   if(d<86){x.beginPath();x.moveTo(D[i].x,D[i].y);x.lineTo(D[j].x,D[j].y);x.strokeStyle=`rgba(59,75,255,${.16*(1-d/86)})`;x.lineWidth=.7;x.stroke()}}
  if(!RM)requestAnimationFrame(draw)}
 build();draw();addEventListener('resize',()=>{build();draw()});
})();

/* ---------- TYPEWRITER ---------- */
(function(){
 const R=['Aspiring Data Scientist','Machine Learning Engineer','Generative AI Developer','Cricket Analytics Enthusiast','Hackathon Builder'],el=$('#typed');
 if(RM){el.textContent=R[0];return}
 let i=0,c=0,del=false;(function t(){const w=R[i];el.textContent=w.slice(0,del?--c:++c);
  if(!del&&c===w.length){del=true;return setTimeout(t,2000)}if(del&&c===0){del=false;i=(i+1)%R.length}setTimeout(t,del?38:70)})();
})();

/* ---------- REVEALS + COUNTERS + ACTIVE NAV ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
$$('.rv').forEach(el=>io.observe(el));
function count(el){const T=+el.dataset.t,D=+(el.dataset.d||0),S=el.dataset.s||'',t0=performance.now();
 (function s(n){const p=Math.min((n-t0)/1600,1),v=T*(1-Math.pow(1-p,3));el.textContent=(D?v.toFixed(D):Math.floor(v))+S;if(p<1)requestAnimationFrame(s);else el.textContent=(D?T.toFixed(D):T)+S})(t0)}
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){$$('.n',e.target).forEach(count);o.unobserve(e.target)}}),{threshold:.5}).observe($('#stats'));
const links=$$('#nav a'),so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{threshold:.4});
$$('main section[id]').forEach(s=>so.observe(s));
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(t&&a.getAttribute('href')!=='#'){e.preventDefault();scrollTo({top:t.getBoundingClientRect().top+scrollY-(innerWidth<=1000?66:0),behavior:RM?'auto':'smooth'})}}));

/* ---------- PROJECT CAROUSEL: drag, arrows, keys, progress ---------- */
(function(){
 const t=$('#track'),f=$('#pfill');let down=false,sx=0,sl=0,moved=0;
 const step=()=>$('.pc',t).offsetWidth+18,prog=()=>{const m=t.scrollWidth-t.clientWidth;f.style.width=Math.max(10,m?t.scrollLeft/m*100:100)+'%'};
 $('#pl').onclick=()=>t.scrollBy({left:-step(),behavior:'smooth'});$('#pr').onclick=()=>t.scrollBy({left:step(),behavior:'smooth'});
 t.addEventListener('scroll',prog,{passive:true});addEventListener('resize',prog);prog();
 t.addEventListener('keydown',e=>{if(e.key==='ArrowRight')t.scrollBy({left:step(),behavior:'smooth'});if(e.key==='ArrowLeft')t.scrollBy({left:-step(),behavior:'smooth'})});
 t.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=0;sx=e.pageX;sl=t.scrollLeft;t.classList.add('drag')});
 addEventListener('pointermove',e=>{if(!down)return;moved=Math.abs(e.pageX-sx);t.scrollLeft=sl-(e.pageX-sx)});
 addEventListener('pointerup',()=>{if(!down)return;down=false;t.classList.remove('drag');const s=step();t.scrollTo({left:Math.round(t.scrollLeft/s)*s,behavior:'smooth'})});
 t.addEventListener('click',e=>{if(moved>6){e.preventDefault();e.stopPropagation()}},true);
})();
