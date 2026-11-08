/* Help Me Choose: a three-question pop-up quiz (goal, service category, service). Returns a price RANGE, never a quote.
   Data comes from /pricing.json (the single source for every range on the page). Runs in the browser; nothing is sent anywhere. */
(() => {
  'use strict';
  const dlg = document.getElementById('choose');
  const log = document.getElementById('choose-log');
  const opts = document.getElementById('choose-opts');
  const GOALS = [['Get started or fix one thing', 0], ['Improve and grow what I have', 1], ['Make it reliable at scale', 2], ['Something custom or multi-site', 3]];
  let data = null, st = {};
  const money = (n) => '$' + n.toLocaleString('en-US');
  const range = (tiers, lvl, unit) => {
    const lo = tiers[lvl], hi = lvl < 3 ? tiers[lvl + 1] : null;
    const s = hi == null ? money(lo) + '+' : money(lo) + '–' + money(hi);
    return unit === 'month' ? s + ' per month' : s;
  };
  const say = (who, parts, cls) => {
    const d = document.createElement('div');
    d.className = 'msg ' + who + (cls ? ' ' + cls : '');
    d.append(...[].concat(parts));
    log.append(d);
    log.scrollTop = log.scrollHeight;
  };
  const ask = (choices, pick) => {
    opts.replaceChildren();
    choices.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt' + (c.main ? ' main' : '');
      b.textContent = c.label;
      b.addEventListener('click', () => pick(c));
      opts.append(b);
    });
    opts.firstElementChild && opts.firstElementChild.focus({ preventScroll: true });
    requestAnimationFrame(() => { log.scrollTop = log.scrollHeight; });
  };

  function start() {
    st = {};
    log.replaceChildren();
    say('bot', 'Three quick questions, then a realistic price range. First: what is your goal?');
    ask(GOALS.map(([label, level]) => ({ label, level })).concat([{ label: 'Not sure yet', level: -1 }]), (c) => {
      say('user', c.label);
      if (c.level < 0) return unsure();
      st.goal = c.label; st.level = c.level; category();
    });
  }
  function category() {
    say('bot', 'Which service category?');
    ask(data.categories.map((cat) => ({ label: cat.label, cat })), (c) => { say('user', c.label); st.cat = c.cat; offering(); });
  }
  function offering() {
    const list = st.cat.offerings;
    if (list.length === 1) { st.off = list[0]; return result(); }
    say('bot', 'Which service or product?');
    ask(list.map((o) => ({ label: o.label, o })), (c) => { say('user', c.label); st.off = c.o; result(); });
  }
  function unsure() {
    say('bot', 'No problem. A consultation is built for this: describe what is going on and get an honest recommendation.');
    ask([{ label: 'Book consultation', main: true, go: 1 }, { label: 'Start over' }], (c) => (c.go ? toForm([], [], 'Help Me Choose: not sure yet.') : start()));
  }
  function result() {
    st.range = range(st.off.tiers, st.level, st.cat.unit);
    const founding = data.founding.active && st.off.class === 'intro' && st.level < 3;
    const reg = founding ? 'Founding-client rate. Regular price: ' + range(st.off.regular, st.level, st.cat.unit) + '. ' : '';
    const b = document.createElement('b');
    b.textContent = st.range;
    say('bot', ['A good fit: ' + st.off.label + '. Most projects at this level run', b, reg + 'This is an estimate, not a quote. A consultation turns it into a fixed price in writing.'], 'res');
    ask([{ label: 'Book consultation', main: true, a: 'book' }, { label: 'Add to my selection', a: 'add' }, { label: 'Start over', a: 'again' }], (c) => {
      if (c.a === 'book') toForm([st.cat.form], [st.off.label + ' (' + st.range + ')'], 'Help Me Choose (' + st.goal.toLowerCase() + '):');
      else if (c.a === 'add') addToSelection(); else start();
    });
  }
  function toForm(cats, lines, intro) {
    dlg.close();
    document.dispatchEvent(new CustomEvent('aloha:prefill', { detail: { cats, lines, intro } }));
  }
  function addToSelection() {
    dlg.close();
    document.dispatchEvent(new CustomEvent('aloha:picked', { detail: { id: st.off.id } }));
  }

  async function open() {
    dlg.showModal();
    if (!data) {
      log.replaceChildren();
      say('bot', 'Loading…');
      try { data = await (await fetch('/pricing.json')).json(); } catch (_) { say('bot', 'The quiz could not load. Please use the consultation form instead.'); return; }
    }
    start();
  }
  document.querySelectorAll('[data-choose]').forEach((b) => b.addEventListener('click', open));
})();
