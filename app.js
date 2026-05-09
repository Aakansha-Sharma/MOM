(function(){
'use strict';

/* ═══ FORMAT HELPERS ═══ */
function fmtK(n){return n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(1)+'K':String(n)}

/* ═══ LIVE CLOCK ═══ */
function tickClock(){
  const d=new Date(),h=String(d.getHours()).padStart(2,'0'),
  m=String(d.getMinutes()).padStart(2,'0'),s=String(d.getSeconds()).padStart(2,'0');
  document.getElementById('clock').textContent=h+':'+m+':'+s;
}
setInterval(tickClock,1000);tickClock();

/* ═══ STAT COUNTERS ═══ */
const stats={loves:12847,cheers:6532,celebrating:89421};
const statEls={
  loves:document.querySelector('#stat-loves .stat-num'),
  cheers:document.querySelector('#stat-cheers .stat-num'),
  celebrating:document.querySelector('#stat-celebrating .stat-num')
};
function bumpStats(){
  stats.loves+=Math.floor(Math.random()*18+3);
  stats.cheers+=Math.floor(Math.random()*9+1);
  stats.celebrating+=Math.floor(Math.random()*45+10);
  Object.keys(statEls).forEach(k=>{
    const el=statEls[k];
    el.textContent=fmtK(stats[k]);
    el.classList.add('bump');
    setTimeout(()=>el.classList.remove('bump'),150);
  });
}
// Init display
Object.keys(statEls).forEach(k=>statEls[k].textContent=fmtK(stats[k]));
setInterval(bumpStats,1200);

/* ═══ LOVE NOTES PER SECOND ═══ */
const lnpsEl=document.getElementById('lnps-val');
function flickerLNPS(){
  lnpsEl.textContent=Math.floor(Math.random()*42+14);
}
setInterval(flickerLNPS,800);flickerLNPS();

/* ═══ HASHTAG POSTS CLIMBING ═══ */
const htEls=document.querySelectorAll('.ht-posts');
const htCounts=[842000,531000,299000];
function bumpHashtags(){
  htCounts[0]+=Math.floor(Math.random()*120+30);
  htCounts[1]+=Math.floor(Math.random()*80+15);
  htCounts[2]+=Math.floor(Math.random()*60+10);
  htEls.forEach((el,i)=>el.textContent=fmtK(htCounts[i])+' posts');
}
setInterval(bumpHashtags,2000);

/* ═══ NOTIFICATIONS ═══ */
const notifs=[
  {from:'The Universe',emoji:'🌌',msg:'Just wanted to say — she\'s literally the best human we made.'},
  {from:'This Morning',emoji:'☀️',msg:'Good morning, Queen! Today is ALL about you.'},
  {from:'Breakfast in Bed',emoji:'🥞',msg:'I\'m on my way. Don\'t you dare get up.'},
  {from:'Your Family',emoji:'👨‍👩‍👧‍👦',msg:'We love you more than Wi-Fi. And that\'s saying something.'},
  {from:'Netflix',emoji:'🎬',msg:'We saved her spot on the couch. She picks tonight.'},
  {from:'The Kitchen',emoji:'🍳',msg:'She is NOT cooking today. We repeat: NOT cooking.'},
  {from:'Dad',emoji:'🫡',msg:'I\'ve been briefed. Flowers acquired. Wish me luck.'},
  {from:'Her Pillow',emoji:'🛌',msg:'Take your time, Queen. I\'m not going anywhere.'},
  {from:'The Dog',emoji:'🐶',msg:'I don\'t know what\'s happening but I LOVE HER.'},
  {from:'World HQ',emoji:'🏛️',msg:'Breaking: Mom officially declared national treasure.'},
  {from:'Spa Day',emoji:'💆',msg:'Reservation confirmed. Relaxation level: MAXIMUM.'},
  {from:'Shopping Cart',emoji:'🛒',msg:'I\'m empty and ready. Let\'s do some damage.'},
];
let notifIdx=0;
const notifArea=document.getElementById('notif-area');
function showNotif(){
  const n=notifs[notifIdx%notifs.length];notifIdx++;
  const el=document.createElement('div');el.className='notif';
  el.innerHTML=`<span class="notif-avatar">${n.emoji}</span><div class="notif-body"><div class="notif-sender">${n.from}</div><div class="notif-msg">${n.msg}</div><div class="notif-time">just now</div></div>`;
  notifArea.prepend(el);
  setTimeout(()=>el.remove(),5000);
  // cap visible
  while(notifArea.children.length>3)notifArea.lastChild.remove();
}
setInterval(showNotif,4500);
setTimeout(showNotif,1500);

/* ═══ DAY PLAN DATA ═══ */
const plans={
  morning:[
    {title:'Breakfast in Bed',when:'Whenever she\'s ready',tag:'we',tagLabel:'We Handle This'},
    {title:'Morning Chill & Cuddles',when:'No alarm. No rush.',tag:'her',tagLabel:'Her Time'},
  ],
  afternoon:[
    {title:'Lunch Out — Her Pick',when:'When she\'s hungry',tag:'fam',tagLabel:'Family Outing'},
    {title:'Shopping / Spa / Stroll',when:'She decides',tag:'her',tagLabel:'Her Time'},
  ],
  evening:[
    {title:'Family Dinner',when:'She doesn\'t cook. Period.',tag:'we',tagLabel:'We Handle This'},
    {title:'Cake & Celebration 🎂',when:'After dinner',tag:'fam',tagLabel:'Family Outing'},
    {title:'Favourite Show Night',when:'She picks, we watch',tag:'her',tagLabel:'Her Time'},
  ],
  fullday:[
    {title:'Breakfast in Bed',when:'Whenever she\'s ready',tag:'we',tagLabel:'We Handle This'},
    {title:'Morning Chill & Cuddles',when:'No alarm. No rush.',tag:'her',tagLabel:'Her Time'},
    {title:'Lunch Out — Her Pick',when:'When she\'s hungry',tag:'fam',tagLabel:'Family Outing'},
    {title:'Shopping / Spa / Stroll',when:'She decides',tag:'her',tagLabel:'Her Time'},
    {title:'Family Dinner',when:'She doesn\'t cook. Period.',tag:'we',tagLabel:'We Handle This'},
    {title:'Cake & Celebration 🎂',when:'After dinner',tag:'fam',tagLabel:'Family Outing'},
    {title:'Favourite Show Night',when:'She picks, we watch',tag:'her',tagLabel:'Her Time'},
  ]
};
const planCard=document.getElementById('plan-card');
const storyBtns=document.querySelectorAll('.story-circle');
let activePlan=null;

function renderPlan(key){
  if(activePlan===key){planCard.classList.remove('open');activePlan=null;storyBtns.forEach(b=>b.classList.remove('active'));return;}
  activePlan=key;
  storyBtns.forEach(b=>{b.classList.toggle('active',b.dataset.plan===key)});
  const items=plans[key];
  planCard.innerHTML=items.map(it=>`
    <div class="plan-item">
      <div class="plan-dot ${it.tag}"></div>
      <div class="plan-info"><div class="plan-title">${it.title}</div><div class="plan-when">${it.when}</div></div>
      <span class="plan-tag ${it.tag}">${it.tagLabel}</span>
    </div>`).join('');
  planCard.classList.remove('open');
  void planCard.offsetWidth;
  planCard.classList.add('open');
}
storyBtns.forEach(b=>b.addEventListener('click',()=>renderPlan(b.dataset.plan)));
// Auto-open Full Day after 2.5s
setTimeout(()=>renderPlan('fullday'),2500);

/* ═══ REACT BAR ═══ */
const reactCounts=[0,0,0,0,0];
const reactBtns=document.querySelectorAll('.react-btn');
const heartsContainer=document.getElementById('hearts-container');

function floatHearts(btn,emoji){
  const rect=btn.getBoundingClientRect();
  for(let i=0;i<5;i++){
    const h=document.createElement('span');
    h.className='float-heart';
    h.textContent=emoji;
    h.style.left=(rect.left+rect.width/2-12+Math.random()*20-10)+'px';
    h.style.top=(rect.top-10)+'px';
    h.style.setProperty('--drift',(Math.random()*80-40)+'px');
    h.style.animationDelay=(i*0.08)+'s';
    heartsContainer.appendChild(h);
    setTimeout(()=>h.remove(),2600);
  }
}

reactBtns.forEach((btn,idx)=>{
  btn.addEventListener('click',()=>{
    reactCounts[idx]++;
    btn.querySelector('.r-count').textContent=reactCounts[idx];
    // squish
    btn.classList.add('squish');
    setTimeout(()=>btn.classList.remove('squish'),150);
    // float hearts
    floatHearts(btn,btn.dataset.emoji);
    // boost love stat
    stats.loves+=Math.floor(Math.random()*5+1);
    statEls.loves.textContent=fmtK(stats.loves);
    statEls.loves.classList.add('bump');
    setTimeout(()=>statEls.loves.classList.remove('bump'),150);
  });
});

})();
