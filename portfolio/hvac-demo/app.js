/* Screens for the HVAC follow-up demo. All business logic lives in engine.js. */
{
  const F = window.FollowUp, SEED = window.DEMO_SEED;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const VIEWS = ['overview', 'past', 'messages', 'steps', 'connect'];
  const STATUS = { following: 'In follow-up', replied: 'Replied', booked: 'Booked', optedout: 'Opted out', closed: 'Closed, no reply' };
  const STAGE = { none: 'Not texted yet', sent: 'Texted', offered: 'Picking a time', booked: 'Booked', replied: 'Replied', optedout: 'Opted out' };
  const COLORS = ['#0f4c5c', '#e2621b', '#6b4fbb', '#18794a', '#b4497a', '#2f6fd6', '#8a6a12'];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let st, timer = null, anim = null, openRef = null, msgFilter = 'all', draftSeq = null, tourStep = 0, tourOn = true;
  let lastHero = null;

  const name = (c) => c.first + ' ' + c.last;
  const short = (c) => c.first + ' ' + c.last[0] + '.';
  const initials = (c) => c.first[0] + c.last[0];
  const color = (id) => COLORS[[...id].reduce((a, ch) => a + ch.charCodeAt(0), 0) % COLORS.length];
  const visible = () => st.estimates.filter((e) => e.createdAt <= st.now);
  const kind = (s) => (s.channel === 'sms' ? 'Text' : s.channel === 'email' ? 'Email' : 'Call reminder');

  function save() { window.claude?.hot?.snapshot?.(() => ({ st, tourStep, tourOn })); }

  /* ---------- routing ---------- */
  function route() {
    const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
    VIEWS.forEach((x) => $('v-' + x).classList.toggle('on', x === v));
    document.querySelectorAll('#tabs a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + v));
  }
  function go(v) { if (location.hash !== '#' + v) location.hash = v; else route(); }

  /* ---------- drawing ---------- */
  function draw() {
    $('now').textContent = F.fmt(st.now);
    drawStats(); drawBoard(); drawTasks(); drawFeed(); drawAct(); drawPast(); drawMessages();
    if (!draftSeq) drawSteps();
    if (openRef) drawDrawer();
    drawTour();
    save();
  }

  function drawStats() {
    const m = F.metrics(st);
    const tune = m.rBooked * st.campaign.tuneUpValue;
    const hero = m.bookedValue + tune;
    const parts = [m.booked + (m.booked === 1 ? ' install' : ' installs'), m.rBooked + (m.rBooked === 1 ? ' tune-up' : ' tune-ups')];
    $('stats').innerHTML =
      '<div class="stat hero' + (lastHero !== null && hero !== lastHero ? ' bump' : '') + '"><b>' + F.money(hero) + '</b><span>work booked from automatic follow-up</span><br><em class="chip" style="font-style:normal">' + parts.join(' · ') + '</em></div>' +
      '<div class="stat"><b>' + m.open + '</b><span>estimates in follow-up, ' + F.money(m.openValue) + '</span></div>' +
      '<div class="stat"><b>' + m.tasksOpen + '</b><span>waiting on the office</span></div>' +
      '<div class="stat"><b>' + (m.texts + m.emails) + '</b><span>texts and emails sent, none typed by staff</span></div>';
    lastHero = hero;
  }

  function card(e) {
    const steps = st.sequence.map((s, i) => '<i class="' + (i < e.step ? 'd' : (i === e.step && e.status === 'following') ? 'n' : '') + '"></i>').join('');
    let nx = '';
    if (e.status === 'following' && e.nextAt) nx = 'Next: <b>' + kind(st.sequence[e.step]).toLowerCase() + '</b>, ' + esc(F.fmt(e.nextAt));
    else if (e.status === 'replied') nx = '<b>Replied</b>, office to answer';
    else if (e.status === 'booked') nx = '<b>Booked</b> ' + esc(F.fmtDay(st.bookings.find((b) => b.ref === e.id).at));
    else if (e.status === 'optedout') nx = 'Texted STOP, never contacted again';
    else nx = 'No reply after 21 days, file closed';
    return '<button type="button" class="card' + (e.id === flashId ? ' flash' : '') + '" data-open="' + e.id + '"><div class="nm">' + esc(name(e)) + '<span>' + F.money(e.amount) + '</span></div>' +
      '<div class="jb">' + esc(e.job) + ' · ' + esc(e.tech) + '</div><div class="prog" aria-hidden="true">' + steps + '</div><div class="nx">' + nx + '</div></button>';
  }
  let flashId = null;
  function drawBoard() {
    const list = visible().sort((a, b) => b.createdAt - a.createdAt);
    const lanes = [['following', 'In follow-up', (e) => e.status === 'following'], ['replied', 'Replied', (e) => e.status === 'replied'],
      ['booked', 'Booked', (e) => e.status === 'booked'], ['closed', 'Closed', (e) => e.status === 'closed' || e.status === 'optedout']];
    $('board').innerHTML = lanes.map(([k, label, fn]) => {
      const items = list.filter(fn);
      return '<div class="lane ' + k + '"><h3>' + label + '<em>' + items.length + '</em></h3>' + (items.map(card).join('') || '<p class="empty">None yet</p>') + '</div>';
    }).join('');
  }

  function drawTasks() {
    const open = st.tasks.filter((t) => !t.done).sort((a, b) => b.at - a.at);
    $('tasks').innerHTML = open.length ? open.slice(0, 6).map((t) => {
      const c = F.contact(st, t.ref);
      return '<div class="task"><div class="ic ' + t.type + '" aria-hidden="true">' + (t.type === 'call' ? '\u260E' : '\u2709') + '</div><p>' + esc(t.type === 'call' ? 'Call ' + name(c) + ' about their ' + F.vars(st, c.id).job : t.text) +
        '<small>' + esc(F.fmt(t.at)) + '</small></p><div class="row"><button type="button" data-open="' + esc(t.ref) + '">Open</button><button type="button" data-done="' + esc(t.id) + '" aria-label="Mark done">Done</button></div></div>';
    }).join('') + (open.length > 6 ? '<p class="muted">and ' + (open.length - 6) + ' more</p>' : '') : '<p class="empty">Nothing waiting. The follow-up is running on its own.</p>';
  }

  function bubble(m, opts) {
    const c = F.contact(st, m.ref);
    const cls = 'b ' + m.dir + (m.channel === 'email' ? ' email' : '');
    const who = opts && opts.who ? '<span class="who">' + esc(m.dir === 'in' ? name(c) : (m.channel === 'email' ? 'Email to ' : 'To ') + short(c)) + '</span>' : '';
    return '<div class="' + cls + '">' + who + (m.subject ? '<span class="subj">' + esc(m.subject) + '</span>' : '') + esc(m.body) + '<small>' + esc(F.fmtTime(m.at)) + '</small></div>';
  }
  function withDays(items) {
    let day = null, out = '';
    items.forEach((x) => { const d = F.startOfDay(x.at); if (d !== day) { day = d; out += '<div class="day">' + esc(F.fmtDay(d)) + '</div>'; } out += x.html; });
    return out;
  }
  let feedCount = -1;
  function drawFeed() {
    const ms = st.messages.slice(-28);
    if (st.messages.length === feedCount) return;
    feedCount = st.messages.length;
    $('feed').innerHTML = withDays(ms.map((m) => ({ at: m.at, html: bubble(m, { who: true }) })));
    $('feed').scrollTop = 1e6;
  }

  function drawAct() {
    const rows = F.activity(st, 14), max = Math.max(4, ...rows.map((r) => r.out + r.in));
    $('act').innerHTML = rows.map((r) => '<div title="' + esc(F.fmtDay(r.day) + ': ' + r.out + ' sent, ' + r.in + ' replies') + '"><i class="i" style="height:' + (r.in / max * 100) + '%"></i><i class="o" style="height:' + (r.out / max * 100) + '%"></i><small>' + new Date(r.day).getUTCDate() + '</small></div>').join('');
  }

  /* ---------- past customers ---------- */
  function drawPast() {
    const cp = st.campaign, m = F.metrics(st), locked = cp.status !== 'draft';
    [['r-months', cp.rules.monthsSince], ['r-age', cp.rules.minAge], ['r-cap', cp.dailyCap]].forEach(([id, v]) => {
      const el = $(id); if (document.activeElement !== el) el.value = v; el.disabled = locked;
    });
    $('start').hidden = locked;
    $('cpstat').textContent = cp.status === 'running' ? cp.queue.length + ' still to text. Next batch ' + F.fmt(cp.nextAt) + '.' : cp.status === 'done' ? 'Everyone on the list has been texted.' : 'Goes out at ' + cp.sendHour + ' AM, ' + cp.dailyCap + ' a day, so the phones never get swamped.';
    const matched = locked ? cp.sent + cp.queue.length : F.segment(st).length;
    const rows = [['Matched', matched], ['Texted', m.rSent], ['Replied', m.rReplies], ['Booked', m.rBooked]];
    $('funnel').innerHTML = rows.map(([l, n]) => '<div class="fr"><span>' + l + '</span><div class="tr"><i style="width:' + (matched ? n / matched * 100 : 0) + '%"></i></div><b>' + n + '</b></div>').join('');
    const sample = F.segment(st)[0] || st.customers.find((c) => c.outCount);
    if (sample) {
      const tpl = sample.equipmentAge >= cp.rules.minAge ? cp.agingTemplate : cp.template;
      $('cppreview').innerHTML = '<div class="b out"><span class="who">To ' + esc(short(sample)) + '</span>' + esc(F.render(tpl, F.vars(st, sample.id))) + '</div><div class="b in">Yes please</div><div class="b out">' + esc(F.render(st.texts.offerSlots, { slot1: 'Tue 9 AM', slot2: 'Tue 11 AM' })) + '</div>';
    }
    const order = { offered: 0, replied: 1, booked: 2, sent: 3, optedout: 4, none: 5 };
    const list = st.customers.slice().sort((a, b) => order[a.stage] - order[b.stage] || b.equipmentAge - a.equipmentAge);
    $('cust').innerHTML = list.map((c) => {
      const inSeg = !c.member && ((st.now - c.lastVisit) / (30.4 * F.DAY) >= cp.rules.monthsSince || c.equipmentAge >= cp.rules.minAge);
      const label = c.member ? 'Member, skipped' : (!inSeg && c.stage === 'none') ? 'Not on this list' : STAGE[c.stage];
      return '<button type="button" class="person" data-open="' + c.id + '"><span class="avatar" style="background:' + color(c.id) + '">' + esc(initials(c)) + '</span><span><b>' + esc(name(c)) + '</b><small>' +
        esc(c.system) + ', ' + c.equipmentAge + ' years · last visit ' + esc(F.fmtDay(c.lastVisit).slice(4)) + ' ' + new Date(c.lastVisit).getUTCFullYear() + '</small><span class="pill ' + c.stage + '">' + esc(label) + '</span></span></button>';
    }).join('');
  }

  /* ---------- all messages ---------- */
  function drawMessages() {
    const opts = [['all', 'Everything'], ['in', 'Customer replies'], ['sms', 'Texts sent'], ['email', 'Emails sent']];
    $('msgf').innerHTML = opts.map(([k, l]) => '<button type="button" data-mf="' + k + '" class="' + (msgFilter === k ? 'on' : '') + '">' + l + '</button>').join('');
    const list = st.messages.filter((m) => msgFilter === 'all' || (msgFilter === 'in' ? m.dir === 'in' : m.dir === 'out' && m.channel === msgFilter)).slice(-120);
    $('allmsgs').innerHTML = list.length ? withDays(list.reverse().map((m) => ({ at: m.at, html: bubble(m, { who: true }) }))) : '<p class="empty">No messages yet.</p>';
  }

  /* ---------- follow-up steps ---------- */
  function drawSteps() {
    const seq = draftSeq || st.sequence, pv = $('pv'), list = visible();
    if (pv.options.length !== list.length) {
      const cur = pv.value;
      pv.innerHTML = list.map((e) => '<option value="' + e.id + '">' + esc(name(e) + ', ' + e.job) + '</option>').join('');
      if (cur) pv.value = cur;
    }
    const v = F.vars(st, pv.value || list[0].id);
    $('seq').innerHTML = seq.map((s, i) => '<li><span class="dot ' + s.channel + '">Day<br>' + s.day + '</span><div class="stepcard"><div><div class="meta">' +
      '<div><label for="sd' + i + '">Day</label><input id="sd' + i + '" data-i="' + i + '" data-k="day" type="number" min="0" max="90" value="' + s.day + '"></div>' +
      '<div><label for="sh' + i + '">Time</label><select id="sh' + i + '" data-i="' + i + '" data-k="hour">' + [9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map((h) => '<option value="' + h + '"' + (h === s.hour ? ' selected' : '') + '>' + F.fmtTime(h * F.HOUR) + '</option>').join('') + '</select></div>' +
      '<div><label for="sc' + i + '">Type</label><select id="sc' + i + '" data-i="' + i + '" data-k="channel">' + [['sms', 'Text'], ['email', 'Email'], ['call', 'Call task']].map(([k, l]) => '<option value="' + k + '"' + (k === s.channel ? ' selected' : '') + '>' + l + '</option>').join('') + '</select></div>' +
      '<button type="button" class="ghost" data-del="' + i + '" aria-label="Remove step ' + (i + 1) + '">Remove</button></div>' +
      '<textarea id="sb' + i + '" data-i="' + i + '" data-k="body" aria-label="Wording for step ' + (i + 1) + '">' + esc(s.body) + '</textarea></div>' +
      '<div class="pv ' + s.channel + '">' + esc(F.render(s.body, v)) + '</div></div></li>').join('');
    $('saved').textContent = draftSeq ? 'Unsaved changes' : 'You can use {first}, {job}, {amount}, {tech}, {link} and {company} in the wording.';
  }
  function editSeq(el) {
    if (!draftSeq) draftSeq = F.clone(st.sequence);
    const s = draftSeq[+el.dataset.i], k = el.dataset.k;
    s[k] = k === 'day' || k === 'hour' ? Math.max(0, parseInt(el.value, 10) || 0) : el.value;
    const li = el.closest('li'), pv = li.querySelector('.pv'), dot = li.querySelector('.dot');
    pv.className = 'pv ' + s.channel; pv.textContent = F.render(s.body, F.vars(st, $('pv').value));
    dot.className = 'dot ' + s.channel; dot.innerHTML = 'Day<br>' + s.day;
    $('saved').textContent = 'Unsaved changes';
  }
  function redrawSteps() { const d = draftSeq; drawSteps(); draftSeq = d; if (d) $('saved').textContent = 'Unsaved changes'; }

  /* ---------- conversation drawer ---------- */
  function openDrawer(ref) { openRef = ref; $('drawer').hidden = false; $('scrim').hidden = false; drawDrawer(); }
  function closeDrawer() { openRef = null; $('drawer').hidden = true; $('scrim').hidden = true; }
  function drawDrawer() {
    const c = F.contact(st, openRef);
    $('dav').textContent = initials(c); $('dav').className = 'avatar'; $('dav').style.background = color(c.id);
    $('dname').textContent = name(c);
    $('dsub').textContent = c.job ? c.job + ' · ' + F.money(c.amount) + ' · tech ' + c.tech : c.system + ', ' + c.equipmentAge + ' years old · ' + STAGE[c.stage];
    $('djourney').innerHTML = c.job ? st.sequence.map((s, i) => '<span class="' + (i < c.step ? 'd' : (i === c.step && c.status === 'following') ? 'n' : '') + '">Day ' + s.day + ' ' + kind(s).toLowerCase() + '</span>').join('') : '';
    const items = st.messages.filter((m) => m.ref === openRef).map((m) => ({ at: m.at, html: bubble(m) }))
      .concat(st.tasks.filter((t) => t.ref === openRef && t.type === 'call').map((t) => ({ at: t.at, html: '<div class="mark call">Call reminder for the office</div>' })))
      .concat(st.bookings.filter((b) => b.ref === openRef).map((b) => ({ at: b.bookedAt, html: '<div class="mark book">Booked: ' + esc(b.what + ', ' + F.fmt(b.at)) + '</div>' })))
      .sort((a, b) => a.at - b.at);
    if (c.optedOut) items.push({ at: Infinity, html: '<div class="mark stop">Opted out. No more messages.</div>' });
    $('dthread').innerHTML = items.length ? withDays(items.filter((x) => x.at !== Infinity)) + items.filter((x) => x.at === Infinity).map((x) => x.html).join('') :
      '<p class="empty">Nothing sent yet. ' + (c.nextAt ? 'The first text goes out ' + esc(F.fmt(c.nextAt)) + '.' : 'They get a text when the campaign reaches them.') + '</p>';
    $('dthread').parentElement.scrollTop = 1e6;
    $('replyform').hidden = !!c.optedOut;
    const quick = c.job ? ['Can you come out Thursday?', 'Is financing available?', 'STOP'] : ['Yes please', '1', 'STOP'];
    $('quick').innerHTML = quick.map((q) => '<button type="button" data-quick="' + esc(q) + '">' + esc(q) + '</button>').join('');
    let act = '';
    if (c.job && c.status === 'booked') act = '<div class="booked-note">Booked. ' + esc(F.money(c.amount)) + ' counted in work booked.</div>';
    else if (c.job && !c.optedOut) act = '<div class="panel"><h3>Book the install visit</h3><div class="slots">' + F.freeSlots(st, st.now, 4).map((t) => '<button type="button" data-book="' + t + '">' + esc(F.fmt(t)) + '</button>').join('') + '</div></div>';
    $('dact').innerHTML = act;
  }

  /* ---------- clock, toasts ---------- */
  function toast(cls, title, body) {
    const el = document.createElement('div');
    el.className = 'toast ' + cls;
    el.innerHTML = '<i></i><div><b>' + esc(title) + '</b>' + esc(body) + '</div>';
    $('toasts').appendChild(el);
    while ($('toasts').children.length > 3) $('toasts').firstChild.remove();
    setTimeout(() => el.remove(), 4200);
  }
  function step(ms) {
    const nMsg = st.messages.length, nBook = st.bookings.length;
    F.advance(st, st.now + ms);
    st.messages.slice(nMsg).filter((m) => m.dir === 'in').slice(-2).forEach((m) => {
      const c = F.contact(st, m.ref);
      if (/^\s*stop/i.test(m.body)) toast('bad', name(c) + ' opted out', 'No more messages will go to them.');
      else toast('', name(c) + ' replied', '\u201c' + m.body.slice(0, 80) + '\u201d');
    });
    st.bookings.slice(nBook).forEach((b) => { const c = F.contact(st, b.ref); toast('ok', 'Booked: ' + name(c), b.what + ', ' + F.fmt(b.at)); });
    draw();
  }
  function setPlay(on) {
    if (on && !timer) timer = setInterval(() => step(2 * F.HOUR), reduce ? 900 : 380);
    if (!on && timer) { clearInterval(timer); timer = null; }
    $('play').setAttribute('aria-pressed', String(!!timer));
    $('playtext').textContent = timer ? 'Pause' : 'Play';
    $('playicon').setAttribute('d', timer ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M7 4.5v15l12.5-7.5z');
    $('play').classList.toggle('pulse', !timer && !tourOn);
  }
  // Move the clock in small hops so people can watch it happen.
  function runUntil(done, then) {
    setPlay(false);
    if (anim) clearInterval(anim);
    let guard = 0;
    anim = setInterval(() => {
      if (done() || guard++ > 400) { clearInterval(anim); anim = null; if (then) then(); return; }
      step(2 * F.HOUR);
    }, reduce ? 20 : 70);
  }

  /* ---------- guided tour ---------- */
  const TOUR = [
    { t: 'Unsold estimates follow up on themselves', b: 'Every estimate a tech leaves behind gets a friendly text that evening, then a few more over three weeks. Nobody in the office has to remember. Watch the next two days.', btn: 'Show me',
      run(next) { go('overview'); const end = st.now + 2 * F.DAY; runUntil(() => st.now >= end, next); } },
    { t: 'A reply stops the texts and alerts the office', b: 'Amy gets a text holding her price. When she answers, her follow-up stops on its own, she gets a quick \u201cgot it\u201d, and her card moves to Replied.', btn: 'Show Amy\u2019s reply',
      run(next) { go('overview'); const amy = st.estimates.find((e) => e.id === 'e7'); runUntil(() => amy.status !== 'following', () => { openDrawer('e7'); next(); }); } },
    { t: 'Book the visit in one click', b: 'Amy asked for next week, so the office picks a time. The job moves to Booked and its value is added to the total at the top.', btn: 'Book Amy',
      run(next) { const amy = st.estimates.find((e) => e.id === 'e7'); if (amy.status !== 'booked') F.book(st, 'e7', F.freeSlots(st, st.now, 1)[0], 'Install visit', 'estimate'); flashId = 'e7'; closeDrawer(); toast('ok', 'Booked: Amy Lindqvist', 'Heat pump + air handler, ' + F.money(amy.amount)); draw(); setTimeout(() => { flashId = null; }, 1300); next(); } },
    { t: 'Wake up past customers', b: 'One switch texts old customers about a tune-up, a few a day. A YES gets two open times, and a 1 or 2 books it. Anyone who texts STOP is never contacted again.', btn: 'Start the campaign',
      run(next) { F.startCampaign(st); go('past'); const end = st.now + 3 * F.DAY; runUntil(() => st.now >= end, next); } },
    { t: 'That\u2019s the whole loop', b: 'Press Play to keep the clock running, open any card to reply as the customer, or change the wording under Follow-up steps. Nothing here is real, and nothing is sent.', btn: 'Start over',
      run() { reset(); } },
  ];
  function drawTour() {
    $('tour').hidden = !tourOn;
    const s = TOUR[tourStep];
    $('tourcount').textContent = 'Guided tour \u00b7 step ' + (tourStep + 1) + ' of ' + TOUR.length;
    $('tourtitle').textContent = s.t; $('tourbody').textContent = s.b; $('tournext').textContent = s.btn;
    $('tourdots').innerHTML = TOUR.map((_, i) => '<i class="' + (i === tourStep ? 'on' : '') + '"></i>').join('');
  }
  function reset() {
    setPlay(false); if (anim) { clearInterval(anim); anim = null; }
    st = F.init(SEED); draftSeq = null; tourStep = 0; tourOn = true; lastHero = null; feedCount = -1;
    closeDrawer(); go('overview'); draw(); setPlay(false);
    $('tournext').disabled = false;
  }

  /* ---------- events ---------- */
  $('d1').onclick = () => step(F.DAY);
  $('w1').onclick = () => step(7 * F.DAY);
  $('play').onclick = () => setPlay(!timer);
  $('reset').onclick = reset;
  $('tournext').onclick = () => {
    if (anim) return;
    $('tournext').disabled = true;
    TOUR[tourStep].run(() => { tourStep = Math.min(tourStep + 1, TOUR.length - 1); $('tournext').disabled = false; drawTour(); save(); });
  };
  $('tourskip').onclick = () => { tourOn = false; drawTour(); setPlay(!!timer); save(); };
  $('start').onclick = () => { F.startCampaign(st); draw(); toast('', 'Campaign started', 'The first texts go out at ' + st.campaign.sendHour + ' AM.'); };
  [['r-months', (v) => { st.campaign.rules.monthsSince = v; }], ['r-age', (v) => { st.campaign.rules.minAge = v; }], ['r-cap', (v) => { st.campaign.dailyCap = v; }]]
    .forEach(([id, set]) => { $(id).addEventListener('input', (e) => { const v = parseInt(e.target.value, 10); if (v > 0) { set(v); drawPast(); save(); } }); });
  $('pv').onchange = redrawSteps;
  $('seq').addEventListener('input', (e) => { if (e.target.dataset.k) editSeq(e.target); });
  $('seq').addEventListener('change', (e) => { if (e.target.dataset.k && e.target.tagName === 'SELECT') { editSeq(e.target); redrawSteps(); } });
  $('seq').addEventListener('click', (e) => {
    const b = e.target.closest('[data-del]'); if (!b) return;
    if (!draftSeq) draftSeq = F.clone(st.sequence);
    if (draftSeq.length > 1) draftSeq.splice(+b.dataset.del, 1);
    redrawSteps();
  });
  $('addstep').onclick = () => {
    if (!draftSeq) draftSeq = F.clone(st.sequence);
    const last = draftSeq[draftSeq.length - 1];
    draftSeq.push({ day: (last ? last.day : 0) + 7, hour: 11, channel: 'sms', body: 'Hi {first}, it\u2019s {tech} from {company}. ' });
    redrawSteps();
  };
  $('savestep').onclick = () => {
    if (draftSeq) { draftSeq.sort((a, b) => a.day - b.day || a.hour - b.hour); st.sequence = draftSeq; draftSeq = null; F.reschedule(st); }
    draw(); $('saved').textContent = 'Saved. Every message not sent yet uses the new wording.';
  };
  function sendReply(text) {
    if (!text || !openRef) return;
    const n = st.bookings.length;
    F.receive(st, openRef, text, st.now);
    st.bookings.slice(n).forEach((b) => toast('ok', 'Booked: ' + name(F.contact(st, b.ref)), b.what + ', ' + F.fmt(b.at)));
    draw();
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open],[data-done],[data-mf],[data-book],[data-quick]');
    if (!t) return;
    if (t.dataset.open) openDrawer(t.dataset.open);
    else if (t.dataset.done) { const k = st.tasks.find((x) => x.id === t.dataset.done); if (k) k.done = true; draw(); }
    else if (t.dataset.mf) { msgFilter = t.dataset.mf; drawMessages(); }
    else if (t.dataset.quick) sendReply(t.dataset.quick);
    else if (t.dataset.book) {
      const c = F.contact(st, openRef);
      F.book(st, openRef, +t.dataset.book, 'Install visit', 'estimate');
      toast('ok', 'Booked: ' + name(c), F.fmt(+t.dataset.book) + ', ' + F.money(c.amount));
      flashId = c.id; draw(); setTimeout(() => { flashId = null; }, 1300);
    }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openRef) closeDrawer(); });
  $('dclose').onclick = closeDrawer;
  $('scrim').onclick = closeDrawer;
  $('replyform').addEventListener('submit', (e) => { e.preventDefault(); sendReply($('replytext').value.trim()); $('replytext').value = ''; });
  addEventListener('hashchange', route);

  function start(data) {
    st = data && data.st ? data.st : F.init(SEED);
    if (data && data.st) { tourStep = data.tourStep || 0; tourOn = data.tourOn !== false; }
    route(); draw(); setPlay(false);
  }
  window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
