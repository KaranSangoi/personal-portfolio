/*
 * Follow-up engine for the HVAC demo.
 * Pure logic, no DOM: the same file runs in the browser (window.FollowUp)
 * and in Node for tests (module.exports).
 *
 * Time model: every timestamp is milliseconds, read with UTC getters and
 * treated as the shop's local clock. That keeps the demo identical on
 * any viewer's computer.
 */
(function (root) {
  'use strict';
  const HOUR = 3600000, DAY = 24 * HOUR;
  const STOP_RE = /^\s*(stop|stopall|unsubscribe|cancel|end|quit)\s*[.!]?\s*$/i;
  const YES_RE = /\b(yes|yeah|yep|sure|ok|okay|please|book|schedule)\b/i;
  const PICK_RE = /^\s*([12])\s*[.!]?\s*$/;

  const clone = (o) => JSON.parse(JSON.stringify(o));
  const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
  const render = (t, v) => String(t).replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? String(v[k]) : m));

  const lowerFirst = (s) => (/^[A-Z]{2}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
  const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtTime(ts) {
    const d = new Date(ts); let h = d.getUTCHours(); const m = d.getUTCMinutes();
    const ap = h < 12 ? 'AM' : 'PM'; h = h % 12 || 12;
    return h + (m ? ':' + String(m).padStart(2, '0') : '') + ' ' + ap;
  }
  const fmtDay = (ts) => { const d = new Date(ts); return DOW[d.getUTCDay()] + ' ' + MON[d.getUTCMonth()] + ' ' + d.getUTCDate(); };
  const fmt = (ts) => fmtDay(ts) + ', ' + fmtTime(ts);
  const startOfDay = (ts) => { const d = new Date(ts); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); };

  /* Sending window: only on allowed days, between sendFrom and sendUntil (shop time). */
  function inWindow(ts, s) {
    const d = new Date(ts), h = d.getUTCHours() + d.getUTCMinutes() / 60;
    return s.sendDays.includes(d.getUTCDay()) && h >= s.sendFrom && h < s.sendUntil;
  }
  function nextWindow(ts, s) {
    let t = ts;
    for (let i = 0; i < 10; i++) {
      const d = new Date(t), h = d.getUTCHours() + d.getUTCMinutes() / 60;
      if (s.sendDays.includes(d.getUTCDay())) {
        if (h < s.sendFrom) return startOfDay(t) + s.sendFrom * HOUR;
        if (h < s.sendUntil) return t;
      }
      t = startOfDay(t) + DAY;
    }
    return t;
  }

  /* ---------- people and lookups ---------- */
  function contact(st, ref) {
    return st.estimates.find((e) => e.id === ref) || st.customers.find((c) => c.id === ref) || null;
  }
  function vars(st, ref) {
    const c = contact(st, ref) || {};
    const v = { company: st.company.name, owner: st.company.owner, phone: st.company.phone, first: c.first, last: c.last, system: c.system };
    if (c.job) {
      Object.assign(v, { job: lowerFirst(c.job), amount: money(c.amount), tech: c.tech, link: st.company.site + '/e/' + c.id,
        expiry: fmtDay(startOfDay(c.createdAt) + 30 * DAY) });
    }
    if (c.lastVisit != null) {
      v.months = Math.max(1, Math.round((st.now - c.lastVisit) / (30.4 * DAY)));
      v.age = c.equipmentAge;
    }
    return v;
  }

  /* ---------- outbound ---------- */
  function send(st, ref, channel, body, at, kind) {
    const c = contact(st, ref);
    if (!c || c.optedOut) return null;
    const msg = { id: 'm' + (++st.seq), at, ref, dir: 'out', channel, body, kind: kind || 'auto', subject: null };
    if (channel === 'email' && body.includes('\n')) { const i = body.indexOf('\n'); msg.subject = body.slice(0, i); msg.body = body.slice(i + 1).trim(); }
    st.messages.push(msg);
    c.outCount = (c.outCount || 0) + 1;
    // Scripted customer behaviour for the demo: a reply fires after the Nth message to this person.
    for (const s of st.script) {
      if (s.ref === ref && s.after === c.outCount && !s.queued) {
        s.queued = true;
        st.pending.push({ at: at + s.delayH * HOUR, ref, body: s.body });
      }
    }
    return msg;
  }

  function addTask(st, ref, type, text, at) {
    st.tasks.push({ id: 't' + (++st.seq), ref, type, text, at, done: false });
  }

  /* ---------- estimate follow-up ---------- */
  function dueFor(st, e, step) {
    let t = startOfDay(e.createdAt) + step.day * DAY + step.hour * HOUR;
    if (t <= e.createdAt) t = e.createdAt + HOUR;
    return nextWindow(t, st.settings);
  }
  function schedule(st, e) {
    if (e.status !== 'following') { e.nextAt = null; return; }
    const step = st.sequence[e.step];
    if (!step) {
      e.status = 'closed'; e.nextAt = null; e.closedAt = st.now;
      return;
    }
    e.nextAt = dueFor(st, e, step);
  }
  function runStep(st, e) {
    const step = st.sequence[e.step];
    const at = e.nextAt;
    if (step.channel === 'call') {
      addTask(st, e.id, 'call', render(step.body, vars(st, e.id)), at);
    } else {
      send(st, e.id, step.channel, render(step.body, vars(st, e.id)), at, 'step' + (e.step + 1));
    }
    e.step++;
    st.now = at;
    schedule(st, e);
  }
  /* Called after the sequence is edited, so changes apply to every send not yet made. */
  function reschedule(st) { st.estimates.forEach((e) => schedule(st, e)); }

  /* ---------- reactivation campaign ---------- */
  function monthsSince(st, ts) { return (st.now - ts) / (30.4 * DAY); }
  function segment(st) {
    const r = st.campaign.rules;
    return st.customers.filter((c) => !c.optedOut && !c.member && (monthsSince(st, c.lastVisit) >= r.monthsSince || c.equipmentAge >= r.minAge));
  }
  function startCampaign(st) {
    const cp = st.campaign;
    if (cp.status !== 'draft') return;
    cp.queue = segment(st).sort((a, b) => b.equipmentAge - a.equipmentAge).map((c) => c.id);
    cp.status = 'running';
    cp.startedAt = st.now;
    let t = startOfDay(st.now) + cp.sendHour * HOUR;
    if (t < st.now) t = st.now;
    cp.nextAt = nextWindow(t, st.settings);
  }
  function runCampaignBatch(st) {
    const cp = st.campaign, at = cp.nextAt;
    st.now = at;
    const batch = cp.queue.splice(0, cp.dailyCap);
    batch.forEach((id, i) => {
      const c = contact(st, id);
      const tpl = c.equipmentAge >= st.campaign.rules.minAge ? cp.agingTemplate : cp.template;
      if (send(st, id, 'sms', render(tpl, vars(st, id)), at + i * 60000, 'reactivation')) { c.stage = 'sent'; cp.sent++; }
    });
    if (cp.queue.length) cp.nextAt = nextWindow(startOfDay(at) + DAY + cp.sendHour * HOUR, st.settings);
    else { cp.status = 'done'; cp.nextAt = null; }
  }

  /* ---------- calendar ---------- */
  function freeSlots(st, from, n) {
    const out = [], taken = new Set(st.bookings.map((b) => b.at));
    let day = startOfDay(from) + DAY;
    while (out.length < n) {
      const dow = new Date(day).getUTCDay();
      if (dow !== 0 && dow !== 6) {
        for (const h of st.settings.slotHours) {
          const t = day + h * HOUR;
          if (!taken.has(t) && !st.held.includes(t)) out.push(t);
          if (out.length >= n) break;
        }
      }
      day += DAY;
    }
    return out;
  }
  function book(st, ref, at, what, source) {
    const c = contact(st, ref);
    st.bookings.push({ id: 'b' + (++st.seq), ref, at, what, value: c.amount || st.campaign.tuneUpValue, source, bookedAt: st.now });
    st.held = st.held.filter((t) => t !== at);
    if (c.job) { c.status = 'booked'; c.nextAt = null; }
    else c.stage = 'booked';
    st.tasks.filter((t) => t.ref === ref && !t.done).forEach((t) => { t.done = true; });
  }

  /* ---------- inbound ---------- */
  function receive(st, ref, body, at) {
    at = at == null ? st.now : at;
    const c = contact(st, ref);
    if (!c) return;
    st.messages.push({ id: 'm' + (++st.seq), at, ref, dir: 'in', channel: 'sms', body, kind: 'reply' });
    c.lastReplyAt = at;
    const v = vars(st, ref);

    if (STOP_RE.test(body)) {
      send(st, ref, 'sms', render(st.texts.optOut, v), at + 60000, 'system');
      c.optedOut = true; c.nextAt = null;
      if (c.job) c.status = 'optedout'; else c.stage = 'optedout';
      return;
    }
    if (c.job) {
      if (c.status === 'following' || c.status === 'closed') {
        c.status = 'replied'; c.nextAt = null;
        send(st, ref, 'sms', render(st.texts.estimateAck, v), at + 60000, 'system');
      }
      addTask(st, ref, 'reply', c.first + ' ' + c.last + ' replied: \u201c' + body + '\u201d', at);
      return;
    }
    // past customer, reactivation conversation
    const pick = body.match(PICK_RE);
    if (c.stage === 'offered' && pick) {
      const slot = c.offered[Number(pick[1]) - 1];
      book(st, ref, slot, 'Tune-up', 'reactivation');
      c.offered = null;
      send(st, ref, 'sms', render(st.texts.booked, Object.assign(v, { slot: fmt(slot) })), at + 60000, 'system');
      return;
    }
    if (YES_RE.test(body) && c.stage !== 'booked') {
      const slots = freeSlots(st, at, 2);
      st.held.push(...slots);
      c.offered = slots; c.stage = 'offered';
      send(st, ref, 'sms', render(st.texts.offerSlots, Object.assign(v, { slot1: fmt(slots[0]), slot2: fmt(slots[1]) })), at + 60000, 'system');
      return;
    }
    c.stage = 'replied';
    addTask(st, ref, 'reply', c.first + ' ' + c.last + ' replied: \u201c' + body + '\u201d', at);
  }

  /* ---------- the clock ---------- */
  function nextEvent(st) {
    let best = null;
    const consider = (at, type, obj) => { if (at != null && (!best || at < best.at)) best = { at, type, obj }; };
    st.estimates.forEach((e) => { if (e.status === 'following') consider(e.nextAt, 'step', e); });
    st.pending.forEach((p) => consider(p.at, 'reply', p));
    if (st.campaign.status === 'running') consider(st.campaign.nextAt, 'campaign', null);
    return best;
  }
  function advance(st, toTs) {
    for (let guard = 0; guard < 5000; guard++) {
      const ev = nextEvent(st);
      if (!ev || ev.at > toTs) break;
      if (ev.type === 'step') runStep(st, ev.obj);
      else if (ev.type === 'campaign') runCampaignBatch(st);
      else {
        st.pending.splice(st.pending.indexOf(ev.obj), 1);
        st.now = ev.at;
        receive(st, ev.obj.ref, ev.obj.body, ev.at);
      }
    }
    st.now = Math.max(st.now, toTs);
    return st;
  }

  /* ---------- set-up and numbers ---------- */
  function init(seed) {
    const st = clone(seed);
    st.seq = st.seq || 0;
    st.messages = st.messages || []; st.tasks = st.tasks || []; st.bookings = st.bookings || [];
    st.pending = st.pending || []; st.held = st.held || [];
    st.estimates.forEach((e) => { e.step = 0; e.outCount = 0; e.status = e.status || 'following'; });
    st.customers.forEach((c) => { c.outCount = 0; c.stage = 'none'; });
    const start = st.now;
    st.now = Math.min(...st.estimates.map((e) => e.createdAt));
    st.estimates.forEach((e) => schedule(st, e));
    advance(st, start); // replay history up to the demo's start time
    return st;
  }

  function metrics(st) {
    const est = st.estimates;
    const by = (s) => est.filter((e) => e.status === s);
    const out = st.messages.filter((m) => m.dir === 'out');
    const touched = est.filter((e) => e.outCount > 0);
    const replied = est.filter((e) => e.lastReplyAt && !e.optedOut);
    const bookedFromEst = st.bookings.filter((b) => b.source === 'estimate');
    const react = st.bookings.filter((b) => b.source === 'reactivation');
    const rSent = st.customers.filter((c) => c.outCount > 0);
    return {
      open: by('following').length,
      openValue: by('following').reduce((a, e) => a + e.amount, 0),
      waiting: by('replied').length,
      replyRate: touched.length ? replied.length / touched.length : 0,
      booked: bookedFromEst.length,
      bookedValue: bookedFromEst.reduce((a, b) => a + b.value, 0),
      optedOut: est.filter((e) => e.optedOut).length + st.customers.filter((c) => c.optedOut).length,
      closed: by('closed').length,
      texts: out.filter((m) => m.channel === 'sms').length,
      emails: out.filter((m) => m.channel === 'email').length,
      callsDue: st.tasks.filter((t) => !t.done && t.type === 'call').length,
      tasksOpen: st.tasks.filter((t) => !t.done).length,
      rSegment: st.campaign.status === 'draft' ? segment(st).length : st.campaign.sent + st.campaign.queue.length,
      rSent: rSent.length,
      rReplies: rSent.filter((c) => c.lastReplyAt && !c.optedOut).length,
      rBooked: react.length,
      rQueued: st.campaign.queue.length,
    };
  }

  function activity(st, days) {
    const end = startOfDay(st.now), rows = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = end - i * DAY;
      const ms = st.messages.filter((m) => m.at >= d && m.at < d + DAY);
      rows.push({ day: d, out: ms.filter((m) => m.dir === 'out').length, in: ms.filter((m) => m.dir === 'in').length });
    }
    return rows;
  }

  const api = { HOUR, DAY, init, advance, receive, book, startCampaign, segment, freeSlots, reschedule, metrics, activity,
    render, vars, money, fmt, fmtDay, fmtTime, startOfDay, nextWindow, inWindow, contact, clone };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FollowUp = api;
})(typeof self !== 'undefined' ? self : this);
