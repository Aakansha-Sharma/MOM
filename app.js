(function () {
  'use strict';

  /* ═══════════════════════════════════════════
     ⚠️  PUT YOUR WHATSAPP NUMBER BELOW  ⚠️
     Format: country code + number, no spaces
     Example: '919876543210' for India +91
     ═══════════════════════════════════════════ */
  const MY_PHONE = '918657401277';

  /* ═══ FORMAT HELPERS ═══ */
  function fmtK(n) { return n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : String(n) }
  function waLink(msg) { return `https://wa.me/${MY_PHONE}?text=${encodeURIComponent(msg)}` }

  /* ═══ DAYS SINCE BIRTH ═══ */
  const born = new Date(2005, 5, 5); // June 5, 2005 (month is 0-indexed)
  const today = new Date();
  const diffMs = today - born;
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  document.getElementById('days-count').textContent = totalDays.toLocaleString();

  /* ═══ LIVE CLOCK ═══ */
  function tickClock() {
    const d = new Date(), h = String(d.getHours()).padStart(2, '0'),
      m = String(d.getMinutes()).padStart(2, '0'), s = String(d.getSeconds()).padStart(2, '0');
    document.getElementById('clock').textContent = h + ':' + m + ':' + s;
  }
  setInterval(tickClock, 1000); tickClock();

  /* ═══ STAT COUNTERS ═══ */
  const stats = { loves: 12847, cheers: 6532, celebrating: 89421 };
  const statEls = {
    loves: document.querySelector('#stat-loves .stat-num'),
    cheers: document.querySelector('#stat-cheers .stat-num'),
    celebrating: document.querySelector('#stat-celebrating .stat-num')
  };
  function bumpStats() {
    stats.loves += Math.floor(Math.random() * 18 + 3);
    stats.cheers += Math.floor(Math.random() * 9 + 1);
    stats.celebrating += Math.floor(Math.random() * 45 + 10);
    Object.keys(statEls).forEach(k => {
      const el = statEls[k];
      el.textContent = fmtK(stats[k]);
      el.classList.add('bump');
      setTimeout(() => el.classList.remove('bump'), 150);
    });
  }
  Object.keys(statEls).forEach(k => statEls[k].textContent = fmtK(stats[k]));
  setInterval(bumpStats, 1200);

  /* ═══ LOVE NOTES PER SECOND ═══ */
  const lnpsEl = document.getElementById('lnps-val');
  function flickerLNPS() { lnpsEl.textContent = Math.floor(Math.random() * 42 + 14) }
  setInterval(flickerLNPS, 800); flickerLNPS();

  /* ═══ HASHTAG POSTS CLIMBING ═══ */
  const htEls = document.querySelectorAll('.ht-posts');
  const htCounts = [842000, 531000, 299000];
  function bumpHashtags() {
    htCounts[0] += Math.floor(Math.random() * 120 + 30);
    htCounts[1] += Math.floor(Math.random() * 80 + 15);
    htCounts[2] += Math.floor(Math.random() * 60 + 10);
    htEls.forEach((el, i) => el.textContent = fmtK(htCounts[i]) + ' posts');
  }
  setInterval(bumpHashtags, 2000);

  /* ═══ NOTIFICATIONS ═══ */
  const notifs = [
    { from: 'The Universe', emoji: '🌌', msg: "Just wanted to say — she's literally the best human we made." },
    { from: 'This Morning', emoji: '☀️', msg: 'Good morning, Queen! Today is ALL about you.' },
    { from: 'Breakfast in Bed', emoji: '🥞', msg: "I'm on my way. Don't you dare get up." },
    { from: 'Your Family', emoji: '👨‍👩‍👧‍👦', msg: "We love you more than Wi-Fi. And that's saying something." },
    { from: 'Netflix', emoji: '🎬', msg: "We saved her spot on the couch. She picks tonight." },
    { from: 'The Kitchen', emoji: '🍳', msg: 'She is NOT cooking today. We repeat: NOT cooking.' },
    { from: 'Dad', emoji: '🫡', msg: "I've been briefed. Flowers acquired. Wish me luck." },
    { from: 'Her Pillow', emoji: '🛌', msg: "Take your time, Queen. I'm not going anywhere." },
    { from: 'The Dog', emoji: '🐶', msg: "I don't know what's happening but I LOVE HER." },
    { from: 'World HQ', emoji: '🏛️', msg: 'Breaking: Mom officially declared national treasure.' },
    { from: 'Spa Day', emoji: '💆', msg: 'Reservation confirmed. Relaxation level: MAXIMUM.' },
    { from: 'Shopping Cart', emoji: '🛒', msg: "I'm empty and ready. Let's do some damage." },
  ];
  let notifIdx = 0;
  const notifArea = document.getElementById('notif-area');
  function showNotif() {
    const n = notifs[notifIdx % notifs.length]; notifIdx++;
    const el = document.createElement('div'); el.className = 'notif';
    el.innerHTML = `<span class="notif-avatar">${n.emoji}</span><div class="notif-body"><div class="notif-sender">${n.from}</div><div class="notif-msg">${n.msg}</div><div class="notif-time">just now</div></div>`;
    notifArea.prepend(el);
    setTimeout(() => el.remove(), 5000);
    while (notifArea.children.length > 3) notifArea.lastChild.remove();
  }
  setInterval(showNotif, 4500);
  setTimeout(showNotif, 1500);

  /* ═══ WALL OF FAME ═══ */
  const famePosts = [
    { avatar: '👧', name: 'Her Daughter', handle: '@proudkid', text: "She's the reason I'm alive, fed, sane, and somehow still standing. The GOAT. No debate. 💖" },
    { avatar: '🌍', name: 'Planet Earth', handle: '@earth', text: "7 billion people and she's still the most iconic one walking my surface. Legend behavior. 🌸" },
    { avatar: '🐶', name: 'The Family Dog', handle: '@goodboy', text: 'She gives the BEST belly rubs. Also feeds me when no one else remembers. 10/10 human. 🦴' },
    { avatar: '🪞', name: 'Her Mirror', handle: '@reflections', text: "She stares at me every morning and honestly? Flawless every single time. I'm blessed. ✨" },
    { avatar: '🍳', name: 'The Kitchen', handle: '@masterchef_home', text: 'She turns random leftovers into a 5-star meal. Michelin has nothing on this woman. 👩‍🍳' },
    { avatar: '📱', name: 'Her Phone', handle: '@always_charged', text: "She's got 47 unread WhatsApp messages and still replied to yours first. That's love. 💬" },
    { avatar: '🛋️', name: 'The Couch', handle: '@comfyspot', text: "She deserves me all day today. Nobody else sit here. This is HER day. 👑" },
    { avatar: '☕', name: 'Morning Coffee', handle: '@firstsip', text: 'The way her eyes light up when she sees me… pure romance every single morning. ☕💕' },
  ];
  const fameContainer = document.getElementById('fame-posts');
  famePosts.forEach((p, i) => {
    const el = document.createElement('div');
    el.className = 'fame-post';
    el.style.animationDelay = (i * 0.12) + 's';
    const likes = Math.floor(Math.random() * 8000 + 2000);
    const rts = Math.floor(Math.random() * 3000 + 500);
    el.innerHTML = `
    <div class="fame-header">
      <span class="fame-avatar">${p.avatar}</span>
      <span class="fame-name">${p.name}</span>
      <span class="fame-handle">${p.handle}</span>
    </div>
    <div class="fame-text">${p.text}</div>
    <div class="fame-footer">
      <span>❤️ ${fmtK(likes)}</span>
      <span>🔁 ${fmtK(rts)}</span>
      <span>💬 ${Math.floor(Math.random() * 500 + 50)}</span>
    </div>`;
    fameContainer.appendChild(el);
  });

  /* ═══ REACT BAR — AUTO + MANUAL ═══ */
  const reactCounts = [0, 0, 0, 0, 0];
  const reactBtns = document.querySelectorAll('.react-btn');
  const heartsContainer = document.getElementById('hearts-container');

  function floatHearts(btn, emoji) {
    const rect = btn.getBoundingClientRect();
    for (let i = 0; i < 5; i++) {
      const h = document.createElement('span');
      h.className = 'float-heart';
      h.textContent = emoji;
      h.style.left = (rect.left + rect.width / 2 - 12 + Math.random() * 20 - 10) + 'px';
      h.style.top = (rect.top - 10) + 'px';
      h.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
      h.style.animationDelay = (i * 0.08) + 's';
      heartsContainer.appendChild(h);
      setTimeout(() => h.remove(), 2600);
    }
  }

  function triggerReact(idx) {
    const btn = reactBtns[idx];
    reactCounts[idx]++;
    btn.querySelector('.r-count').textContent = reactCounts[idx];
    btn.classList.add('squish');
    setTimeout(() => btn.classList.remove('squish'), 150);
    floatHearts(btn, btn.dataset.emoji);
    stats.loves += Math.floor(Math.random() * 5 + 1);
    statEls.loves.textContent = fmtK(stats.loves);
    statEls.loves.classList.add('bump');
    setTimeout(() => statEls.loves.classList.remove('bump'), 150);
  }

  // Manual tap still works
  reactBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => triggerReact(idx));
  });

  // AUTO-REACT: random reaction every 1.5–3.5 seconds
  function autoReact() {
    const idx = Math.floor(Math.random() * reactBtns.length);
    triggerReact(idx);
    setTimeout(autoReact, Math.random() * 2000 + 1500);
  }
  setTimeout(autoReact, 2000);

  /* ═══ HUG BUTTON ═══ */
  let hugCount = 0;
  const hugBtn = document.getElementById('hug-btn');
  const hugCountEl = document.getElementById('hug-count');

  hugBtn.addEventListener('click', () => {
    hugCount++;
    hugCountEl.textContent = hugCount;
    // floating hug emojis
    floatHearts(hugBtn, '🤗');
    // boost stats
    stats.loves += 10;
    statEls.loves.textContent = fmtK(stats.loves);
    // send WhatsApp notification
    window.open(waLink(`🤗💕 MOM JUST SENT YOU HUG #${hugCount}! She's thinking of you right now 💖`), '_blank');
  });

  /* ═══ VOUCHERS ═══ */
  document.querySelectorAll('.voucher-card').forEach(card => {
    card.addEventListener('click', () => {
      if (card.classList.contains('redeemed')) return;
      card.classList.add('redeemed');
      const voucher = card.dataset.voucher;
      // send WhatsApp
      window.open(waLink(`🎫 VOUCHER REDEEMED!\n\n${voucher}\n\nMom just claimed this. Time to deliver! 🚀`), '_blank');
      // boost stats
      stats.cheers += 50;
      statEls.cheers.textContent = fmtK(stats.cheers);
    });
  });

  /* ═══ DM SECTION ═══ */
  const dmChat = document.querySelector('.dm-chat');

  function addMomBubble(text) {
    const bubble = document.createElement('div');
    bubble.className = 'dm-bubble mom';
    bubble.textContent = text;
    dmChat.appendChild(bubble);
    dmChat.scrollTop = dmChat.scrollHeight;
  }

  function sendDM(msg) {
    addMomBubble(msg);
    // after a beat, open WhatsApp
    setTimeout(() => {
      window.open(waLink(`💌 Mom says: "${msg}"`), '_blank');
    }, 400);
  }

  // Quick reply buttons
  document.querySelectorAll('.dm-reply').forEach(btn => {
    btn.addEventListener('click', () => sendDM(btn.dataset.msg));
  });

  // Custom message
  document.getElementById('dm-send').addEventListener('click', () => {
    const input = document.getElementById('dm-input');
    const msg = input.value.trim();
    if (!msg) return;
    sendDM(msg);
    input.value = '';
  });

  // Enter key to send
  document.getElementById('dm-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      document.getElementById('dm-send').click();
    }
  });

})();
