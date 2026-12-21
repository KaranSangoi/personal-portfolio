/*
 * Sample data for the demo. The company, people, phone numbers, prices
 * and messages are all made up. Phone numbers use the 555-01xx range.
 */
(function (root) {
  'use strict';
  const H = 3600000, D = 24 * H;
  const at = (y, m, d, h, min) => Date.UTC(y, m - 1, d, h, min || 0);
  const START = at(2027, 1, 4, 8); // Monday 4 Jan 2027, 8:00 AM shop time

  const estimates = [
    ['e1', 'Gloria', 'Hensley', 'furnace', 'Furnace replacement (96% AFUE)', 6450, 'Marcus', at(2026, 12, 11, 14, 30)],
    ['e2', 'Tom', 'Okafor', 'heat pump', 'Heat pump system, 3 ton', 13900, 'Dana', at(2026, 12, 15, 10)],
    ['e3', 'Priya', 'Raman', 'AC', 'AC + furnace replacement', 14850, 'Luis', at(2026, 12, 21, 15)],
    ['e4', 'Walt', 'Brenner', 'furnace', 'Furnace replacement (80% AFUE)', 4980, 'Marcus', at(2026, 12, 23, 9, 30)],
    ['e5', 'Kendra', 'Moss', 'AC', 'Ductless mini-split, 2 zones', 8200, 'Dana', at(2026, 12, 28, 13)],
    ['e6', 'Ray', 'Delgado', 'boiler', 'Boiler replacement', 11300, 'Luis', at(2026, 12, 29, 11)],
    ['e7', 'Amy', 'Lindqvist', 'heat pump', 'Heat pump + air handler', 12450, 'Marcus', at(2026, 12, 30, 16)],
    ['e8', 'Hector', 'Ruiz', 'AC', 'AC condenser + coil', 7650, 'Dana', at(2026, 12, 31, 10, 30)],
    ['e9', 'Nora', 'Fitzgerald', 'furnace', 'Furnace + smart thermostat', 7100, 'Luis', at(2027, 1, 2, 12)],
    ['e10', 'Sam', 'Whitaker', 'heat pump', 'Dual-fuel heat pump system', 15400, 'Marcus', at(2027, 1, 4, 11, 30)],
    ['e11', 'Lena', 'Park', 'furnace', 'Furnace replacement (96% AFUE)', 6900, 'Dana', at(2027, 1, 6, 14)],
  ].map(([id, first, last, system, job, amount, tech, createdAt], i) => ({
    id, first, last, system, job, amount, tech, createdAt,
    phone: '(555) 01' + String(10 + i).padStart(2, '0') + '-' + (4100 + i * 37),
    email: first.toLowerCase() + '.' + last.toLowerCase() + '@example.com',
  }));

  // Small seeded random generator so the past-customer list is the same every time.
  let s = 7;
  const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const firsts = ['Alan', 'Beth', 'Carlos', 'Diane', 'Eric', 'Faye', 'Greg', 'Holly', 'Ivan', 'Jodie', 'Keith', 'Lori', 'Mike', 'Nina',
    'Owen', 'Paula', 'Quinn', 'Rosa', 'Steve', 'Tina', 'Umar', 'Vera', 'Wade', 'Xena', 'Yusuf', 'Zoe'];
  const lasts = ['Adler', 'Barnes', 'Castillo', 'Dunn', 'Ellis', 'Foster', 'Grant', 'Hughes', 'Ibarra', 'Jensen', 'Kerr', 'Lowe',
    'Mercer', 'Novak', 'Ortega', 'Pruitt', 'Quade', 'Rhodes', 'Sutton', 'Tran', 'Vance', 'Weber', 'Young'];
  const customers = [];
  for (let i = 1; i <= 40; i++) {
    customers.push({
      id: 'c' + i, first: pick(firsts), last: pick(lasts), system: pick(['furnace', 'furnace', 'AC', 'heat pump', 'boiler']),
      lastVisit: START - Math.round((5 + rnd() * 28) * 30.4) * D, equipmentAge: 3 + Math.floor(rnd() * 17),
      member: rnd() < 0.2, phone: '(555) 01' + String(30 + (i % 60)).padStart(2, '0') + '-' + (5000 + i * 53),
    });
  }
  // Make sure the people who reply in the story are in the campaign's audience.
  ['c3', 'c7', 'c12', 'c15', 'c20', 'c26'].forEach((id, i) => {
    const c = customers.find((x) => x.id === id);
    c.member = false; c.equipmentAge = 13 + i; c.lastVisit = START - (14 + i) * 30 * D;
  });

  const seed = {
    now: START,
    company: { name: 'Kestrel Comfort Heating & Air', owner: 'Jen', phone: '(555) 010-2200', site: 'kestrelcomfort.example' },
    settings: { sendFrom: 9, sendUntil: 19, sendDays: [1, 2, 3, 4, 5, 6], slotHours: [9, 11, 14, 16] },
    sequence: [
      { day: 0, hour: 17, channel: 'sms', body: 'Hi {first}, it\u2019s {tech} from {company}. Thanks for having me out today. Here are the {job} options we went over: {link}. Any questions, just reply here. Reply STOP to opt out.' },
      { day: 2, hour: 11, channel: 'sms', body: 'Hi {first}, {tech} here. Did you get a chance to look over the options? Happy to answer anything by text, no pressure.' },
      { day: 5, hour: 10, channel: 'email', body: 'Your {job} estimate from {company}\nHi {first},\n\nA quick recap of the {job} estimate {tech} put together for you: {amount}, with good, better and best options on the page below.\n\n{link}\n\nIf spreading the cost would help, we offer financing, and the estimate page shows the monthly options. Reply to this email or call {phone} with any questions.\n\n{owner} at {company}' },
      { day: 10, hour: 12, channel: 'sms', body: 'Hi {first}, quick one from {company}: your {amount} estimate is held at today\u2019s price until {expiry}. Want me to pencil in an install date?' },
      { day: 14, hour: 10, channel: 'call', body: 'Call {first} {last} about the {job} estimate ({amount}). Ask what\u2019s holding them back: price, timing or questions.' },
      { day: 21, hour: 11, channel: 'sms', body: 'Hi {first}, I\u2019ll close out your estimate so we stop texting. If anything changes with your {system}, just reply here and we\u2019ll pick it up. {tech}, {company}' },
    ],
    texts: {
      optOut: '{company}: you\u2019re unsubscribed and won\u2019t get more texts from us. Call {phone} anytime.',
      estimateAck: 'Thanks {first}, got it. {tech} or our office will text you back shortly.',
      offerSlots: 'Great! We can do {slot1} or {slot2}. Reply 1 or 2.',
      booked: 'You\u2019re booked for {slot}. Your tech will text when they\u2019re on the way. {company}',
    },
    campaign: {
      name: 'Winter tune-up: past customers', status: 'draft', dailyCap: 8, sendHour: 10, sent: 0, queue: [], tuneUpValue: 129,
      rules: { monthsSince: 12, minAge: 12 },
      template: 'Hi {first}, it\u2019s {company}. It\u2019s been about {months} months since we serviced your {system}. We\u2019re booking heating tune-ups this month. Want one? Reply YES and we\u2019ll text you two times. Reply STOP to opt out.',
      agingTemplate: 'Hi {first}, it\u2019s {company}. Your {system} is about {age} years old, and a tune-up now can catch worn parts before the next cold snap. Want one this month? Reply YES and we\u2019ll text you two times. Reply STOP to opt out.',
    },
    estimates, customers,
    // How the made-up customers behave, so the story plays out the same way each time.
    script: [
      { ref: 'e2', after: 4, delayH: 3, body: 'Hi Dana, sorry for the slow reply, holidays. Can you come back and go over the 2 options with my wife?' },
      { ref: 'e3', after: 2, delayH: 5, body: 'Does the heat pump option work with our existing ductwork?' },
      { ref: 'e5', after: 2, delayH: 1, body: 'STOP' },
      { ref: 'e7', after: 4, delayH: 2, body: 'Yes, if the financing is still available let\u2019s do the middle option. Can you come out next week?' },
      { ref: 'e9', after: 3, delayH: 20, body: 'We got another quote that\u2019s lower. Can you match it?' },
      { ref: 'c3', after: 1, delayH: 1, body: 'Yes please' },
      { ref: 'c3', after: 2, delayH: 0.5, body: '1' },
      { ref: 'c7', after: 1, delayH: 4, body: 'yes' },
      { ref: 'c7', after: 2, delayH: 2, body: '2' },
      { ref: 'c12', after: 1, delayH: 0.2, body: 'STOP' },
      { ref: 'c15', after: 1, delayH: 6, body: 'We sold that house last spring, sorry!' },
      { ref: 'c20', after: 1, delayH: 3, body: 'Sure, what times?' },
      { ref: 'c20', after: 2, delayH: 1, body: '1' },
      { ref: 'c26', after: 1, delayH: 2, body: 'How much is a tune-up?' },
    ],
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = seed;
  else root.DEMO_SEED = seed;
})(typeof self !== 'undefined' ? self : this);
