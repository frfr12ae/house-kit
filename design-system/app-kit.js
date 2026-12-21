// app-kit: shared behaviour for the app screens (routing, menus, dialogs, tables, forms, toasts).
// Source: design-system/app-kit.js. scripts/build.mjs copies it here; edit it there.
// Key maps follow the WAI-ARIA Authoring Practices.
const ICONS = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  tasks: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c1.8.7 3 2.4 3.5 5.2"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>',
  gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
  panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  download: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 20h14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  dots: '<circle cx="5.5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18.5" cy="12" r="1"/>',
  left: '<path d="M14.5 6l-6 6 6 6"/>',
  right: '<path d="M9.5 6l6 6-6 6"/>',
  down: '<path d="M6 9.5l6 6 6-6"/>',
  updown: '<path d="M8 9l4-4 4 4M8 15l4 4 4-4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/>',
  edit: '<path d="M4 20l1-4L16.5 4.5l3 3L8 19z"/>',
  trash: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
  pause: '<path d="M9 5v14M15 5v14"/>',
  play: '<path d="M7 5l12 7-12 7z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  doc: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
  chart: '<path d="M4 20h16M7 16v-5M12 16V6M17 16v-8"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>',
  funnel: '<path d="M4 5h16l-6 7.5V19l-4 1.5v-8z"/>',
  link: '<path d="M10 14l4-4M9 8l2-2a4 4 0 0 1 6 6l-2 2M15 16l-2 2a4 4 0 0 1-6-6l2-2"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  book: '<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10"/>',
  bot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9.5 13h.01M14.5 13h.01M3 13v2M21 13v2"/>',
  pulse: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  send: '<path d="M4 12l16-8-6 16-3-6z"/>',
  refresh: '<path d="M19 12a7 7 0 1 1-2-5M19 4v4h-4"/>',
  alert: '<path d="M12 4l9 16H3zM12 10v4M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
  out: '<path d="M14 4h6v16h-6M4 12h11M11 8l4 4-4 4"/>',
};
const LANG = 'en-GB';
const FLIP = new Set(['left', 'right', 'send', 'out', 'list', 'panel']); // follow the reading direction
const svg = (n) => '<svg class="i' + (FLIP.has(n) ? ' flip' : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + '</svg>';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (n, o) => new Intl.NumberFormat(LANG, o).format(n);
const money = (n) => num(n, { style: 'currency', currency: 'DKK', maximumFractionDigits: 0 });
const day = (d, o = { day: 'numeric', month: 'short' }) => new Intl.DateTimeFormat(LANG, o).format(new Date(d));
// Whole sentences per plural form, so they translate: plural(3, { one: '{n} user', other: '{n} users' }).
const plural = (n, forms) => (forms[new Intl.PluralRules(LANG).select(n)] || forms.other).replace('{n}', num(n));
const ago = (min) => { const [v, u] = min < 60 ? [min, 'minute'] : min < 1440 ? [min / 60, 'hour'] : [min / 1440, 'day']; return new Intl.RelativeTimeFormat(LANG, { numeric: 'auto', style: 'short' }).format(-Math.round(v), u); };
// An email address breaks at the @ first, never one letter before the end.
const addr = (s) => esc(s).replace('@', '<wbr>@');
const initials = (n) => n.split(' ').map((p) => p[0]).slice(0, 2).join('');
const attrs = (o) => Object.entries(o || {}).map(([k, v]) => (v === true ? ' ' + k : v === false || v == null ? '' : ' ' + k + '="' + esc(v) + '"')).join('');

/* ---- markup helpers: each returns a string ---- */
// o.disabled sets aria-disabled: the button keeps keyboard focus, and the click listener ignores it.
const off = (o) => ({ 'aria-disabled': o.disabled ? 'true' : null });
const btn = (label, act, o = {}) => '<button type="' + (o.type || 'button') + '" class="btn ' + (o.cls || '') + '"' + attrs({ 'data-act': act, 'data-id': o.id, ...off(o), ...o.attrs }) + '>' + (o.icon ? svg(o.icon) : '') + esc(label) + '</button>';
const iconBtn = (label, icon, act, o = {}) => '<button type="button" class="icon-btn ' + (o.cls || '') + '"' + attrs({ 'aria-label': label, 'data-tip': label, 'data-act': act, 'data-id': o.id, ...off(o), ...o.attrs }) + '>' + svg(icon) + '</button>';
const menuBtn = (label, menu, id, o = {}) => '<button type="button" class="' + (o.text ? 'btn' : 'icon-btn') + ' ' + (o.cls || '') + '"' + attrs({ 'aria-label': o.text ? null : label, 'aria-haspopup': 'menu', 'aria-expanded': 'false', 'data-menu': menu, 'data-id': id }) + '>' + (o.text ? esc(o.text) + svg('down') : svg(o.icon || 'dots')) + '</button>';
const tag = (label, tone = '') => '<span class="tag ' + tone + '">' + esc(label) + '</span>';
const avatar = (name, cls = '') => '<span class="av ' + cls + '" aria-hidden="true">' + esc(initials(name)) + '</span>';
const DOTS = { ok: 'OK', warn: 'Attention', bad: 'Failing', off: 'Off' };
const dot = (s, label = DOTS[s]) => '<span class="dot ' + s + '" aria-hidden="true"></span><span class="sr">' + label + '</span>';
const meter = (pct, label, c) => '<span class="meter" role="img" aria-label="' + esc(label) + '"><i style="--w:' + Math.min(100, pct).toFixed(1) + '%' + (c ? ';--c:' + c : '') + '"></i></span>';
const note = (html, tone = '', icon = 'info') => '<div class="note ' + tone + '">' + svg(icon) + '<div>' + html + '</div></div>';
const empty = ({ icon = 'search', title, text, act, label, id, primary = true }) => '<div class="empty">' + svg(icon) + '<h2>' + esc(title) + '</h2><p>' + esc(text) + '</p>' + (act ? btn(label, act, { cls: primary ? 'primary' : '', id }) : '') + '</div>';
const pageHead = (title, lead, actions = '') => '<div class="head"><div><h1 tabindex="-1">' + esc(title) + '</h1>' + (lead ? '<p class="lead">' + esc(lead) + '</p>' : '') + '</div>' + (actions ? '<div class="actions">' + actions + '</div>' : '') + '</div>';
const cardHead = (title, sub = '', right = '') => '<div class="card-head"><div><h2>' + esc(title) + '</h2>' + (sub ? '<p class="small">' + esc(sub) + '</p>' : '') + '</div>' + right + '</div>';
const card = (html, cls = '') => '<section class="card ' + cls + '">' + html + '</section>';
const kpi = (label, val, foot, right = '') => card('<div class="lab"><h2>' + esc(label) + '</h2>' + right + '</div><p class="val">' + esc(val) + '</p><p class="foot">' + esc(foot) + '</p>', 'kpi');
const seg = (label, act, items, value) => '<div class="seg" role="group" aria-label="' + esc(label) + '">' + items.map(([v, t]) => '<button type="button" data-act="' + act + '" data-id="' + esc(v) + '" aria-pressed="' + (String(v) === String(value)) + '">' + esc(t) + '</button>').join('') + '</div>';
const skeleton = () => '<div class="page" aria-hidden="true"><div class="stack tight"><span class="sk" style="width:220px;height:30px"></span><span class="sk" style="width:min(340px,80%)"></span></div><div class="grid">' + '<div class="card stack"><span class="sk" style="width:40%"></span><span class="sk" style="width:70%;height:26px"></span></div>'.repeat(4) + '</div><div class="card stack">' + '<span class="sk" style="height:22px"></span>'.repeat(7) + '</div></div>';
const spark = (vals, label) => { const mx = Math.max(...vals); const mn = Math.min(...vals); return '<svg viewBox="0 0 80 24" width="80" height="24" role="img" aria-label="' + esc(label) + '"><polyline fill="none" stroke="var(--ds-series-2)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" points="' + vals.map((v, i) => (2 + (i / (vals.length - 1)) * 76).toFixed(1) + ',' + (21 - ((v - mn) / (mx - mn || 1)) * 18).toFixed(1)).join(' ') + '"/></svg>'; };

// Search box with a visible icon, so the placeholder is free to show an example.
const findBox = (act, value, o) => '<span class="find-in">' + svg('search') + '<input class="in q" type="search"' + attrs({ 'data-act': act, 'data-id': o.id, value, placeholder: o.placeholder, 'aria-label': o.label, autocomplete: 'off' }) + '></span>';

// Form field. rules: required (message), min (length), check: 'email' | 'url' | 'number'.
let fieldNo = 0;
const field = (label, name, o = {}) => {
  const id = 'f' + (fieldNo += 1) + '-' + name;
  const common = attrs({ id, name, 'data-req': o.required, 'data-min': o.min, 'data-check': o.check, 'data-label': label, 'aria-required': o.required ? 'true' : null, 'aria-describedby': o.hint ? id + '-h' : null, autocomplete: o.autocomplete, inputmode: o.inputmode, placeholder: o.placeholder, 'data-act': o.act, autofocus: o.autofocus, ...o.attrs });
  const control = o.options
    ? '<select class="in"' + common + '>' + o.options.map((x) => { const [v, t] = Array.isArray(x) ? x : [x, x]; return '<option value="' + esc(v) + '"' + (String(v) === String(o.value) ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select>'
    : o.rows ? '<textarea class="in" rows="' + o.rows + '"' + common + '>' + esc(o.value) + '</textarea>'
    : '<input class="in" type="' + (o.type || 'text') + '" value="' + esc(o.value) + '"' + common + '>';
  return '<div class="field"><label for="' + id + '">' + esc(label) + (o.optional ? ' <span class="muted small">(optional)</span>' : '') + '</label>' + (o.hint ? '<p class="hint" id="' + id + '-h">' + esc(o.hint) + '</p>' : '') + control + '</div>';
};
const toggle = (title, sub, name, on, o = {}) => '<label class="set"><span><b>' + esc(title) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span><input type="checkbox" role="switch"' + attrs({ name, checked: on, 'data-act': o.act, 'data-id': o.id, disabled: o.disabled }) + '></label>';
const radios = (legend, name, items, value, o = {}) => '<fieldset><legend class="legend' + (o.hideLegend ? ' sr' : '') + '" style="margin-bottom:8px">' + esc(legend) + '</legend><div class="choices">' + items.map(([v, t, s]) => '<label class="choice"><input type="radio"' + attrs({ name, value: v, checked: v === value, 'data-act': o.act }) + '><span><b>' + esc(t) + '</b>' + (s ? '<small>' + esc(s) + '</small>' : '') + '</span></label>').join('') + '</div></fieldset>';

/* ---- app: call once per root ---- */
function createApp(root, cfg) {
  const app = root.querySelector('.app');
  const view = root.querySelector('.view');
  const $ = (s, el = root) => el.querySelector(s);
  const $$ = (s, el = root) => [...el.querySelectorAll(s)];
  const uid = 'k' + Math.random().toString(36).slice(2, 8);
  const layer = (html) => { app.insertAdjacentHTML('beforeend', html); return app.lastElementChild; };
  let token = 0; // counts page changes, so late loads and closing dialogs know the page moved on
  const live = layer('<p class="sr" role="status" aria-live="polite"></p>');
  const toasts = layer('<div class="toasts" role="region" aria-label="Notifications"></div>');
  // An open dialog makes the page behind it inert, so the message goes to the dialog's own region.
  const say = (t) => { live.textContent = ''; setTimeout(() => { const d = $$('dialog[open]').pop(); ((d && $('.sr[role="status"]', d)) || live).textContent = t; }, 60); };
  let typing;
  const sayLater = (t) => { clearTimeout(typing); typing = setTimeout(() => say(t), 500); }; // while someone types
  const isRtl = () => getComputedStyle(root).direction === 'rtl';
  // Every user action also leaves the component as an event, so real code can listen for it.
  const emit = (type, detail = {}) => root.dispatchEvent(new CustomEvent('app:' + type, { bubbles: true, detail }));
  const visible = (el) => el && el.getClientRects().length > 0;

  /* paint: replace markup and keep keyboard focus and the text caret where they were */
  const keyOf = (el) => (el && root.contains(el) ? [el.dataset.act, el.dataset.menu, el.dataset.id, el.dataset.nav, el.name, el.dataset.tab].filter(Boolean).join('|') : '');
  const refocus = (key, fallback) => {
    const t = key && $$('[data-act],[data-menu],[data-nav],[data-tab],[name]').find((el) => visible(el) && !el.disabled && keyOf(el) === key);
    const to = t || fallback || $('h1', view);
    if (to) to.focus({ preventScroll: true });
    return to;
  };
  // Text someone typed but has not sent yet also survives, and so does the position of inner scrollers. fresh: a new page, so nothing carries over.
  const drafts = (host) => new Map($$('input[name],textarea[name],select[name]', host).filter((el) => !/^(range|checkbox|radio|hidden)$/.test(el.type)).map((el) => [[el.form && el.form.dataset.act, el.form && el.form.dataset.id, el.name].join('|'), el]));
  const edited = (el) => (el.options ? ![...el.options].some((o) => o.selected && o.defaultSelected) && [...el.options].some((o) => o.defaultSelected) : el.value !== el.defaultValue);
  const SCROLLS = '.table, .board, .seg, .tabs, nav, .scroll';
  const paint = (host, html, fresh) => {
    const a = document.activeElement;
    const inside = host.contains(a);
    const key = inside ? keyOf(a) : '';
    let caret = null;
    if (inside) try { caret = a.selectionStart; } catch { caret = null; }
    const typed = fresh ? [] : [...drafts(host)].filter(([, el]) => edited(el)).map(([k, el]) => [k, el.value]);
    const at = fresh ? [] : $$(SCROLLS, host).map((el) => [el.scrollLeft, el.scrollTop]);
    host.innerHTML = html;
    if (at.some(([x, y]) => x || y)) { const now = $$(SCROLLS, host); if (now.length === at.length) now.forEach((el, i) => { [el.scrollLeft, el.scrollTop] = at[i]; }); }
    if (typed.length) { const now = drafts(host); typed.forEach(([k, v]) => { if (now.has(k)) now.get(k).value = v; }); }
    if (!inside) return;
    const t = refocus(key);
    if (caret != null && t && t.setSelectionRange) try { t.setSelectionRange(caret, caret); } catch { /* not a text field */ }
  };

  /* toasts: a plain confirmation leaves after 6 s (paused on hover and focus). One with Undo or its own
     icon (info, alert) says something the person must act on, so it stays until it is dismissed. */
  const toast = (text, o = {}) => {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = svg(o.icon || 'check') + '<span>' + esc(text) + '</span>' + (o.undo ? '<button type="button" class="btn sm">Undo</button>' : '') + '<button type="button" class="icon-btn" aria-label="Dismiss notification">' + svg('x') + '</button>';
    let timer; const stays = o.undo || o.icon;
    const close = () => { clearTimeout(timer); const had = el.contains(document.activeElement); el.remove(); if (had) refocus(''); };
    const wait = () => { if (!stays) timer = setTimeout(close, 6000); };
    el.lastElementChild.addEventListener('click', close);
    if (o.undo) $('.btn', el).addEventListener('click', () => { o.undo(); close(); say('Undone'); });
    ['pointerenter', 'focusin'].forEach((e) => el.addEventListener(e, () => clearTimeout(timer)));
    ['pointerleave', 'focusout'].forEach((e) => el.addEventListener(e, wait));
    if (stays) el.dataset.stays = '';
    toasts.append(el);
    $$('.toast:not([data-stays])', toasts).slice(0, Math.max(0, toasts.children.length - 3)).forEach((x) => { if (x !== el) x.remove(); });
    toasts.scrollTop = toasts.scrollHeight;
    say(text + (o.undo ? '. Undo is available' : ''));
    wait();
  };

  /* validation: on submit, then live on the fields that failed */
  const RULES = { email: [/^\S+@\S+\.\S+$/, 'Enter an email address like name@example.com'], url: [/^https?:\/\/\S+\.\S+/, 'Enter a web address that starts with https://'], number: [/^\d+([.,]\d+)?$/, 'Enter a number, for example 1500'] };
  const problem = (el) => {
    const v = el.type === 'checkbox' ? (el.checked ? 'on' : '') : el.value.trim();
    if (!v) return el.dataset.req || '';
    if (el.dataset.min && v.length < Number(el.dataset.min)) return 'Use at least ' + el.dataset.min + ' characters';
    const r = RULES[el.dataset.check];
    return r && !r[0].test(v) ? r[1] : '';
  };
  const mark = (el, msg) => {
    const id = el.id + '-e';
    const old = root.querySelector('#' + CSS.escape(id));
    if (old) old.remove();
    const ids = (el.getAttribute('aria-describedby') || '').split(' ').filter((x) => x && x !== id);
    if (msg) { el.setAttribute('aria-invalid', 'true'); el.insertAdjacentHTML('beforebegin', '<p class="err" id="' + id + '">' + esc(msg) + '</p>'); ids.push(id); } else el.removeAttribute('aria-invalid');
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' ')); else el.removeAttribute('aria-describedby');
  };
  const validate = (form) => {
    const bad = $$('[data-req],[data-min],[data-check]', form).filter((el) => { const m = problem(el); mark(el, m); return m; });
    const old = $('.summary', form);
    if (old) old.remove();
    if (!bad.length) return true;
    if (form.dataset.summary != null) {
      form.insertAdjacentHTML('afterbegin', '<div class="summary" tabindex="-1" role="alert"><h2>There is a problem</h2><ul>' + bad.map((el) => '<li><button type="button" class="link" data-jump="' + el.id + '">' + esc(problem(el)) + '</button></li>').join('') + '</ul></div>');
      $('.summary', form).focus();
    } else bad[0].focus();
    return false;
  };
  // Problems only the server or the data can know: refuse(form, { email: 'That person is already here' }).
  // A key that is not a field becomes a message at the top. onOk of a dialog can return the same object.
  const refuse = (form, problems) => {
    const old = $('.summary', form); if (old) old.remove();
    Object.entries(problems).forEach(([name, msg], i) => {
      const el = form.elements[name];
      if (el && el.id) { mark(el, msg); if (!i) el.focus(); return; }
      ($('.dlg-body', form) || form).insertAdjacentHTML('afterbegin', '<div class="summary" tabindex="-1" role="alert">' + esc(msg) + '</div>');
      $('.summary', form).focus();
    });
  };
  const values = (form) => Object.fromEntries(new FormData(form));

  /* dialog and side sheet on the native element: focus trap, Escape and inert page come for free */
  const dialog = (o) => {
    const from = document.activeElement;
    const key = keyOf(from);
    const at = token;
    const d = document.createElement('dialog');
    d.className = [o.wide && 'wide', o.sheet && 'sheet', o.cls].filter(Boolean).join(' ');
    const id = uid + '-d' + (fieldNo += 1);
    d.setAttribute('aria-labelledby', id);
    d.innerHTML = '<form class="dlg" novalidate><header><h2 id="' + id + '">' + esc(o.title) + '</h2>' + iconBtn('Close', 'x', null, { attrs: { 'data-close': '', 'data-tip': null } }) + '</header><div class="dlg-body">' + (o.text ? '<p>' + esc(o.text) + '</p>' : '') + (o.body || '') + '</div>' +
      (o.ok || o.foot ? '<footer>' + (o.foot || '') + (o.ok ? '<button type="button" class="btn" data-close>' + esc(o.cancel || 'Cancel') + '</button><button type="submit" class="btn ' + (o.danger ? 'danger' : 'primary') + '">' + esc(o.ok) + '</button>' : '') + '</footer>' : '') + '</form><p class="sr" role="status"></p>';
    app.append(d);
    const form = $('form', d);
    let dirty = false;
    form.addEventListener('input', () => { dirty = true; });
    form.addEventListener('submit', (e) => { e.preventDefault(); e.stopPropagation(); if (!validate(form)) return; const r = o.onOk && o.onOk(values(form), form); if (r && typeof r === 'object') refuse(form, r); else if (r !== false) d.close('ok'); });
    d.addEventListener('click', (e) => { if (e.target.closest('[data-close]') || (e.target === d && !dirty)) d.close(); });
    d.addEventListener('close', () => { d.remove(); if (o.onClose) o.onClose(); if (token !== at) refocus(''); else if (visible(from) && !from.disabled) from.focus({ preventScroll: true }); else refocus(key); });
    d.showModal();
    const first = o.danger ? $('footer [data-close]', d) : $('[autofocus], .dlg-body input, .dlg-body select, .dlg-body textarea', d);
    if (first) first.focus();
    if (o.onOpen) o.onOpen(d);
    return d;
  };
  // Destructive and irreversible only, because its button is red. Use dialog({ ok }) to confirm anything else,
  // and toast(text, { undo }) for what can be reversed. Never offer Undo for work that has already started.
  const confirm = (title, text, ok, onOk, body = '') => dialog({ title, text, ok, onOk, body, danger: true });

  /* menu button: one floating menu in its own layer, so scroll containers never clip it */
  let menu = null;
  const closeMenu = (focus) => { if (!menu) return; const { el, from } = menu; menu = null; el.remove(); from.setAttribute('aria-expanded', 'false'); if (focus) from.focus(); };
  const place = (el, from, gap = 4) => {
    const r = from.getBoundingClientRect(); const a = app.getBoundingClientRect(); const w = el.offsetWidth; const h = el.offsetHeight;
    const below = r.bottom - a.top + gap;
    el.style.top = (below + h > a.height - 8 ? Math.max(8, r.top - a.top - h - gap) : below) + 'px';
    el.style.left = Math.max(8, Math.min(r.left - a.left + (el.classList.contains('tip') ? (r.width - w) / 2 : r.width > w || isRtl() ? 0 : r.width - w), a.width - w - 8)) + 'px';
  };
  const openMenu = (from, last) => {
    if (menu && menu.from === from) { closeMenu(true); return; }
    closeMenu();
    hideTip();
    const items = cfg.menus[from.dataset.menu](from.dataset.id);
    const el = layer('<div class="menu" role="menu" aria-label="' + esc(from.getAttribute('aria-label') || from.textContent) + '">' + items.map((i) => (i === '-' ? '<hr role="separator">' : '<button type="button" role="menuitem" tabindex="-1"' + (i.danger ? ' class="is-danger"' : '') + '>' + (i.icon ? svg(i.icon) : '') + esc(i.label) + '</button>')).join('') + '</div>');
    menu = { el, from };
    from.setAttribute('aria-expanded', 'true');
    place(el, from);
    const bs = $$('[role="menuitem"]', el);
    const real = items.filter((i) => i !== '-');
    bs.forEach((b, i) => b.addEventListener('click', () => { closeMenu(true); real[i].run(); }));
    el.addEventListener('keydown', (e) => {
      const i = bs.indexOf(document.activeElement);
      const to = { ArrowDown: (i + 1) % bs.length, ArrowUp: (i - 1 + bs.length) % bs.length, Home: 0, End: bs.length - 1 }[e.key];
      if (to != null) { e.preventDefault(); bs[to].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeMenu(true); }
      else if (e.key === 'Tab') closeMenu(true);
      else if (e.key.length === 1 && /\S/.test(e.key)) { const m = [...bs.slice(i + 1), ...bs].find((b) => b.textContent.trim().toLowerCase().startsWith(e.key.toLowerCase())); if (m) m.focus(); }
    });
    bs[last ? bs.length - 1 : 0].focus();
  };

  /* tooltips for icon-only controls, on hover and on keyboard focus */
  let tip = null;
  const hideTip = () => { if (tip) { tip.remove(); tip = null; } };
  const showTip = (el) => { hideTip(); if (!el || (menu && menu.from === el) || el.closest('dialog')) return; if (el.dataset.tipWhen && !root.matches(el.dataset.tipWhen)) return; tip = layer('<div class="tip" aria-hidden="true">' + esc(el.dataset.tip) + '</div>'); place(tip, el, 6); };
  root.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') showTip(e.target.closest('[data-tip]')); });
  root.addEventListener('pointerleave', hideTip);
  root.addEventListener('focusin', (e) => { const t = e.target.closest('[data-tip]'); if (t && t.matches(':focus-visible')) showTip(t); else hideTip(); });
  root.addEventListener('focusout', hideTip);

  /* tabs: arrows, Home and End move and activate */
  const tabs = (label, act, items, value) => '<div class="tabs" role="tablist" aria-label="' + esc(label) + '">' + items.map(([v, t]) => '<button type="button" role="tab" id="' + uid + '-t-' + act + v + '" aria-controls="' + uid + '-p-' + act + '" data-act="' + act + '" data-id="' + v + '" aria-selected="' + (v === value) + '"' + (v === value ? '' : ' tabindex="-1"') + '>' + esc(t) + '</button>').join('') + '</div>';
  const panel = (act, value, html) => '<div role="tabpanel" id="' + uid + '-p-' + act + '" aria-labelledby="' + uid + '-t-' + act + value + '">' + html + '</div>';

  /* data table: search, facets, sort, selection with bulk actions, paging, row menu */
  const T = {};
  const csv = (rows, cols) => [cols.map((c) => c.label), ...rows.map((r) => cols.map((c) => (c.text ? c.text(r) : r[c.k])))].map((l) => l.map((v) => { const s = String(v ?? ''); return '"' + (/^[=+\-@]/.test(s) ? "'" : '') + s.replace(/"/g, '""') + '"'; }).join(',')).join('\r\n');
  const save = (name, text, type = 'text/csv') => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  const tstate = (n) => (T[n] ||= { q: '', f: {}, key: cfg.tables[n].sort || cfg.tables[n].cols[0].k, dir: cfg.tables[n].dir || 1, page: 0, size: cfg.tables[n].size || 8, sel: new Set() });
  const trows = (n) => {
    const spec = cfg.tables[n]; const s = tstate(n); const q = s.q.trim().toLowerCase();
    const col = spec.cols.find((c) => c.k === s.key); const val = (r) => (col.sort ? col.sort(r) : r[s.key]);
    return spec.rows().filter((r) => (!q || spec.find(r).toLowerCase().includes(q)) && (spec.filters || []).every((f) => !s.f[f.k] || String(r[f.k]) === s.f[f.k]))
      .sort((a, b) => { const x = val(a); const y = val(b); return (typeof x === 'string' ? x.localeCompare(y, LANG) : x - y) * s.dir; });
  };
  const tbody = (n) => {
    const spec = cfg.tables[n]; const s = tstate(n); const all = trows(n);
    const pages = Math.max(1, Math.ceil(all.length / s.size)); s.page = Math.min(s.page, pages - 1);
    const from = s.page * s.size; const rows = all.slice(from, from + s.size);
    const on = rows.filter((r) => s.sel.has(r.id)).length;
    if (!all.length) return s.q || Object.values(s.f).some(Boolean)
      ? empty({ title: 'No ' + spec.noun.other + ' match' + (s.q ? ' “' + s.q + '”' : ' these filters'), text: 'Try a different word, or clear the filters to see everything again.', act: 't-reset', label: 'Clear filters', id: n, primary: false })
      : empty(spec.empty);
    return (spec.bulk && s.sel.size ? '<div class="bulk"><b>' + plural(s.sel.size, { one: '{n} selected', other: '{n} selected' }) + '</b>' + spec.bulk.map(([label, act]) => btn(label, act, { cls: 'sm', id: n })).join('') + btn('Clear selection', 't-clear', { cls: 'sm quiet', id: n }) + '</div>' : '') +
      '<div class="table" role="region" tabindex="0" aria-label="' + esc(spec.label) + ', table"><table><thead><tr>' +
      (spec.bulk ? '<th scope="col" class="c-check"><label><input type="checkbox" data-act="t-all" data-id="' + n + '"' + (on && on === rows.length ? ' checked' : '') + (on && on < rows.length ? ' data-mixed' : '') + '><span class="sr">Select all on this page</span></label></th>' : '') +
      spec.cols.map((c) => '<th scope="col" class="' + (c.num ? 'num ' : '') + (c.hide ? 'hide-sm' : '') + '"' + (c.nosort ? '' : ' aria-sort="' + (s.key === c.k ? (s.dir > 0 ? 'ascending' : 'descending') : 'none') + '"') + '>' + (c.nosort ? esc(c.label) : '<button type="button" class="sort" data-act="t-sort" data-id="' + n + ':' + c.k + '">' + esc(c.label) + '</button>') + '</th>').join('') +
      (spec.menu ? '<th scope="col" class="c-act"><span class="sr">Actions</span></th>' : '') + '</tr></thead><tbody>' +
      rows.map((r) => '<tr class="' + (s.sel.has(r.id) ? 'is-sel' : '') + '">' +
        (spec.bulk ? '<td class="c-check"><label><input type="checkbox" data-act="t-row" data-id="' + n + ':' + r.id + '"' + (s.sel.has(r.id) ? ' checked' : '') + '><span class="sr">Select ' + esc(spec.name(r)) + '</span></label></td>' : '') +
        spec.cols.map((c, i) => { const el = i ? 'td' : 'th'; return '<' + el + (i ? '' : ' scope="row"') + ' class="' + (c.num ? 'num ' : '') + (c.hide ? 'hide-sm' : '') + '">' + (c.cell ? c.cell(r) : esc(r[c.k])) + '</' + el + '>'; }).join('') +
        (spec.menu ? '<td class="c-act">' + menuBtn('Actions for ' + spec.name(r), spec.menu, r.id) + '</td>' : '') + '</tr>').join('') + '</tbody></table></div>' +
      '<div class="pager"><span class="num">' + num(from + 1) + ' to ' + num(from + rows.length) + ' of ' + plural(all.length, { one: '{n} ' + spec.noun.one, other: '{n} ' + spec.noun.other }) + '</span>' +
      (spec.rows().length > (spec.size || 8) ? '<div class="row"><label class="row"><span class="hide-sm">Rows per page</span><select class="in" data-act="t-size" data-id="' + n + '" aria-label="Rows per page">' + [spec.size || 8, 16, 32].map((x) => '<option' + (x === s.size ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></label>' + iconBtn('Previous page', 'left', 't-prev', { id: n, cls: 'line', disabled: !s.page }) + '<span class="num">' + (s.page + 1) + ' of ' + pages + '</span>' + iconBtn('Next page', 'right', 't-next', { id: n, cls: 'line', disabled: s.page >= pages - 1 }) + '</div>' : '') + '</div>';
  };
  const table = (n) => {
    const spec = cfg.tables[n]; const s = tstate(n);
    return '<div data-table="' + n + '"><div class="tools">' + findBox('t-q', s.q, { id: n, placeholder: spec.placeholder, label: 'Search ' + spec.noun.other }) +
      (spec.filters || []).map((f) => '<select class="in" data-act="t-f" data-id="' + n + ':' + f.k + '" aria-label="' + esc(f.label) + '"><option value="">' + esc(f.all) + '</option>' + f.options.map((o) => '<option' + (s.f[f.k] === o ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>').join('') +
      '<button type="button" class="btn quiet" data-act="t-reset" data-id="' + n + '"' + (s.q || Object.values(s.f).some(Boolean) ? '' : ' hidden') + '>Clear filters</button></div><div data-body>' + tbody(n) + '</div></div>';
  };
  // A scroller that hides something at its far edge gets .is-more, which fades that edge.
  const edges = () => $$('.table, .seg, .tabs, .board').forEach((el) => el.classList.toggle('is-more', el.scrollWidth - el.clientWidth - Math.abs(el.scrollLeft) > 2));
  const mixed = () => { $$('[data-mixed]').forEach((el) => { el.indeterminate = true; }); edges(); };
  const redraw = (n, announce) => {
    const host = $('[data-table="' + n + '"]'); if (!host) return;
    const s = tstate(n);
    $('.tools [data-act="t-reset"]', host).hidden = !(s.q || Object.values(s.f).some(Boolean));
    paint($('[data-body]', host), tbody(n)); mixed();
    if (announce) say(plural(trows(n).length, { one: '{n} result', other: '{n} results' }));
  };
  const tableActs = {
    't-q': (el) => { const s = tstate(el.dataset.id); s.q = el.value; s.page = 0; redraw(el.dataset.id); sayLater(plural(trows(el.dataset.id).length, { one: '{n} result', other: '{n} results' })); },
    't-f': (el) => { const [n, k] = el.dataset.id.split(':'); const s = tstate(n); s.f[k] = el.value; s.page = 0; redraw(n, true); },
    't-reset': (el) => { const n = el.dataset.id; Object.assign(tstate(n), { q: '', f: {}, page: 0 }); $$('.tools .in', $('[data-table="' + n + '"]')).forEach((x) => { x.value = ''; }); redraw(n, true); $('[data-table="' + n + '"] .q').focus(); },
    't-sort': (el) => { const [n, k] = el.dataset.id.split(':'); const s = tstate(n); s.dir = s.key === k ? -s.dir : 1; s.key = k; redraw(n); },
    't-size': (el) => { const s = tstate(el.dataset.id); s.size = Number(el.value); s.page = 0; redraw(el.dataset.id); },
    't-prev': (el) => { tstate(el.dataset.id).page -= 1; redraw(el.dataset.id); },
    't-next': (el) => { tstate(el.dataset.id).page += 1; redraw(el.dataset.id); },
    't-row': (el) => { const [n, id] = el.dataset.id.split(':'); const s = tstate(n).sel; const k = cfg.tables[n].rows().find((r) => String(r.id) === id).id; if (el.checked) s.add(k); else s.delete(k); redraw(n); },
    't-all': (el) => { const n = el.dataset.id; const s = tstate(n); trows(n).slice(s.page * s.size, (s.page + 1) * s.size).forEach((r) => (el.checked ? s.sel.add(r.id) : s.sel.delete(r.id))); redraw(n); },
    't-clear': (el) => { tstate(el.dataset.id).sel.clear(); redraw(el.dataset.id); },
  };

  /* command palette: combobox with a listbox, focus stays in the input */
  const palette = () => {
    const from = document.activeElement;
    const d = document.createElement('dialog');
    d.className = 'palette';
    d.setAttribute('aria-label', 'Search and commands');
    d.innerHTML = '<div class="find">' + svg('search') + '<input type="text" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="' + uid + '-pl" aria-label="Search pages, records and actions" placeholder="Search pages, records and actions" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div><div role="listbox" id="' + uid + '-pl" aria-label="Results"></div><p class="none" hidden></p><p class="sr" role="status"></p>';
    app.append(d);
    const input = $('input', d); const box = $('[role="listbox"]', d);
    let shown = []; let at = 0;
    const pick = () => { $$('[role="option"]', box).forEach((o, i) => o.setAttribute('aria-selected', String(i === at))); const o = $$('[role="option"]', box)[at]; if (o) { input.setAttribute('aria-activedescendant', o.id); o.scrollIntoView({ block: 'nearest' }); } else input.removeAttribute('aria-activedescendant'); };
    const draw = () => {
      const q = input.value.trim().toLowerCase();
      shown = cfg.commands(q).filter((c) => !q || (c.label + ' ' + (c.hint || '') + ' ' + c.group).toLowerCase().includes(q)).slice(0, 24); at = 0;
      const groups = [...new Set(shown.map((c) => c.group))]; shown.sort((a, b) => groups.indexOf(a.group) - groups.indexOf(b.group));
      box.innerHTML = groups.map((g) => '<div role="group" aria-label="' + esc(g) + '"><span aria-hidden="true">' + esc(g) + '</span>' + shown.map((c, i) => (c.group === g ? '<div role="option" id="' + uid + '-o' + i + '" data-i="' + i + '">' + svg(c.icon || 'right') + esc(c.label) + (c.hint ? '<small>' + esc(c.hint) + '</small>' : '') + '</div>' : '')).join('') + '</div>').join('');
      const none = $('.none', d); none.hidden = box.hidden = false; (shown.length ? none : box).hidden = true; input.setAttribute('aria-expanded', String(!!shown.length));
      none.textContent = 'No results for “' + input.value + '”. Try a page name or a person.';
      pick();
    };
    let chosen = null;
    const run = (i) => { chosen = shown[i]; if (chosen) d.close(); };
    input.addEventListener('input', () => { draw(); sayLater(plural(shown.length, { one: '{n} result', other: '{n} results' })); });
    input.addEventListener('keydown', (e) => {
      const to = { ArrowDown: (at + 1) % shown.length, ArrowUp: (at - 1 + shown.length) % shown.length }[e.key];
      if (to != null && shown.length) { e.preventDefault(); at = to; pick(); } else if (e.key === 'Enter') { e.preventDefault(); run(at); }
    });
    box.addEventListener('click', (e) => { const o = e.target.closest('[data-i]'); if (o) run(Number(o.dataset.i)); });
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => { d.remove(); if (visible(from)) from.focus({ preventScroll: true }); if (chosen) chosen.run(); });
    d.showModal(); draw(); input.focus();
  };

  /* router: in memory by default. data-router="hash" on the root gives real URLs and a working Back button. */
  const useHash = root.dataset.router === 'hash';
  let route = { page: '', id: '' };
  const seen = {}; // scroll position per page, so Back returns to the row you left
  let going = false;
  const render = (fresh) => {
    const p = cfg.pages[route.page] || cfg.pages.notFound;
    root.dataset.page = route.page;
    paint(view, p.render(route.id), fresh === true); mixed();
    if (p.mount) p.mount(route.id);
  };
  const show = (page, id = '', focus = true, back = false) => {
    const known = cfg.pages[page] && page !== 'notFound';
    // cfg.leave(proceed) returns false to hold the page back, for example while a form has unsaved changes.
    if (cfg.leave && route.page && cfg.leave(() => go(page, id, focus)) === false) { if (useHash) history.replaceState(null, '', '#/' + route.page + (route.id ? '/' + route.id : '')); return; }
    closeMenu(); hideTip();
    if (route.page) seen[route.page + '/' + route.id] = view.scrollTop;
    route = { page: known ? page : 'notFound', id };
    const p = cfg.pages[route.page];
    const parent = p.parent || route.page;
    $$('[data-nav]').forEach((a) => { if (a.closest('.view')) return; if (a.dataset.nav === parent) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (cfg.onRoute) cfg.onRoute(route, p);
    if (useHash) document.title = p.title + (cfg.name ? ', ' + cfg.name : '');
    const mine = (token += 1);
    const done = () => { if (mine !== token) return; view.removeAttribute('aria-busy'); const was = document.activeElement; render(true); view.scrollTop = back ? seen[route.page + '/' + route.id] || 0 : 0; const now = document.activeElement; if (focus && (now === was || !view.contains(now))) { const h = $('h1', view); if (h) h.focus({ preventScroll: true }); } }; // a page that focuses its own field in mount() keeps it
    // cfg.load(page, id) may return a promise: the page shows a skeleton, then content or an error with a retry.
    const wait = cfg.load && cfg.load(route.page, route.id);
    if (!wait || !wait.then) { done(); return; }
    view.setAttribute('aria-busy', 'true'); view.innerHTML = skeleton(); say('Loading ' + p.title);
    wait.then(done, () => {
      if (mine !== token) return;
      view.removeAttribute('aria-busy');
      view.innerHTML = '<div class="page">' + pageHead(p.title) + '<div role="alert">' + empty({ icon: 'alert', title: 'Unable to load ' + p.title.toLowerCase(), text: 'Check your connection and try again. Nothing you saved is lost.', act: 'k-retry', label: 'Try again' }) + '</div></div>';
      if (focus) $('h1', view).focus({ preventScroll: true });
    });
  };
  const go = (page, id = '', focus = true) => {
    const h = '#/' + page + (id !== '' ? '/' + encodeURIComponent(id) : '');
    if (useHash && location.hash !== h) { going = true; location.hash = h; } else show(page, id, focus);
  };
  // A hash change that go() did not start is Back, Forward or a typed address.
  const fromHash = (focus) => { const back = !going; going = false; const [p, id = ''] = location.hash.replace(/^#\/?/, '').split('/'); show(p || cfg.start, decodeURIComponent(id), focus, back); };

  /* one listener per event type; pages only declare data-act */
  const acts = { ...tableActs, 'k-retry': () => show(route.page, route.id), 'k-search': palette, ...cfg.actions };
  const isField = (el) => /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName);
  root.addEventListener('click', (e) => {
    const m = e.target.closest('[data-menu]');
    if (menu && !menu.el.contains(e.target) && !m) closeMenu();
    if (m) { openMenu(m); return; }
    const jump = e.target.closest('[data-jump]');
    if (jump) { const f = root.querySelector('#' + CSS.escape(jump.dataset.jump)); if (f) f.focus(); return; }
    const nav = e.target.closest('a[data-nav]');
    if (nav) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); const open = nav.closest('dialog'); if (open) open.close(); go(nav.dataset.nav, nav.dataset.id || ''); return; }
    const t = e.target.closest('[data-act]');
    if (t && t.getAttribute('aria-disabled') === 'true') return;
    if (t && !isField(t) && t.tagName !== 'FORM' && acts[t.dataset.act]) acts[t.dataset.act](t, e);
  });
  root.addEventListener('input', (e) => {
    const t = e.target;
    if (t.getAttribute('aria-invalid')) mark(t, problem(t));
    if (t.dataset.act && /^(search|range|text)$/.test(t.type) && acts[t.dataset.act]) acts[t.dataset.act](t, e);
  });
  root.addEventListener('change', (e) => { const t = e.target; if (t.dataset.act && !/^(search|range|text)$/.test(t.type) && acts[t.dataset.act]) acts[t.dataset.act](t, e); });
  root.addEventListener('submit', (e) => { const f = e.target.closest('form'); e.preventDefault(); if (f.dataset.act && acts[f.dataset.act] && validate(f)) acts[f.dataset.act](f, e); });
  root.addEventListener('keydown', (e) => {
    const m = e.target.closest('[data-menu]');
    if (m && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); openMenu(m, e.key === 'ArrowUp'); return; }
    if (e.key === 'Escape') hideTip();
    if (e.target.getAttribute('role') === 'tab') {
      const list = $$('[role="tab"]', e.target.closest('[role="tablist"]')); const i = list.indexOf(e.target);
      const step = isRtl() ? -1 : 1; const at = (n) => (i + n + list.length) % list.length;
      const to = { ArrowRight: at(step), ArrowLeft: at(-step), Home: 0, End: list.length - 1 }[e.key];
      if (to != null) { e.preventDefault(); const key = keyOf(list[to]); list[to].click(); refocus(key); }
    }
  });
  view.addEventListener('scroll', () => { closeMenu(); hideTip(); edges(); }, { passive: true, capture: true });
  new ResizeObserver(edges).observe(view);
  document.addEventListener('keydown', (e) => {
    if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'k' || e.defaultPrevented || $('dialog[open]')) return;
    if (!root.contains(document.activeElement) && document.activeElement !== document.body) return;
    e.preventDefault(); palette();
  });
  const mod = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K';
  $$('[data-mod]').forEach((el) => { el.textContent = mod; });
  $$('[data-i]').forEach((el) => { el.outerHTML = svg(el.dataset.i); });
  const skip = $('.skip');
  if (skip) skip.addEventListener('click', () => { const h = $('h1', view); if (h) h.focus(); });

  const start = () => { if (useHash) { addEventListener('hashchange', () => fromHash(true)); fromHash(false); } else show(cfg.start, '', false); };
  return { root, app, view, $, $$, say, sayLater, emit, toast, dialog, confirm, tabs, panel, table, redraw, tstate, trows, csv, save, paint, render, go, start, validate, refuse, values, palette, route: () => route };
}
