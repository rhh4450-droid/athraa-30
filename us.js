/* من عذراء لأحمد: اشتاقيتلك + سؤال الليلة + افتحيه إذا… */
(function(){
  const OWNER = !!usStore.get('a30-owner', null);
  const LOCAL = /^(localhost|127\.)/.test(location.hostname) && !new URLSearchParams(location.search).has('real');
  const SIM = PREVIEW || OWNER || LOCAL; // بالمعاينة وبتلفون أحمد ما يندز شي
  const $ = id => document.getElementById(id);
  const uuid = () => crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c/4).toString(16));
  let dev = usStore.get('a30-dev', null); if(!dev){ dev = uuid(); usStore.set('a30-dev', dev); }

  /* صندوق الإرسال: كل شي ينحفظ بالتلفون أول، وما ينشال إلا من توصل */
  let job = null; // إرسال واحد بنفس الوقت، والجديد ينتظر دوره
  async function flush(){ if(SIM) return false; while(job) await job; job = drain(); try{ return await job; } finally{ job = null; } }
  async function drain(){
    let ok = true;
    { let q;
      while((q = usStore.get('a30-out', [])).length){
        const r = await usCall({a:'send', device:dev, ...q[0]});
        if(r.status===200 || r.status===400 || r.status===413){ usStore.set('a30-out', usStore.get('a30-out', []).filter(x => x.id !== q[0].id)); }
        else { ok = false; break; }
      }
    }
    paint(); return ok;
  }
  async function send(kind, ref, text){
    const it = {id:uuid(), kind, ref, body:text, at:Date.now()};
    if(SIM) return {id:it.id, ok:true};
    usStore.set('a30-out', [...usStore.get('a30-out', []), it]);
    const ok = await flush(); return {id:it.id, ok: ok || !pending(it.id)};
  }
  const pending = id => usStore.get('a30-out', []).some(x => x.id === id);
  addEventListener('online', flush);
  document.addEventListener('visibilitychange', () => { if(!document.hidden) flush(); });
  setInterval(() => { if(usStore.get('a30-out', []).length) flush(); }, 30000);

  function openSheet(top, title){ lastFocus = document.activeElement; $('sh-day').textContent = top; $('sh-title').textContent = title; body.innerHTML=''; body.dataset.gen = ++GEN; sheet.classList.add('on'); document.body.style.overflow='hidden'; $('close').focus(); return body; }
  const el = (tag, cls, text) => { const n = document.createElement(tag); if(cls) n.className = cls; if(text !== undefined) n.textContent = text; return n; };

  /* 1) اشتاقيتلك */
  const missBtn = $('miss'); let last = 0;
  // الشريط اللي ينزل من فوق: ينعاد بحركة كل ما يوصل شي جديد
  function ring(){ const b = $('rep'); if(b.animate && !matchMedia('(prefers-reduced-motion:reduce)').matches) b.animate([{transform:'translate(-50%,-110px)'},{transform:'translate(-50%,10px)',offset:.6},{transform:'translate(-50%,0)'}],{duration:700,easing:'cubic-bezier(.2,.8,.2,1)'}); try{ navigator.vibrate && navigator.vibrate([90,60,90]); }catch(e){} }
  function hearts(){
    if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const r = missBtn.getBoundingClientRect(), C = ['#ff2d62','#ff6b9a','#ffd0e0','#f3c460'];
    for(let i=0;i<18;i++){ const s = el('span','mh'); s.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 21S2.5 14.8 2.5 8.4A5.2 5.2 0 0 1 12 5.6a5.2 5.2 0 0 1 9.5 2.8C21.5 14.8 12 21 12 21z" fill="'+C[i%4]+'"/></svg>';
      const z = 14+Math.random()*24; Object.assign(s.style, {left:(r.left+r.width/2-z/2)+'px', top:(r.top-4)+'px', width:z+'px', height:z+'px'}); document.body.appendChild(s);
      const dx = (Math.random()-.5)*innerWidth*.8, dy = -innerHeight*(.35+Math.random()*.45);
      s.animate([{transform:'translate(0,0) scale(.3)',opacity:0},{opacity:1,offset:.15},{transform:'translate('+dx*.6+'px,'+dy*.6+'px) scale(1) rotate('+(Math.random()*40-20)+'deg)',opacity:1,offset:.65},{transform:'translate('+dx+'px,'+dy+'px) scale(.9)',opacity:0}], {duration:1700+Math.random()*1100, delay:i*35, easing:'cubic-bezier(.2,.7,.3,1)', fill:'both'}).onfinish = () => s.remove(); }
  }
  if(OWNER){ const hb = el('div','hisbar'), ha = el('a','','ارجع لصفحتك'); ha.href = 'owner.html'; hb.append(el('span','','هذا تطبيق عذراء، للمشاهدة بس'), ha); document.body.prepend(hb);
    missBtn.querySelector('b').textContent = 'من عذراء'; missBtn.setAttribute('aria-label','من عذراء، صفحة أحمد'); missBtn.onclick = () => location.href = 'owner.html';
    const tk = usStore.get('a30-owner', null); let was = null;
    const look = async () => { if(document.hidden) return; const r = await usCall({a:'inbox', token:tk}); if(r.status!==200) return;
      const R = usRead.ids(r.data.events), n = r.data.events.filter(e => !R.has(e.id)).length, old = missBtn.querySelector('.mdot'); if(old) old.remove(); if(n) missBtn.appendChild(el('i','mdot', n>99?'99+':String(n)));
      ha.textContent = n ? 'ارجع لصفحتك، '+n+' جديد' : 'ارجع لصفحتك';
      if(was !== null && n > was) ring(); was = n; usBadge(n); };
    look(); setInterval(look, 60000); document.addEventListener('visibilitychange', look); if('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if(e.data === 'a30-new') look(); });
  } else missBtn.onclick = async () => {
    hearts(); missBtn.animate && missBtn.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(.97)'},{transform:'scale(1)'}],{duration:520});
    const now = Date.now(); if(now - last < 4000) return; last = now;
    if(!PREVIEW) usStore.set('a30-miss', usStore.get('a30-miss', 0) + 1);
    const r = await send('miss'), T = $('toast'); T.classList.add('up'); setTimeout(()=>T.classList.remove('up'),2600); toast(PREVIEW ? 'معاينة: هنا يوصلك إشعار' : r.ok ? 'وصل لأحمد إنج مشتاقة ❤' : 'انحفظت، وتوصل لأحمد أول ما يرجع النت ❤');
    if(PREVIEW && !tryRep.heart) tryRep.heart = setTimeout(() => got([{id:uuid(), ref:'heart', at:new Date().toISOString(), body:'معاينة: هنا يطلع ردك على اشتاقيتلك.'}, ...reps]), 5000);
  };

  /* 2) سؤال الليلة */
  const total = US.questions.length, ans = () => usStore.get(PREVIEW||OWNER ? 'a30-ans-try' : 'a30-ans', {});
  // السؤال الجديد ينفتح الساعة 8 بالليل، قبل المربع بساعة
  const askDay = () => Math.floor((Date.now() + (3-US.askHour)*36e5 - Date.parse(START+'T00:00:00Z'))/864e5) + 1;
  const askNow = () => { const q = Math.max(0, Math.min(total, ASK_HOLD || total, askDay() - US.firstDay + 1)); return ASK_LATE[q] && Date.now() < ASK_LATE[q] ? q-1 : q; }; // ASK_HOLD وASK_LATE بـindex.html
  const opened = () => PREVIEW ? total : askNow();
  let showing = 0;
  /* السؤال مقفول لحد ما تضغط عليه، ومن تضغط يوصل خبر لأحمد. يبدي من سؤال 22/12 */
  const LOCK_FROM = 3, qKey = SIM ? 'a30-qopen-try' : 'a30-qopen';
  const qSeen = i => i < LOCK_FROM || !!ans()[i] || usStore.get(qKey, []).includes(i);
  function qReveal(i){ if(!i || qSeen(i)) return; usStore.set(qKey, [...usStore.get(qKey, []), i]); send('open', 'q'+i); }
  function paint(){
    const n = opened(), A = ans(), q = $('ask'); q.hidden = !n; if(!n) return;
    const un = []; for(let i=1;i<=n;i++) if(!A[i]) un.push(i);
    showing = un.length ? un[un.length-1] : 0;
    $('ask-t').textContent = !un.length ? 'أجوبتج لأحمد' : showing===n && n<total ? 'سؤال الليلة' : 'سؤال من أحمد';
    $('ask-s').textContent = un.length ? (qSeen(showing) ? US.questions[showing-1] : 'اضغطي هنا حتى تشوفين السؤال') : n<total ? (ASK_HOLD ? 'جاوبتي على كلهن' : 'جاوبتي على كلهن، والسؤال الجاي الساعة 8 بالليل') : 'كملتي كل الأسئلة، وهذا دفترج';
    q.classList.toggle('new', !!un.length); q.classList.toggle('lock', !!showing && !qSeen(showing)); inline();
  }
  /* مكان الجواب مفتوح جوّا السؤال بالصفحة الأولى */
  const askW = $('ask-w'), askI = $('ask-i'), askB = $('ask-b'); let inQ = 0, busy = false;
  function inline(){
    if(busy) return; const vis = !!showing && qSeen(showing); askW.hidden = !vis; $('ask').classList.toggle('open', vis); if(!vis) return;
    if(showing && showing !== inQ && (!inQ || document.activeElement !== askI)){ inQ = showing; askI.value = usStore.get('a30-draft-'+inQ, ''); }
    if(showing) $('ask-s').textContent = US.questions[inQ-1];
  }
  askI.oninput = () => usStore.set('a30-draft-'+inQ, askI.value);
  askI.onblur = () => setTimeout(inline, 300);
  askB.onclick = async () => { const v = askI.value.trim(), i = inQ; if(!v){ toast('اكتبي الجواب أول'); askI.focus(); return; }
    busy = true; askB.disabled = askI.disabled = true; askB.textContent = 'ديوصل…'; const r = await saveAns(i, v);
    busy = false; askB.disabled = askI.disabled = false; askB.textContent = 'دزيه لأحمد'; inQ = 0; askI.value = ''; paint();
    toast(SIM ? 'معاينة: هنا يوصلك جوابها' : r.ok ? 'وصل جوابج لأحمد' : 'انحفظ، ويوصل لأحمد أول ما يرجع النت'); };
  async function saveAns(i, v){ const r = await send('answer','q'+i,v), B = ans(); B[i] = {v, id:r.id}; usStore.set(PREVIEW||OWNER ? 'a30-ans-try' : 'a30-ans', B); try{ localStorage.removeItem('a30-draft-'+i); }catch(e){} return r; }

  /* جواب مربع «سؤال» باليوم 5 */
  // كل مفاجأة تفتحها يوصل خبرها لأحمد. نفس الشي مرة وحدة كل 10 دقايق
  const openAt = {};
  window.usOpen = ref => { if(Date.now() - (openAt[ref]||0) < 6e5) return; openAt[ref] = Date.now(); send('open', ref); };
  window.usBox = async (day, v, b) => { b.disabled = true; const r = await send('answer', 'd'+day, v); b.disabled = false;
    if(!SIM) usStore.set('a30-box', {...usStore.get('a30-box', {}), [day]:v}); toast(SIM ? 'معاينة: هنا يوصلك جوابها' : r.ok ? 'وصل جوابج لأحمد' : 'انحفظ، ويوصل لأحمد أول ما يرجع النت'); };

  function askOne(i){
    qReveal(i); paint(); const A = ans(), s = openSheet('سؤال '+i+' من '+total, 'أحمد يسألج');
    s.appendChild(el('p','line',US.questions[i-1]));
    if(A[i]) return done(s, i);
    const t = el('textarea','inp'); t.rows = 4; t.maxLength = 800; t.placeholder = 'اكتبي جوابج هنا…'; t.setAttribute('aria-label','جوابج'); t.value = usStore.get('a30-draft-'+i,''); t.oninput = () => { usStore.set('a30-draft-'+i, t.value); if(inQ === i) askI.value = t.value; };
    const b = el('button','gbtn','دزيه لأحمد'); b.type='button'; s.append(t, b, el('p','hint us-note','جوابج يوصل لأحمد بس، ومحد غيره يقراه'));
    b.onclick = async () => { const v = t.value.trim(); if(!v){ toast('اكتبي الجواب أول'); t.focus(); return; }
      const g = s.dataset.gen; b.disabled = true; b.textContent = 'ديوصل…';
      await saveAns(i, v); if(inQ === i){ inQ = 0; askI.value = ''; }
      paint(); if(!alive(s,g)) return; s.innerHTML=''; s.appendChild(el('p','line',US.questions[i-1])); done(s,i); sparkle(s); };
  }
  function done(s, i){
    const a = ans()[i]; s.appendChild(el('div','us-ans',a.v));
    s.appendChild(el('p','hint us-note', SIM ? 'معاينة: ما اندز شي' : pending(a.id) ? 'محفوظ، ويوصل لأحمد أول ما يرجع النت' : 'وصل لأحمد ❤'));
    const b = el('button','gbtn ghost','دفتر أجوبتج'); b.type='button'; b.onclick = book; s.appendChild(b);
  }
  function book(){
    const A = ans(), n = opened(), s = openSheet('من عذراء إلى أحمد','دفتر أجوبتج'), w = el('div','us-book');
    for(let i=1;i<=n;i++){ const c = el('div','us-pg'); c.appendChild(el('p','q',qSeen(i) ? US.questions[i-1] : 'سؤال مقفول، اضغطي حتى تشوفينه')); if(A[i]) c.appendChild(el('p','a',A[i].v)); else { const b = el('button','gbtn ghost','جاوبي عليه'); b.type='button'; b.onclick = () => askOne(i); c.appendChild(b); } w.appendChild(c); }
    s.appendChild(w);
  }
  $('ask').onclick = () => { if(showing && !qSeen(showing)){ qReveal(showing); paint(); askI.focus({preventScroll:true}); return; } showing ? askOne(showing) : book(); };

  /* 3) افتحيه إذا… */
  const ENV = c => '<svg viewBox="0 0 64 46" aria-hidden="true"><rect x="1.5" y="1.5" width="61" height="43" rx="6" fill="#fff3dc"/><path d="M2.5 42.5 25 22h14l22.500 20.500" fill="#f6e2bd"/><path d="M3 4.500 32 28 61 4.500Q59 1.500 56 1.500H8Q5 1.500 3 4.500z" fill="#ffe9c4" stroke="#e2c28a"/><path d="M32 33s-8.500-5.200-8.500-10.600a4.500 4.500 0 0 1 8.500-2.200 4.500 4.500 0 0 1 8.500 2.200C40.500 27.800 32 33 32 33z" fill="'+c+'"/></svg>';
  const sentAt = {}, envs = {}, SEEN = 'a30-rep-seen', today = () => Math.floor((Date.now() + 3*36e5)/864e5);
  let reps = PREVIEW ? [] : usStore.get('a30-rep', []), trySeen = [], openKey = '';
  const seen = () => PREVIEW ? trySeen : usStore.get(SEEN, []);
  const of = k => reps.filter(r => r.ref === k || (k === 'miss' && r.ref === 'heart')), fresh = k => of(k).filter(r => !seen().includes(r.id));
  function markSeen(l){ if(!PREVIEW) l.filter(r => !seen().includes(r.id)).forEach(r => send('open', 'reply', r.id)); // أحمد يعرف إنها قرت رده
    const s = [...new Set([...seen(), ...l.map(r => r.id)])].slice(-200); if(PREVIEW) trySeen = s; else usStore.set(SEEN, s); paintEnvs(); }

  US.letters.forEach(L => { const b = el('button','us-env'); b.type='button'; b.style.setProperty('--c',L.c); b.innerHTML = ENV(L.c); b.appendChild(el('b','',L.t)); const n = el('i','us-new','رد جديد'); n.hidden = true; b.appendChild(n); b.onclick = () => letter(L); envs[L.key] = {b, n}; $('envs').appendChild(b); });
  function heartBox(){
    const s = openSheet('19/3','اشتاقيتيله'), l = reps.filter(r => r.ref === 'heart'), a = acts.filter(e => e.kind === 'miss').sort((x,y) => Date.parse(y.at)-Date.parse(x.at))[0]; setKey('heart'); const w = thread('heart');
    if(a) s.appendChild(el('p','hint','أحمد شافها، '+when(a.at))); s.appendChild(w);
    if(!l.length) s.appendChild(el('p','hint','من تدوسين «اشتاقيتلك» ويرد أحمد، يطلع رده هنا')); if(fresh('heart').length) sparkle(w); markSeen(l);
  }
  function paintEnvs(){ US.letters.forEach(L => { const f = fresh(L.key).length > 0; envs[L.key].n.hidden = !f; envs[L.key].b.classList.toggle('new', f); }); news(); }

  /* إشعاراتها: كل شي وصلها، جديد لو مقروء. الجديد يبقى جديد لحد ما تفتحه */
  const nOpen = PREVIEW ? [] : null; let nSig = '', nKnown = null, nLive = null; const nCame = new Set();
  const nRead = () => nOpen || usStore.get('a30-nread', []);
  function nMark(id){ if(nRead().includes(id)) return; if(nOpen) nOpen.push(id); else usStore.set('a30-nread', [...nRead(), id].slice(-300)); }
  const day0 = Date.parse(START+'T00:00:00Z'); if(!PREVIEW) setTimeout(() => { if(!acts.length){ acts = usStore.get('a30-acts', []); news(); } }, 0);
  let acts = []; // شنو شاف أحمد من اللي دزته
  const ACT = e => e.kind === 'miss' ? 'أحمد شاف «اشتاقيتلك»' : e.kind === 'answer' ? 'أحمد قرا جوابج' : 'أحمد قرا تعليقج بظرف «'+((US.letters.find(x => x.key === e.ref)||{}).t||'')+'»';
  /* g = الخانة الثابتة، t = نص الشريط، s = السطر القصير جوّا الخانة */
  function items(){
    const l = reps.map(r => { const L = US.letters.find(x => x.key === r.ref); return (L || r.ref === 'heart') && {g:L ? L.key : 'heart', id:r.id, t:L ? 'أحمد رد عليج بظرف «'+L.t+'»' : 'أحمد رد على «اشتاقيتلك»', s:'أحمد رد عليج', at:Date.parse(r.at), un:!seen().includes(r.id), rep:true}; }).filter(Boolean);
    acts.forEach(e => l.push({g:e.kind === 'miss' ? 'heart' : e.kind === 'answer' ? 'ask' : e.ref, id:'s'+e.id, t:ACT(e), s:e.kind === 'miss' ? 'أحمد شافها' : e.kind === 'answer' ? 'أحمد قرا جوابج' : 'أحمد قرا تعليقج', at:Date.parse(e.at), un:!nRead().includes('s'+e.id), act:true}));
    const q = askNow(); if(q){ const t = q < total ? 'سؤال الليلة انفتح' : 'سؤال من أحمد'; l.push({g:'ask', id:'q'+q, q, t, s:t, at:ASK_LATE[q] || day0 + (US.firstDay - 2 + q)*864e5 + (US.askHour-3)*36e5, un:!ans()[q] && !nRead().includes('q'+q)}); }
    const b = Math.min(TOTAL, dayIndex()); if(b >= 1) l.push({g:'box', id:'b'+b, b, t:'مربع يوم '+b+' انفتح', s:'مربع يوم '+b+' انفتح', at:day0 + (b-1)*864e5 + (OPEN_HOUR-3)*36e5, un:!window.usSeen(b)});
    const w = DAWNS.filter(x => Date.now() >= x.at).pop(); if(w) l.push({g:'dawn', id:w.key, w, t:w.hour ? 'مفاجأة الطريق انفتحت' : 'مفاجأة الفجر انفتحت', s:'انفتحت', at:w.at, un:!window.usSeen(w.key)});
    return l.sort((a,b) => b.at - a.at);
  }
  /* خانات ثابتة بنفس ترتيب صفحة أحمد: ما تتكرر ولا يتغير مكانها، وكل شي يوصلها يجي على خانته */
  const NI = {
    heart:'<svg viewBox="0 0 64 50" aria-hidden="true"><path fill="#fff" d="M32 47S9 33 9 17.5A12.5 12.5 0 0 1 32 11a12.500 12.500 0 0 1 23 6.500C55 33 32 47 32 47z"/></svg>',
    ask:'<svg viewBox="0 0 64 50" aria-hidden="true"><path fill="#fff3dc" d="M12 3h40a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H30L18 48v-9h-6a8 8 0 0 1-8-8V11a8 8 0 0 1 8-8z"/><path d="M16 15h32M16 25h20" stroke="#8a4a00" stroke-width="4" stroke-linecap="round"/></svg>',
    box:'<svg viewBox="0 0 64 50" aria-hidden="true"><rect x="10" y="22" width="44" height="26" rx="4" fill="#fff3dc"/><rect x="6" y="12" width="52" height="12" rx="4" fill="#fff"/><path d="M32 12v36" stroke="#d92a64" stroke-width="6"/><path d="M32 12C20 12 18 1 25 1s7 11 7 11 0-11 7-11 5 11-7 11z" fill="#d92a64"/></svg>',
    dawn:'<svg viewBox="0 0 64 50" aria-hidden="true"><path d="M16 40a16 16 0 0 1 32 0z" fill="#ffd76a"/><path d="M32 6v10M10 16l7 7M54 16l-7 7M4 40h56" stroke="#fff3dc" stroke-width="4" stroke-linecap="round"/></svg>' };
  const NT = { upset:['#b3263f','#6d1440'], miss:['#c2257a','#6f1466'], sleep:['#2f55b8','#272476'], tired:['#7a3bb5','#43206f'] };
  const ROWS = [...US.letters.map(L => ({g:L.key, t:L.t, i:ENV(L.c), c:NT[L.key]||['#8c1a4e','#4a1160'], L})),
    {g:'heart', t:'اشتاقيتلك', i:NI.heart, c:['#c81e58','#7d1250']}, {g:'ask', t:'أسئلة أحمد', i:NI.ask, c:['#9a5a06','#6b3405']}, {g:'box', t:'مربع اليوم', i:NI.box, c:['#0d7a72','#0b4658']}, {g:'dawn', t:'مفاجأة الفجر', i:NI.dawn, c:['#a8431c','#6a1d3f']}];
  ROWS.forEach(x => { const b = x.b = el('button','nw'), m = el('span'); b.type = 'button'; b.id = 'nw-'+x.g; b.style.setProperty('--a',x.c[0]); b.style.setProperty('--b',x.c[1]); b.innerHTML = x.i; m.append(el('b','',x.t), x.s = el('small')); x.tt = m.firstChild; b.append(m, x.n = el('em','cn'));
    b.onclick = () => { if(!b.classList.contains('new')) return openRow(x.g); if(b.classList.contains('go')) return; b.classList.add('go'); setTimeout(() => { b.classList.remove('go'); openRow(x.g); }, 340); }; });
  const H4N = el('h4','','الجديد'), H4R = el('h4','','المقروء'), NONE = el('p','none','ماكو شي جديد، كلشي قريتيه ✓');
  if('IntersectionObserver' in window) new IntersectionObserver(e => document.body.classList.toggle('nv', e[e.length-1].isIntersecting), {threshold:.3}).observe($('news')); // القائمة گدامها: الشريط ما يحتاج
  function openRow(g){
    const l = items().filter(x => x.g === g), un = l.filter(x => x.un), top = un[0] || l[0], L = US.letters.find(x => x.key === g); l.forEach(x => nCame.delete(x.id)); nLive = null;
    un.forEach(x => { if(x.act || x.q) nMark(x.id); });
    if(L) of(g).length || notesOf(g).length ? chatSheet(L) : letter(L); else if(g === 'heart') heartBox();
    else if(!top) toast('بعد ما انفتح شي');
    else if(g === 'box') openDay(top.b); else if(g === 'dawn') openDawn(top.w, dawnBtn);
    else if(top.q && !ans()[top.q]){ $('ask').scrollIntoView({behavior:'smooth', block:'center'}); if(qSeen(top.q)) askI.focus({preventScroll:true}); } else book();
    news();
  }
  function news(){
    if(OWNER) return; const l = items(), un = l.filter(x => x.un), came = new Set();
    if(nKnown){ const add = un.filter(x => !nKnown.has(x.id)); if(add.length){ add.forEach(x => { nCame.add(x.id); came.add(x.g); }); const lead = add.find(x => x.rep) || add[0]; nLive = lead.id; nSig = ''; if(sheet.classList.contains('on')) toast('جديد: '+lead.t); setTimeout(ring, 30); } }
    nKnown = new Set([...(nKnown||[]), ...l.map(x => x.id)]);
    const top = un.find(x => x.id === nLive) || un.find(x => x.rep) || un.find(x => x.act); $('rep').hidden = !top; if(top){ $('rep-t').textContent = top.t; $('rep').onclick = () => openRow(top.g); }
    const sig = today()+'|'+l.map(x => x.id+(x.un ? 1 : 0)).join(); if(sig === nSig) return; nSig = sig;
    $('news').hidden = false; $('news-n').textContent = un.length ? un.length+' جديد' : '';
    const U = [], D = []; ROWS.forEach(x => { const m = l.filter(y => y.g === x.g), u = m.filter(y => y.un), k = u.find(y => y.rep) || u[0] || m[0]; if(!k) return; (u.length ? U : D).push(x); x.last = k.at;
      x.b.classList.toggle('new', !!u.length); x.tt.textContent = u.length ? k.t : x.t; x.s.textContent = when(new Date(k.at).toISOString()); x.n.hidden = !u.length; x.n.textContent = u.length; x.n.setAttribute('aria-label', u.length+' جديد'); });
    // الجديد فوق، والمقروء جوه بنفس الترتيب الثابت
    U.sort((a,b) => b.last - a.last); const order = [H4N, ...(U.length ? U.map(x => x.b) : [NONE]), ...(D.length ? [H4R, ...D.map(x => x.b)] : [])], box = $('news-l'), foc = document.activeElement;
    if(order.length !== box.children.length || order.some((n,i) => box.children[i] !== n)){ box.replaceChildren(...order); if(foc && foc !== document.activeElement && box.contains(foc)) foc.focus({preventScroll:true}); }
    U.forEach(x => { if(came.has(x.g)){ x.b.classList.remove('in'); void x.b.offsetWidth; x.b.classList.add('in'); } });
    if(!PREVIEW) usBadge(un.length);
  }

  /* نفس اليوم تبقى نفس الرسالة حتى تكدر ترجعلها، واليوم الجديد رسالة جديدة. بالمعاينة تتبدل كل مرة */
  const tryLet = {}, tryRep = {}; // مثال الرد بالمعاينة يطلع مرة وحدة لكل ظرف
  function pick(L){
    const all = PREVIEW ? tryLet : usStore.get('a30-let', {}), x = all[L.key], d = today();
    const n = !x ? 0 : (!PREVIEW && x.d === d) ? x.n : (x.n + 1) % L.m.length;
    all[L.key] = {n, d}; if(!PREVIEW) usStore.set('a30-let', all); return n;
  }
  function paper(L, lines, top){
    const p = el('div','us-paper'); p.style.setProperty('--c',L.c); if(top) p.appendChild(el('p','us-top',top));
    lines.forEach((x,k) => { const n = el('p','',x); n.style.animationDelay = (.25+k*.55)+'s'; p.appendChild(n); });
    const z = el('p','sign','أحمد'); z.style.animationDelay = (.25+lines.length*.55)+'s'; p.appendChild(z); return p;
  }
  const when = t => { const d = new Date(Date.parse(t) + 3*36e5), k = today() - Math.floor(d/864e5), h = d.getUTCHours(); return (k===0 ? 'اليوم' : k===1 ? 'البارحة' : d.getUTCDate()+'/'+(d.getUTCMonth()+1))+' '+((h%12)||12)+':'+String(d.getUTCMinutes()).padStart(2,'0')+(h<12?' ص':' م'); };
  const clk = t => when(new Date(t).toISOString()).split(' ').slice(-2).join(' '), dayOf = t => Math.floor((t + 3*36e5)/864e5);
  /* المحادثة: القديم فوق والجديد جوه، كلام أحمد بصفحة وكلامها بصفحة */
  let nowNew = new Set(); // اللي جان جديد من انفتحت المحادثة، يبقى فوقه خط «جديد»
  const setKey = k => { openKey = k; nowNew = new Set(fresh(k).map(r => r.id)); };
  function thread(k){ const w = el('div','msgs'); w.id = 'us-reps'; w.setAttribute('role','log'); fill(w, k); return w; }
  function fill(w, k){
    const l = [...of(k).map(r => ({t:Date.parse(r.at), v:r.body, n:nowNew.has(r.id)})), ...notesOf(k).map(x => ({t:x.at, v:x.v, me:true, id:x.id}))].sort((a,b) => a.t-b.t).slice(-40); let d = null, m = false; w.textContent = '';
    l.forEach(x => { if(dayOf(x.t) !== d){ d = dayOf(x.t); w.appendChild(el('p','day', when(new Date(x.t).toISOString()).split(' ')[0])); } if(x.n && !m){ m = true; w.appendChild(el('p','nwl','جديد')); }
      const b = el('div','bub'+(x.me ? ' me' : '')); b.append(el('span','',x.v), el('small','', clk(x.t)+(!x.me ? '' : SIM ? '، معاينة' : pending(x.id) ? '، تنتظر النت' : acts.some(e => e.id === x.id) ? '، أحمد قراها ✓' : '، وصلت'))); w.appendChild(b); });
  }

  /* تعليق عذراء على الظرف: ينحفظ عدها، ويوصل لأحمد، ورده يطلع بنفس الظرف */
  const tryNotes = {}, NOTES = 'a30-notes';
  const notesOf = k => (PREVIEW||OWNER ? tryNotes : usStore.get(NOTES, {}))[k] || [];
  function keepNote(k, x){ const all = PREVIEW||OWNER ? tryNotes : usStore.get(NOTES, {}); all[k] = [x, ...(all[k]||[])].slice(0, 20); if(!(PREVIEW||OWNER)) usStore.set(NOTES, all); }
  function noteBox(L, s){
    const w = el('section','us-note-box'), D = 'a30-nd-'+L.key, id = 'nt-'+L.key; w.style.setProperty('--c', L.c);
    const h = el('label','us-nh','كلامج ويا أحمد'), t = el('textarea','inp'), b = el('button','gbtn','دزي'), list = thread(L.key);
    h.htmlFor = t.id = id; t.rows = 2; t.maxLength = 800; t.placeholder = 'اكتبي لأحمد…'; t.value = usStore.get(D, ''); t.oninput = () => usStore.set(D, t.value); b.type = 'button';
    const draw = () => fill(list, L.key);
    b.onclick = async () => { const v = t.value.trim(); if(!v){ toast('اكتبي التعليق أول'); t.focus(); return; }
      b.disabled = t.disabled = true; b.textContent = 'ديوصل…';
      const at = Date.now(), r = await send('note', L.key, v); keepNote(L.key, {id:r.id, v, at});
      try{ localStorage.removeItem(D); }catch(e){} t.value = ''; b.disabled = t.disabled = false; b.textContent = 'دزي'; draw(); toast(SIM ? 'معاينة: هنا يوصلك تعليقها' : r.ok ? 'وصل تعليقج لأحمد' : 'انحفظ، ويوصل لأحمد أول ما يرجع النت'); };
    w.append(h, list, t, b); s.appendChild(w); return w;
  }

  /* من الإشعارات أو من يوصل رد جديد: المحادثة رأساً */
  function chatSheet(L){
    const s = openSheet('19/3', L.t), had = fresh(L.key).length; setKey(L.key); const w = noteBox(L, s), b = el('button','gbtn ghost','افتحي رسالة الظرف'); b.type = 'button'; b.onclick = () => { w.remove(); b.remove(); ready(L, s); }; s.appendChild(b);
    if(had) sparkle(w); markSeen(of(L.key)); const c = s.closest('.card'), m = w.querySelector('.msgs').lastElementChild; if(c && m) c.scrollTop = Math.max(0, m.getBoundingClientRect().bottom - c.getBoundingClientRect().top - c.clientHeight*.55);
  }
  function letter(L){
    if(fresh(L.key).length) return chatSheet(L);
    const s = openSheet('رسالة من أحمد', L.t), o = el('button','us-seal'); setKey(L.key);
    o.type='button'; o.style.setProperty('--c',L.c); o.innerHTML = ENV(L.c); o.appendChild(el('span','hint','دوسي على الظرف حتى ينفتح')); s.appendChild(o);
    o.onclick = () => { o.remove(); ready(L, s); };
  }
  function ready(L, s){
    const n = pick(L), p = paper(L, L.m[n]); s.appendChild(p); sparkle(p);
    noteBox(L, s); markSeen(of(L.key));
    if(Date.now() - (sentAt[L.key]||0) > 6e5){ sentAt[L.key] = Date.now(); send('letter', L.key, String(n+1)); }
    if(PREVIEW && !tryRep[L.key]) tryRep[L.key] = setTimeout(() => got([{id:uuid(), ref:L.key, at:new Date().toISOString(), body:'معاينة: هنا يطلع الكلام اللي تكتبه إنت من صفحتك.'}, ...reps]), 6000);
  }

  let wantOpen = location.hash === '#rep'; const hashOpen = /^#(box|dawn|ask|news)$/.test(location.hash) ? location.hash.slice(1) : ''; if(wantOpen || hashOpen) history.replaceState(null,'',location.pathname+location.search); // جاية من الإشعار

  /* ردود أحمد: تنجلب من تفتح التطبيق وكل دقيقة وهو مفتوح */
  function got(list){
    const had = new Set(reps.map(r => r.id)), add = list.filter(r => !had.has(r.id)); reps = list; if(!PREVIEW) usStore.set('a30-rep', reps);
    const w = $('us-reps'); if(w && sheet.classList.contains('on')){ const now = add.filter(r => r.ref === openKey || (openKey === 'miss' && r.ref === 'heart')); now.forEach(r => nowNew.add(r.id)); fill(w, openKey); if(now.length){ markSeen(now); if(document.activeElement.tagName !== 'TEXTAREA') w.lastElementChild.scrollIntoView({behavior:'smooth', block:'nearest'}); } }
    paintEnvs(); const w1 = wantOpen && !sheet.classList.contains('on') && items().find(x => x.rep && x.un); if(w1){ wantOpen = false; openRow(w1.g); } else if(wantOpen && !sheet.classList.contains('on')){ wantOpen = false; $('news').scrollIntoView({block:'center'}); }
  }
  async function pull(){ if(SIM || document.hidden || !(usStore.get('a30-let', null) || usStore.get('a30-miss', 0) || usStore.get('a30-ans', null))) return; const r = await usCall({a:'replies', device:dev}); if(r.status === 200){ acts = r.data.seen || []; usStore.set('a30-acts', acts); got(r.data.replies); } }
  document.addEventListener('visibilitychange', pull); addEventListener('online', pull); let tick = 0; setInterval(() => { if(++tick % 4 === 0 || Date.now() - last < 6e5) pull(); }, 15000); // أسرع بعد ما تدوس اشتاقيتلك
  paintEnvs(); pull();

  /* من إشعار الساعة 8 ينفتح السؤال، ومن إشعار الساعة 9 صندوق اليوم، ومن إشعار الفجر مفاجأة الفجر */
  function openNow(what){ if(document.querySelector('.dw')) return; if(sheet.classList.contains('on')) $('close').click();
    setTimeout(() => { if(what === 'news') $('news').scrollIntoView({block:'start'}); else if(what === 'dawn'){ const x = dawnNow(); if(x) openDawn(x, dawnBtn); } else if(what === 'ask'){ paint(); $('ask').scrollIntoView({block:'center'}); $('ask').click(); } else { const n = Math.min(TOTAL, dayIndex()); if(n >= 1) openDay(n); } }, 350); }
  if(hashOpen) document.readyState === 'complete' ? openNow(hashOpen) : addEventListener('load', () => openNow(hashOpen));

  /* إشعار 19/3 على تلفون عذراء */
  const nt = $('nt'), canPush = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const key = s => Uint8Array.from(atob((s+'='.repeat((4-s.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0));
  const ready1 = () => Promise.race([navigator.serviceWorker.ready, new Promise((_,n) => setTimeout(() => n(new Error('sw')), 10000))]);
  async function herOn(reg, sub){ return (await usCall({a:'her_on', device:dev, sub:sub.toJSON()})).status === 200; }
  if(PREVIEW) nt.hidden = false;
  else if(!SIM && canPush){
    navigator.serviceWorker.addEventListener('message', async e => { const m = /^a30-open:(box|dawn|ask|news|rep)$/.exec(e.data);
      if(m && window.a30Fresh && await a30Fresh(m[1])) return; // أكو نسخة أجدد: ينفتح التطبيق من جديد على نفس الشي
      if(m && m[1] !== 'rep'){ pull(); return openNow(m[1]); } if(m) wantOpen = true; if(m || e.data === 'a30-new') pull(); });
    if(Notification.permission === 'default') nt.hidden = false;
    else if(Notification.permission === 'granted') ready1().then(async r => { const s = await r.pushManager.getSubscription(); nt.hidden = !!s && await herOn(r, s); }).catch(() => {});
  }
  $('nt-b').onclick = async () => { if(PREVIEW) return toast('معاينة: هنا يسألها التلفون، وتدوس سماح');
    const b = $('nt-b'); b.disabled = true; b.textContent = 'لحظة…';
    try{ const p = await Notification.requestPermission(); if(p !== 'granted'){ if(p === 'denied'){ nt.hidden = true; toast('الإشعارات مطفية. تكدرين تشغليها من إعدادات التلفون'); } return; }
      const r = await ready1(), v = await usCall({a:'vapid'}); if(v.status !== 200) throw 0;
      const s = await r.pushManager.getSubscription() || await r.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:key(v.data.vapid)});
      if(!await herOn(r, s)) throw 0; nt.hidden = true; toast('اشتغلت ❤ هسه يوصلج 19/3 تجربة'); }
    catch(e){ toast('ما اشتغلت، جربي مرة ثانية'); } finally{ b.disabled = false; b.textContent = 'شغّلي الإشعارات'; } };

  /* الختام: كم مرة اشتاقت + الدفتر */
  const fin = R.finale; R.finale = (d, s, i) => { fin(d, s, i); const n = usStore.get('a30-miss',0), nx = s.querySelector('#nx');
    if(n) nx.before(el('p','line','بهالثلاثين يوم دستي «اشتاقيتلك» '+(n===1?'مرة وحدة':n===2?'مرتين':n<11?n+' مرات':n+' مرة')+' ❤'));
    if(Object.keys(ans()).length){ const b = el('button','gbtn','دفتر أجوبتج'); b.type='button'; b.onclick = book; nx.before(b); } };

  let lastN = -1; setInterval(() => { const n = opened(); if(n !== lastN){ lastN = n; paint(); } news(); }, 1000);
  paint(); flush();
})();
