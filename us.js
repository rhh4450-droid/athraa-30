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
  if(OWNER){ missBtn.querySelector('b').textContent = 'من عذراء'; missBtn.setAttribute('aria-label','من عذراء، صفحة أحمد'); missBtn.onclick = () => location.href = 'owner.html';
    const tk = usStore.get('a30-owner', null); let was = null;
    const look = async () => { if(document.hidden) return; const r = await usCall({a:'inbox', token:tk}); if(r.status!==200) return;
      const R = usRead.ids(r.data.events), n = r.data.events.filter(e => !R.has(e.id)).length, old = missBtn.querySelector('.mdot'); if(old) old.remove(); if(n) missBtn.appendChild(el('i','mdot', n>99?'99+':String(n)));
      $('rep').hidden = !n; $('rep-t').textContent = n===1 ? 'شي واحد من عذراء ما مقروء' : n+' من عذراء ما مقروءة'; $('rep').onclick = () => location.href = 'owner.html';
      if(was !== null && n > was) ring(); was = n; usBadge(n); };
    look(); setInterval(look, 60000); document.addEventListener('visibilitychange', look); if('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if(e.data === 'a30-new') look(); });
  } else missBtn.onclick = async () => {
    hearts(); missBtn.animate && missBtn.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(.97)'},{transform:'scale(1)'}],{duration:520});
    const now = Date.now(); if(now - last < 4000) return; last = now;
    if(!PREVIEW) usStore.set('a30-miss', usStore.get('a30-miss', 0) + 1);
    const r = await send('miss'), T = $('toast'); T.classList.add('up'); setTimeout(()=>T.classList.remove('up'),2600); toast(PREVIEW ? 'معاينة: هنا يوصلك إشعار' : r.ok ? 'وصل لأحمد إنچ مشتاقة ❤' : 'انحفظت، وتوصل لأحمد أول ما يرجع النت ❤');
    if(PREVIEW && !tryRep.heart) tryRep.heart = setTimeout(() => got([{id:uuid(), ref:'heart', at:new Date().toISOString(), body:'معاينة: هنا يطلع ردك على اشتاقيتلك.'}, ...reps]), 5000);
  };

  /* 2) سؤال الليلة */
  const total = US.questions.length, ans = () => usStore.get(PREVIEW||OWNER ? 'a30-ans-try' : 'a30-ans', {});
  // السؤال الجديد ينفتح الساعة 8 بالليل، قبل المربع بساعة
  const askDay = () => Math.floor((Date.now() + (3-US.askHour)*36e5 - Date.parse(START+'T00:00:00Z'))/864e5) + 1;
  const opened = () => PREVIEW ? total : Math.max(0, Math.min(total, askDay() - US.firstDay + 1));
  let showing = 0;
  function paint(){
    const n = opened(), A = ans(), q = $('ask'); q.hidden = !n; if(!n) return;
    const un = []; for(let i=1;i<=n;i++) if(!A[i]) un.push(i);
    showing = un.length ? un[un.length-1] : 0;
    $('ask-t').textContent = !un.length ? 'أجوبتچ لأحمد' : showing===n && n<total ? 'سؤال الليلة' : 'سؤال من أحمد';
    $('ask-s').textContent = un.length ? US.questions[showing-1] : n<total ? 'جاوبتي على كلهن، والسؤال الجاي الساعة 8 بالليل' : 'كملتي كل الأسئلة، وهذا دفترچ';
    q.classList.toggle('new', !!un.length); inline();
  }
  /* مكان الجواب مفتوح جوّا السؤال بالصفحة الأولى */
  const askW = $('ask-w'), askI = $('ask-i'), askB = $('ask-b'); let inQ = 0, busy = false;
  function inline(){
    if(busy) return; askW.hidden = !showing; $('ask').classList.toggle('open', !!showing);
    if(showing && showing !== inQ && (!inQ || document.activeElement !== askI)){ inQ = showing; askI.value = usStore.get('a30-draft-'+inQ, ''); }
    if(showing) $('ask-s').textContent = US.questions[inQ-1];
  }
  askI.oninput = () => usStore.set('a30-draft-'+inQ, askI.value);
  askI.onblur = () => setTimeout(inline, 300);
  askB.onclick = async () => { const v = askI.value.trim(), i = inQ; if(!v){ toast('اكتبي الجواب أول'); askI.focus(); return; }
    busy = true; askB.disabled = askI.disabled = true; askB.textContent = 'ديوصل…'; const r = await saveAns(i, v);
    busy = false; askB.disabled = askI.disabled = false; askB.textContent = 'دزيه لأحمد'; inQ = 0; askI.value = ''; paint();
    toast(SIM ? 'معاينة: هنا يوصلك جوابها' : r.ok ? 'وصل جوابچ لأحمد' : 'انحفظ، ويوصل لأحمد أول ما يرجع النت'); };
  async function saveAns(i, v){ const r = await send('answer','q'+i,v), B = ans(); B[i] = {v, id:r.id}; usStore.set(PREVIEW||OWNER ? 'a30-ans-try' : 'a30-ans', B); try{ localStorage.removeItem('a30-draft-'+i); }catch(e){} return r; }

  /* جواب مربع «سؤال» باليوم 5 */
  // كل مفاجأة تفتحها يوصل خبرها لأحمد. نفس الشي مرة وحدة كل 10 دقايق
  const openAt = {};
  window.usOpen = ref => { if(Date.now() - (openAt[ref]||0) < 6e5) return; openAt[ref] = Date.now(); send('open', ref); };
  window.usBox = async (day, v, b) => { b.disabled = true; const r = await send('answer', 'd'+day, v); b.disabled = false;
    if(!SIM) usStore.set('a30-box', {...usStore.get('a30-box', {}), [day]:v}); toast(SIM ? 'معاينة: هنا يوصلك جوابها' : r.ok ? 'وصل جوابچ لأحمد' : 'انحفظ، ويوصل لأحمد أول ما يرجع النت'); };

  function askOne(i){
    const A = ans(), s = openSheet('سؤال '+i+' من '+total, 'أحمد يسألچ');
    s.appendChild(el('p','line',US.questions[i-1]));
    if(A[i]) return done(s, i);
    const t = el('textarea','inp'); t.rows = 4; t.maxLength = 800; t.placeholder = 'اكتبي جوابچ هنا…'; t.setAttribute('aria-label','جوابچ'); t.value = usStore.get('a30-draft-'+i,''); t.oninput = () => { usStore.set('a30-draft-'+i, t.value); if(inQ === i) askI.value = t.value; };
    const b = el('button','gbtn','دزيه لأحمد'); b.type='button'; s.append(t, b, el('p','hint us-note','جوابچ يوصل لأحمد بس، ومحد غيره يقراه'));
    b.onclick = async () => { const v = t.value.trim(); if(!v){ toast('اكتبي الجواب أول'); t.focus(); return; }
      const g = s.dataset.gen; b.disabled = true; b.textContent = 'ديوصل…';
      await saveAns(i, v); if(inQ === i){ inQ = 0; askI.value = ''; }
      paint(); if(!alive(s,g)) return; s.innerHTML=''; s.appendChild(el('p','line',US.questions[i-1])); done(s,i); sparkle(s); };
  }
  function done(s, i){
    const a = ans()[i]; s.appendChild(el('div','us-ans',a.v));
    s.appendChild(el('p','hint us-note', SIM ? 'معاينة: ما اندز شي' : pending(a.id) ? 'محفوظ، ويوصل لأحمد أول ما يرجع النت' : 'وصل لأحمد ❤'));
    const b = el('button','gbtn ghost','دفتر أجوبتچ'); b.type='button'; b.onclick = book; s.appendChild(b);
  }
  function book(){
    const A = ans(), n = opened(), s = openSheet('من عذراء إلى أحمد','دفتر أجوبتچ'), w = el('div','us-book');
    for(let i=1;i<=n;i++){ const c = el('div','us-pg'); c.appendChild(el('p','q',US.questions[i-1])); if(A[i]) c.appendChild(el('p','a',A[i].v)); else { const b = el('button','gbtn ghost','جاوبي عليه'); b.type='button'; b.onclick = () => askOne(i); c.appendChild(b); } w.appendChild(c); }
    s.appendChild(w);
  }
  $('ask').onclick = () => showing ? askOne(showing) : book();

  /* 3) افتحيه إذا… */
  const ENV = c => '<svg viewBox="0 0 64 46" aria-hidden="true"><rect x="1.5" y="1.5" width="61" height="43" rx="6" fill="#fff3dc"/><path d="M2.5 42.5 25 22h14l22.500 20.500" fill="#f6e2bd"/><path d="M3 4.500 32 28 61 4.500Q59 1.500 56 1.500H8Q5 1.500 3 4.500z" fill="#ffe9c4" stroke="#e2c28a"/><path d="M32 33s-8.500-5.200-8.500-10.600a4.500 4.500 0 0 1 8.500-2.200 4.500 4.500 0 0 1 8.500 2.200C40.500 27.800 32 33 32 33z" fill="'+c+'"/></svg>';
  const sentAt = {}, envs = {}, SEEN = 'a30-rep-seen', today = () => Math.floor((Date.now() + 3*36e5)/864e5);
  let reps = PREVIEW ? [] : usStore.get('a30-rep', []), trySeen = [], openKey = '';
  const seen = () => PREVIEW ? trySeen : usStore.get(SEEN, []);
  const HEART = {key:'heart', c:'#ff2d62'}; // ردوده على زر اشتاقيتلك، وتنحفظ وية ظرف الشوق
  const of = k => reps.filter(r => r.ref === k || (k === 'miss' && r.ref === 'heart')), fresh = k => of(k).filter(r => !seen().includes(r.id));
  function markSeen(l){ if(!PREVIEW) l.filter(r => !seen().includes(r.id)).forEach(r => send('open', 'reply', r.id)); // أحمد يعرف إنها قرت رده
    const s = [...new Set([...seen(), ...l.map(r => r.id)])].slice(-200); if(PREVIEW) trySeen = s; else usStore.set(SEEN, s); paintEnvs(); }

  US.letters.forEach(L => { const b = el('button','us-env'); b.type='button'; b.style.setProperty('--c',L.c); b.innerHTML = ENV(L.c); b.appendChild(el('b','',L.t)); const n = el('i','us-new','رد جديد'); n.hidden = true; b.appendChild(n); b.onclick = () => letter(L); envs[L.key] = {b, n}; $('envs').appendChild(b); });
  function heartReply(){ const f = fresh('heart'), s = openSheet('19/3','اشتاقيتيله'), w = el('div','us-reps'); openKey = 'heart'; w.id = 'us-reps'; s.appendChild(w); f.forEach(r => w.appendChild(repPaper(HEART, r))); sparkle(w); markSeen(f); }
  function paintEnvs(){ US.letters.forEach(L => { const f = fresh(L.key).length > 0; envs[L.key].n.hidden = !f; envs[L.key].b.classList.toggle('new', f); }); news(); }

  /* إشعاراتها: كل شي وصلها، جديد لو مقروء. الجديد يبقى جديد لحد ما تفتحه */
  const nOpen = PREVIEW ? [] : null; let nSig = '', nKnown = null, nLive = null; const nCame = new Set();
  const nRead = () => nOpen || usStore.get('a30-nread', []);
  function nMark(id){ if(nRead().includes(id)) return; if(nOpen) nOpen.push(id); else usStore.set('a30-nread', [...nRead(), id].slice(-300)); }
  const day0 = Date.parse(START+'T00:00:00Z'); if(!PREVIEW) setTimeout(() => { if(!acts.length){ acts = usStore.get('a30-acts', []); news(); } }, 0);
  let acts = []; // شنو شاف أحمد من اللي دزته
  const ACT = e => e.kind === 'miss' ? 'أحمد شاف «اشتاقيتلك»' : e.kind === 'answer' ? 'أحمد قرا جوابچ' : 'أحمد قرا تعليقچ بظرف «'+((US.letters.find(x => x.key === e.ref)||{}).t||'')+'»';
  const actOpen = e => { nMark('s'+e.id); if(e.kind === 'note'){ const L = US.letters.find(x => x.key === e.ref); if(L) return letter(L); } if(e.kind === 'answer') return book(); toast(ACT(e)+' ❤'); news(); };
  function items(){
    const l = reps.map(r => { const L = US.letters.find(x => x.key === r.ref); return (L || r.ref === 'heart') && {id:r.id, t:L ? 'أحمد رد عليچ بظرف «'+L.t+'»' : 'أحمد رد على «اشتاقيتلك»', at:Date.parse(r.at), un:!seen().includes(r.id), rep:true,
      open:() => L ? letter(L) : fresh('heart').length ? heartReply() : oldHeart(r)}; }).filter(Boolean);
    acts.forEach(e => l.push({id:'s'+e.id, t:ACT(e), at:Date.parse(e.at), un:!nRead().includes('s'+e.id), act:true, open:() => actOpen(e)}));
    const q = Math.min(total, Math.max(0, askDay() - US.firstDay + 1)); if(q) l.push({id:'q'+q, t:q < total ? 'سؤال الليلة انفتح' : 'سؤال من أحمد', at:day0 + (US.firstDay - 2 + q)*864e5 + (US.askHour-3)*36e5, un:!ans()[q] && !nRead().includes('q'+q), open:() => { nMark('q'+q); if(ans()[q]) return askOne(q); $('ask').scrollIntoView({behavior:'smooth', block:'center'}); askI.focus({preventScroll:true}); news(); }});
    const b = Math.min(TOTAL, dayIndex()); if(b >= 1) l.push({id:'b'+b, t:'مربع يوم '+b+' انفتح', at:day0 + (b-1)*864e5 + (OPEN_HOUR-3)*36e5, un:!window.usSeen(b), open:() => openDay(b)});
    const w = DAWNS.filter(x => Date.now() >= x.at).pop(); if(w) l.push({id:w.key, t:'مفاجأة الفجر انفتحت', at:w.at, un:!window.usSeen(w.key), open:() => openDawn(w, dawnBtn)});
    return l.sort((a,b) => b.at - a.at);
  }
  function oldHeart(r){ const s = openSheet('رد من أحمد','اشتاقيتيله'), w = el('div','us-reps'); openKey = 'heart'; w.id = 'us-reps'; w.appendChild(repPaper(HEART, r)); s.appendChild(w); }
  function row(x){
    const b = el('button','nw'+(x.un ? ' new' : '')+(x.un && nCame.has(x.id) ? ' in' : '')), m = el('span'); b.type = 'button'; m.append(el('b','',x.t), el('small','',when(new Date(x.at).toISOString())+(x.un ? '، دوسي حتى تفتحيه' : ''))); b.append(m, el('span','chip '+(x.un ? 'n' : 'r'), x.un ? 'جديد' : 'مقروء ✓'));
    b.onclick = () => { if(!x.un) return x.open(); if(b.classList.contains('go')) return; b.classList.add('go'); nCame.delete(x.id); setTimeout(() => { x.open(); news(); }, 340); }; return b;
  }
  function news(){
    if(OWNER) return; const l = items(), un = l.filter(x => x.un), rd = l.filter(x => !x.un).slice(0, 8);
    if(nKnown){ const add = un.filter(x => !nKnown.has(x.id)); if(add.length){ add.forEach(x => nCame.add(x.id)); nLive = add[0].id; nSig = ''; if(sheet.classList.contains('on')) toast('جديد: '+add[0].t); setTimeout(ring, 30); } }
    nKnown = new Set([...(nKnown||[]), ...l.map(x => x.id)]);
    const top = un.find(x => x.id === nLive) || un.find(x => x.rep || x.act); $('rep').hidden = !top; if(top){ $('rep-t').textContent = top.t; $('rep').onclick = () => { nLive = null; top.open(); news(); }; }
    const sig = today()+'|'+l.map(x => x.id+(x.un ? 1 : 0)).join(); if(sig === nSig) return; nSig = sig;
    $('news').hidden = !l.length; $('news-n').textContent = un.length ? (un.length === 1 ? 'وحدة ما مقروءة' : un.length === 2 ? 'ثنين ما مقروءة' : un.length+' ما مقروءة') : 'كلها مقروءة ✓';
    $('news-l').replaceChildren(...un.map(row)); $('news-r').replaceChildren(...rd.map(row)); $('news-o').hidden = !rd.length; nLabel(rd.length); if(!PREVIEW) usBadge(un.length);
  }
  function nLabel(n){ $('news-o').textContent = $('news-r').hidden ? 'شوفي المقروءة ('+n+')' : 'ضمّي المقروءة'; $('news-o').setAttribute('aria-expanded', String(!$('news-r').hidden)); }
  $('news-o').onclick = () => { $('news-r').hidden = !$('news-r').hidden; nLabel($('news-r').children.length); };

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
  const repPaper = (L, r) => { const p = paper(L, r.body.split('\n').filter(x => x.trim()), 'رد أحمد، '+when(r.at)), n = !seen().includes(r.id); p.firstChild.prepend(el('span','chip '+(n ? 'n' : 'r'), n ? 'جديد' : 'مقروء ✓')); return p; };

  /* تعليق عذراء على الظرف: ينحفظ عدها، ويوصل لأحمد، ورده يطلع بنفس الظرف */
  const tryNotes = {}, NOTES = 'a30-notes';
  const notesOf = k => (PREVIEW||OWNER ? tryNotes : usStore.get(NOTES, {}))[k] || [];
  function keepNote(k, x){ const all = PREVIEW||OWNER ? tryNotes : usStore.get(NOTES, {}); all[k] = [x, ...(all[k]||[])].slice(0, 20); if(!(PREVIEW||OWNER)) usStore.set(NOTES, all); }
  function noteBox(L, s){
    const w = el('section','us-note-box'), D = 'a30-nd-'+L.key, id = 'nt-'+L.key; w.style.setProperty('--c', L.c);
    const h = el('label','us-nh','تعليقچ لأحمد'), t = el('textarea','inp'), b = el('button','gbtn','دزي التعليق'), list = el('div','us-notes');
    h.htmlFor = t.id = id; t.rows = 3; t.maxLength = 800; t.placeholder = 'اكتبي اللي بخاطرچ…'; t.value = usStore.get(D, ''); t.oninput = () => usStore.set(D, t.value); b.type = 'button'; list.setAttribute('aria-live','polite');
    const draw = () => { list.textContent = ''; notesOf(L.key).slice(0,5).forEach(x => { const c = el('div','us-mine'); c.appendChild(el('small','', 'تعليقچ، '+when(new Date(x.at).toISOString()))); c.appendChild(el('p','',x.v)); c.appendChild(el('small','', SIM ? 'معاينة: ما اندز شي' : pending(x.id) ? 'محفوظ، ويوصل لأحمد أول ما يرجع النت' : 'وصل لأحمد')); list.appendChild(c); }); };
    b.onclick = async () => { const v = t.value.trim(); if(!v){ toast('اكتبي التعليق أول'); t.focus(); return; }
      b.disabled = t.disabled = true; b.textContent = 'ديوصل…';
      const at = Date.now(), r = await send('note', L.key, v); keepNote(L.key, {id:r.id, v, at});
      try{ localStorage.removeItem(D); }catch(e){} t.value = ''; b.disabled = t.disabled = false; b.textContent = 'دزي التعليق'; draw(); toast(SIM ? 'معاينة: هنا يوصلك تعليقها' : r.ok ? 'وصل تعليقچ لأحمد' : 'انحفظ، ويوصل لأحمد أول ما يرجع النت'); };
    w.append(h, t, b, list); draw(); s.appendChild(w); return w;
  }

  function letter(L){
    const f = fresh(L.key), s = openSheet(f.length ? '19/3' : 'رسالة من أحمد', L.t), o = el('button','us-seal'); openKey = L.key;
    o.type='button'; o.style.setProperty('--c',L.c); o.innerHTML = ENV(L.c); o.appendChild(el('span','hint', f.length ? 'دوسي على الظرف حتى تقرين رده' : 'دوسي على الظرف حتى ينفتح')); s.appendChild(o);
    o.onclick = () => {
      if(!f.length){ o.remove(); return ready(L, s); }
      const w = el('div','us-reps'); f.forEach(r => w.appendChild(repPaper(L, r))); o.replaceWith(w); sparkle(w); markSeen(f);
      const b = el('button','gbtn ghost','رسالة الظرف'); b.type='button'; const c = noteBox(L, s); b.onclick = () => { b.remove(); w.remove(); c.remove(); ready(L, s); }; s.appendChild(b);
    };
  }
  function ready(L, s){
    const n = pick(L), p = paper(L, L.m[n]); s.appendChild(p); sparkle(p);
    const w = el('div','us-reps'); w.id = 'us-reps'; of(L.key).slice(0,5).forEach(r => w.appendChild(repPaper(L, r))); s.appendChild(w); noteBox(L, s); markSeen(of(L.key));
    if(Date.now() - (sentAt[L.key]||0) > 6e5){ sentAt[L.key] = Date.now(); send('letter', L.key, String(n+1)); }
    if(PREVIEW && !tryRep[L.key]) tryRep[L.key] = setTimeout(() => got([{id:uuid(), ref:L.key, at:new Date().toISOString(), body:'معاينة: هنا يطلع الكلام اللي تكتبه إنت من صفحتك.'}, ...reps]), 6000);
  }

  let wantOpen = location.hash === '#rep'; const hashOpen = /^#(box|dawn|ask)$/.test(location.hash) ? location.hash.slice(1) : ''; if(wantOpen || hashOpen) history.replaceState(null,'',location.pathname+location.search); // جاية من الإشعار

  /* ردود أحمد: تنجلب من تفتح التطبيق وكل دقيقة وهو مفتوح */
  function got(list){
    const had = new Set(reps.map(r => r.id)), add = list.filter(r => !had.has(r.id)); reps = list; if(!PREVIEW) usStore.set('a30-rep', reps);
    const w = $('us-reps'), L = openKey === 'heart' ? HEART : US.letters.find(x => x.key === openKey);
    if(w && L && sheet.classList.contains('on')){ const now = add.filter(r => r.ref === openKey || (openKey === 'miss' && r.ref === 'heart')); now.slice().reverse().forEach(r => w.prepend(repPaper(L, r))); if(now.length){ markSeen(now); if(document.activeElement.tagName !== 'TEXTAREA') w.firstChild.scrollIntoView({behavior:'smooth', block:'nearest'}); } }
    paintEnvs(); const w1 = wantOpen && !sheet.classList.contains('on') && items().find(x => x.rep && x.un); if(w1){ wantOpen = false; w1.open(); } else if(wantOpen && !sheet.classList.contains('on')){ wantOpen = false; $('news').scrollIntoView({block:'center'}); }
  }
  async function pull(){ if(SIM || document.hidden || !(usStore.get('a30-let', null) || usStore.get('a30-miss', 0))) return; const r = await usCall({a:'replies', device:dev}); if(r.status === 200){ acts = r.data.seen || []; usStore.set('a30-acts', acts); got(r.data.replies); } }
  document.addEventListener('visibilitychange', pull); addEventListener('online', pull); let tick = 0; setInterval(() => { if(++tick % 4 === 0 || Date.now() - last < 6e5) pull(); }, 15000); // أسرع بعد ما تدوس اشتاقيتلك
  paintEnvs(); pull();

  /* من إشعار الساعة 8 ينفتح السؤال، ومن إشعار الساعة 9 صندوق اليوم، ومن إشعار الفجر مفاجأة الفجر */
  function openNow(what){ if(document.querySelector('.dw')) return; if(sheet.classList.contains('on')) $('close').click();
    setTimeout(() => { if(what === 'dawn'){ const x = dawnNow(); if(x) openDawn(x, dawnBtn); } else if(what === 'ask'){ paint(); $('ask').scrollIntoView({block:'center'}); $('ask').click(); } else { const n = Math.min(TOTAL, dayIndex()); if(n >= 1) openDay(n); } }, 350); }
  if(hashOpen) document.readyState === 'complete' ? openNow(hashOpen) : addEventListener('load', () => openNow(hashOpen));

  /* إشعار 19/3 على تلفون عذراء */
  const nt = $('nt'), canPush = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const key = s => Uint8Array.from(atob((s+'='.repeat((4-s.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0));
  const ready1 = () => Promise.race([navigator.serviceWorker.ready, new Promise((_,n) => setTimeout(() => n(new Error('sw')), 10000))]);
  async function herOn(reg, sub){ return (await usCall({a:'her_on', device:dev, sub:sub.toJSON()})).status === 200; }
  if(PREVIEW) nt.hidden = false;
  else if(!SIM && canPush){
    navigator.serviceWorker.addEventListener('message', e => { if(/^a30-open:(box|dawn|ask)$/.test(e.data)) return openNow(e.data.slice(9)); if(e.data === 'a30-open:rep') wantOpen = true; if(e.data === 'a30-open:rep' || e.data === 'a30-new') pull(); });
    if(Notification.permission === 'default') nt.hidden = false;
    else if(Notification.permission === 'granted') ready1().then(async r => { const s = await r.pushManager.getSubscription(); nt.hidden = !!s && await herOn(r, s); }).catch(() => {});
  }
  $('nt-b').onclick = async () => { if(PREVIEW) return toast('معاينة: هنا يسألها التلفون، وتدوس سماح');
    const b = $('nt-b'); b.disabled = true; b.textContent = 'لحظة…';
    try{ const p = await Notification.requestPermission(); if(p !== 'granted'){ if(p === 'denied'){ nt.hidden = true; toast('الإشعارات مطفية. تكدرين تشغليها من إعدادات التلفون'); } return; }
      const r = await ready1(), v = await usCall({a:'vapid'}); if(v.status !== 200) throw 0;
      const s = await r.pushManager.getSubscription() || await r.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:key(v.data.vapid)});
      if(!await herOn(r, s)) throw 0; nt.hidden = true; toast('اشتغلت ❤ هسه يوصلچ 19/3 تجربة'); }
    catch(e){ toast('ما اشتغلت، جربي مرة ثانية'); } finally{ b.disabled = false; b.textContent = 'شغّلي الإشعارات'; } };

  /* الختام: كم مرة اشتاقت + الدفتر */
  const fin = R.finale; R.finale = (d, s, i) => { fin(d, s, i); const n = usStore.get('a30-miss',0), nx = s.querySelector('#nx');
    if(n) nx.before(el('p','line','بهالثلاثين يوم دستي «اشتاقيتلك» '+(n===1?'مرة وحدة':n===2?'مرتين':n<11?n+' مرات':n+' مرة')+' ❤'));
    if(Object.keys(ans()).length){ const b = el('button','gbtn','دفتر أجوبتچ'); b.type='button'; b.onclick = book; nx.before(b); } };

  let lastN = -1; setInterval(() => { const n = opened(); if(n !== lastN){ lastN = n; paint(); } news(); }, 1000);
  paint(); flush();
})();
