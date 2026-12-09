'use strict';
// ===================== NASTAVENÍ =====================
const SUPABASE_URL = 'https://ojkrqvsavkslnpluobok.supabase.co';
const SUPABASE_KEY = 'sb_publishable_ufCLsd5k12G99xM9xlBiYw_pfX_87KG'; // veřejný klíč, patří do appky
const VRATIT_SEKUND = 10;
// Barva čáry podle zbývajícího podílu: zelená od ZELENA_OD, pod CERVENA_POD červená, mezi tím oranžová.
const ZELENA_OD = 0.5, CERVENA_POD = 0.2;
// Ikony (SVG 24×24, obrys): klíč → [název ve výběru, kresba].
const IKONY = {
  kosik: ['Košík', '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a1 1 0 0 0 1 .8h9.7a1 1 0 0 0 1-.8L21 7H6"/>'],
  dum: ['Dům', '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h14V9"/><path d="M10 20v-6h4v6"/>'],
  drogerie: ['Drogerie', '<path d="M9 2h5"/><path d="M12 2v4"/><path d="M9 6h6v3"/><rect x="6" y="9" width="12" height="13" rx="2.5"/><path d="M10 15h4"/>'],
  kocarek: ['Kočárek', '<path d="M13 3v8h8a8 8 0 0 0-8-8z"/><path d="M3 11h18a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z"/><path d="M3 11 2 7"/><circle cx="8" cy="20.5" r="1.5"/><circle cx="16" cy="20.5" r="1.5"/>'],
  rostlina: ['Rostlina', '<path d="M12 21v-9"/><path d="M12 12C12 7.5 9 5 4 5c0 4.5 3 7 8 7z"/><path d="M12 14.5c0-4 2.6-6.5 8-6.5 0 4-2.6 6.5-8 6.5z"/>'],
  auto: ['Auto', '<path d="M5 17H3.5a.5.5 0 0 1-.5-.5V12l2.2-5.2A1.3 1.3 0 0 1 6.4 6h11.2a1.3 1.3 0 0 1 1.2.8L21 12v4.5a.5.5 0 0 1-.5.5H19"/><path d="M3 12h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M9 17h6"/>'],
  tlapka: ['Tlapka', '<circle cx="5" cy="10.5" r="1.8"/><circle cx="9" cy="5.5" r="1.8"/><circle cx="15" cy="5.5" r="1.8"/><circle cx="19" cy="10.5" r="1.8"/><path d="M12 12c-2.8 0-6 4.2-6 6.6C6 20.6 7.6 21.5 9.5 21c1-.3 1.7-.6 2.5-.6s1.5.3 2.5.6c1.9.5 3.5-.4 3.5-2.4 0-2.4-3.2-6.6-6-6.6z"/>'],
  blesk: ['Blesk', '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'],
  paleta: ['Paleta', '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.8 2-1.9 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3c2.5 0 4.7-2 4.7-4.6C22 6.6 17.5 3 12 3z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>'],
  tricko: ['Tričko', '<path d="M8.5 3 3 6l2 5 2.5-1.2V21h9V9.8L19 11l2-5-5.5-3a3.5 3.5 0 0 1-7 0z"/>'],
  darek: ['Dárek', '<rect x="3" y="8" width="18" height="4.5" rx="1"/><path d="M5 12.5V21h14v-8.5"/><path d="M12 8v13"/><path d="M12 8C10.5 4.5 7 3.8 7 6.2 7 7.6 9 8 12 8zm0 0c1.5-3.5 5-4.2 5-1.8C17 7.6 15 8 12 8z"/>'],
  pribor: ['Příbor', '<path d="M4 2v6a3 3 0 0 0 3 3 3 3 0 0 0 3-3V2"/><path d="M7 2v20"/><path d="M19 15V2a5 5 0 0 0-4 5v6a2 2 0 0 0 2 2h2zm0 0v7"/>'],
  srdce: ['Srdce', '<path d="M12 20s-7-4.4-9-9.2C1.7 7.6 3.6 4 7 4c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.4 0 5.3 3.6 4 6.8C19 15.6 12 20 12 20z"/>'],
  kufr: ['Kufr', '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>'],
  mince: ['Mince', '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>'],
  kava: ['Hrnek', '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3c-.7.9-.7 2.1 0 3M12 3c-.7.9-.7 2.1 0 3"/>'],
  osoba: ['Postava', '<circle cx="12" cy="8" r="4"/><path d="M4.5 21c0-4.1 3.4-7 7.5-7s7.5 2.9 7.5 7"/>'],
  kniha: ['Kniha', '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3"/>'],
};
// Barvy dlaždic (jemné podbarvení). Červená chybí schválně: ta patří stavu „dochází peníze“.
const BARVY = {
  zelena: ['Zelená', '#2f9e5b'], modra: ['Modrá', '#3b7dd8'], tyrkys: ['Tyrkysová', '#17a39d'], ruzova: ['Růžová', '#e0609a'],
  olivova: ['Olivová', '#74a832'], indigo: ['Indigová', '#5b67d6'], okrova: ['Okrová', '#c48a2c'], zluta: ['Žlutá', '#d2ad12'],
  fialova: ['Fialová', '#8f5ad6'], nebeska: ['Nebeská', '#2a9fd6'], purpur: ['Purpurová', '#c04fbf'], oranzova: ['Oranžová', '#e07a2e'],
  seda: ['Šedá', '#8a8f98'],
};
const barvaHex = k => (BARVY[k] || BARVY.seda)[1];
// =====================================================

const $ = id => document.getElementById(id);
const cislo = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 0 });
const kc = n => (n < 0 ? '−' : '') + cislo.format(Math.abs(n));
const kcZn = n => (n > 0 ? '+' : '') + kc(n);
const datumFmt = new Intl.DateTimeFormat('cs-CZ', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
const mesicFmt = new Intl.DateTimeFormat('cs-CZ', { month: 'long', year: 'numeric' });
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ikonaSvg = (k, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${(IKONY[k] || IKONY.kosik)[1]}</svg>`;
const uuid = () => crypto.randomUUID ? crypto.randomUUID()
  : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
function parseKc(s) {
  const t = String(s).replace(/\s/g, '').replace('−', '-').replace(',', '.');
  return /^-?\d+(\.\d+)?$/.test(t) ? Math.round(parseFloat(t)) : NaN;
}
function lsCti(k, vychozi) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? vychozi; } catch (e) { return vychozi; } }
function lsPis(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

// ---------- měsíce ----------
const mesicKlic = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
const mesicDatum = k => new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, 1);
const posunMesic = (k, n) => { const d = mesicDatum(k); return mesicKlic(new Date(d.getFullYear(), d.getMonth() + n, 1)); };
// Rozpočtový „měsíc“ (období) začíná dnem výplaty D (nastaveni.zacatek_mesice, výchozí 1).
// Období s klíčem K (první den kalendářního měsíce) běží od D. dne měsíce K do dne před D. dnem dalšího měsíce.
// Když měsíc D. den nemá (např. 31. v listopadu), začíná období jeho posledním dnem.
const denVyplaty = () => data.nastaveni?.[0]?.zacatek_mesice || 1;
const zacatekObdobi = k => {
  const d = mesicDatum(k), dni = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth(), Math.min(denVyplaty(), dni));
};
const obdobiPro = dt => { const k = mesicKlic(dt); return dt < zacatekObdobi(k) ? posunMesic(k, -1) : k; };
const aktualniMesic = () => obdobiPro(new Date());
const denFmt = new Intl.DateTimeFormat('cs-CZ', { day: 'numeric', month: 'numeric' });
const nazevObdobi = k => denVyplaty() === 1 ? mesicFmt.format(mesicDatum(k))
  : `${denFmt.format(zacatekObdobi(k))} – ${denFmt.format(new Date(zacatekObdobi(posunMesic(k, 1)) - 864e5))}`;

// ---------- data a offline fronta ----------
const TABULKY = ['obalky', 'pridely', 'zapisy', 'clenove', 'nastaveni'];
const prazdnaData = () => ({ obalky: [], pridely: [], zapisy: [], clenove: [], nastaveni: [] });
let data = { ...prazdnaData(), ...lsCti('obalky-data-v1', {}) };
// false = v databázi chybí úprava ze supabase/migrace-vyplata.sql (tabulka nastaveni, sloupec obalky.naplneno)
let migrace = null;
let outbox = lsCti('obalky-fronta-v1', []);
let ja = null, zeServeru = false, bezi = false, kanal = null;
let verzeDat = 0, cisloNacteni = 0; // brání tomu, aby starší načtení přepsalo novější změny
const ulozData = () => lsPis('obalky-data-v1', data);
const ulozFrontu = () => { lsPis('obalky-fronta-v1', outbox); ukazFrontu(); };

const klicRadku = (t, r) => t === 'pridely' ? { obalka_id: r.obalka_id, mesic: r.mesic } : { id: r.id };
const shoda = (r, m) => Object.keys(m).every(k => r[k] === m[k]);

function aplikuj(op, d = data) {
  const arr = d[op.t];
  if (op.a === 'upsert') {
    const i = arr.findIndex(r => shoda(r, klicRadku(op.t, op.row)));
    if (i >= 0) arr[i] = { ...arr[i], ...op.row }; else arr.push({ ...op.row });
  } else if (op.a === 'update') {
    arr.forEach((r, i) => { if (shoda(r, op.match)) arr[i] = { ...r, ...op.row }; });
  } else if (op.a === 'delete') {
    d[op.t] = arr.filter(r => !shoda(r, op.match));
  }
}
function inverze(op) {
  const najdi = m => data[op.t].find(r => shoda(r, m));
  if (op.a === 'upsert') { const s = najdi(klicRadku(op.t, op.row)); return s ? { a: 'upsert', t: op.t, row: { ...s } } : { a: 'delete', t: op.t, match: klicRadku(op.t, op.row) }; }
  if (op.a === 'update') { const s = najdi(op.match); if (!s) return null; const row = {}; Object.keys(op.row).forEach(k => { row[k] = s[k]; }); return { a: 'update', t: op.t, match: op.match, row }; }
  const s = najdi(op.match); return s ? { a: 'upsert', t: op.t, row: { ...s } } : null;
}

// Každá změna: hned lokálně, do fronty, odeslat. Vrátit = opačné operace.
function zmena(ops, zprava, sVracenim = true) {
  const inv = [];
  ops.forEach(op => { const i = inverze(op); if (i) inv.unshift(i); aplikuj(op); });
  verzeDat++;
  outbox.push(...ops); ulozFrontu(); ulozData();
  prekresli(); odeslat();
  if (zprava) ukazToast(zprava, sVracenim ? inv : null);
}

function proved(op) {
  const q = sb.from(op.t);
  if (op.a === 'upsert') return op.t === 'pridely' ? q.upsert(op.row, { onConflict: 'obalka_id,mesic' }) : q.upsert(op.row);
  if (op.a === 'update') return q.update(op.row).match(op.match).select().then(r =>
    !r.error && Array.isArray(r.data) && !r.data.length ? { error: { message: 'záznam nejde upravit (chybí oprávnění, nebo byl smazán)' } } : r);
  return q.delete().match(op.match);
}
const jeSitova = e => !navigator.onLine || /fetch|network|load failed|timed? ?out|abort/i.test(`${e.message} ${e.details || ''}`);

async function odeslat() {
  if (bezi || !ja) return;
  bezi = true;
  try {
    while (outbox.length) {
      let res;
      try { res = await proved(outbox[0]); } catch (e) { res = { error: e }; }
      if (res.error) {
        if (jeSitova(res.error)) break;
        console.warn(res.error);
        outbox.shift(); ulozFrontu();
        ukazToast('Změnu se nepodařilo uložit: ' + (res.error.message || 'chyba serveru'), null);
        planNacist();
        continue;
      }
      outbox.shift(); ulozFrontu(); verzeDat++;
    }
  } finally { bezi = false; ukazFrontu(); }
}

async function vsechno(t) {
  const out = [], krok = 1000;
  const razeni = { obalky: 'id', pridely: 'mesic', zapisy: 'cas', clenove: 'user_id', nastaveni: 'id' }[t];
  for (let od = 0; ; od += krok) {
    let q = sb.from(t).select('*').order(razeni);
    if (t === 'pridely') q = q.order('obalka_id');
    const { data: rows, error } = await q.range(od, od + krok - 1);
    if (error) throw error;
    out.push(...rows);
    if (rows.length < krok) return out;
  }
}
async function nacist() {
  if (!ja) return;
  const moje = ++cisloNacteni, v0 = verzeDat;
  try {
    const vysledky = await Promise.all(TABULKY.map(t => t !== 'nastaveni' ? vsechno(t)
      : vsechno(t).then(r => { migrace = true; return r; }, e => { if (jeSitova(e)) throw e; migrace = false; return []; })));
    if (moje !== cisloNacteni) return;                 // mezitím začalo novější načtení
    if (verzeDat !== v0) { planNacist(); return; }     // mezitím se něco změnilo nebo odeslalo: data jsou zastaralá
    const nova = {}; TABULKY.forEach((t, i) => { nova[t] = vysledky[i]; });
    outbox.forEach(op => aplikuj(op, nova)); // neodeslané změny zůstávají vidět
    data = nova; zeServeru = true; ulozData(); prekresli();
    // Formuláře nepřekreslovat, ať nezmizí rozepsané hodnoty; jen přehledy bez otevřené úpravy.
    const rozepsano = sheet.contains(document.activeElement) || sheetBody.querySelector('form.edit:not([hidden])');
    if (!sheet.hidden && (pohled === 'historie' || pohled === 'prehled') && !rozepsano) vykresliList();
    zkontrolujNovyMesic();
  } catch (e) { if (!jeSitova(e)) console.warn(e); }
}
let casovac = 0;
const planNacist = () => { clearTimeout(casovac); casovac = setTimeout(nacist, 400); };

async function synchronizovat() {
  if (!ja) return;
  await odeslat();
  if (navigator.onLine) { try { await sb.rpc('doplnit_pridely', { p_mesic: aktualniMesic() }); } catch (e) {} }
  await nacist();
}

// ---------- výpočty ----------
const aktivni = () => data.obalky.filter(o => !o.archivovana).sort((a, b) => a.poradi - b.poradi || a.nazev.localeCompare(b.nazev, 'cs'));
const obalkaPodle = id => data.obalky.find(o => o.id === id);
const nazevObalky = id => obalkaPodle(id)?.nazev ?? 'smazaná obálka';
function pridelMesice(o, k) { const r = data.pridely.find(p => p.obalka_id === o.id && p.mesic === k); return r ? r.castka : o.pridel; }

// Zůstatek = počáteční stav + příděly (do tohoto období včetně) − útraty ± přesuny a korekce.
// Naplněná obálka (o.naplneno = kdy): počáteční stav je stav v okamžiku naplnění, starší zápisy se nepočítají
// a příděly se připisují až za období, která začala po naplnění.
// „z X Kč“ = co bylo k dispozici na začátku období + co během něj do obálky přibylo (přesun, korekce).
const casNaplneni = o => o.naplneno ? new Date(o.naplneno).getTime() : null;
function stavObalky(o, M = aktualniMesic()) {
  const nap = casNaplneni(o), start = zacatekObdobi(M).getTime();
  let pridelDo = 0;
  for (let k = nap !== null ? posunMesic(obdobiPro(new Date(nap)), 1) : String(o.od_mesice).slice(0, 10); k <= M; k = posunMesic(k, 1)) pridelDo += pridelMesice(o, k);
  let pred = 0, prijmy = 0, vydaje = 0;
  for (const z of data.zapisy) {
    let u = z.obalka_id === o.id ? z.castka : 0;
    if (z.cil_id === o.id) u -= z.castka;
    if (!u) continue;
    const t = new Date(z.cas).getTime();
    if (nap !== null && t < nap) continue;
    if (t < start) pred += u; else if (u < 0) prijmy -= u; else vydaje += u;
  }
  const zacatek = o.pocatecni + pridelDo - pred; // k dispozici na začátku období (včetně přídělu)
  const dostupne = zacatek + prijmy;
  const pridel = pridelMesice(o, M);
  const pridelSeCetl = nap !== null ? nap < start : String(o.od_mesice).slice(0, 10) <= M;
  return { zacatek, dostupne, zbyva: dostupne - vydaje, pridel, prenos: zacatek - (pridelSeCetl ? pridel : 0) };
}

// ---------- hlavní obrazovka ----------
const grid = $('grid'), panel = $('panel'), input = $('castka'), err = $('err');
let tiles = [], podpis = '', otevrenaId = null;

function dny() {
  const d = new Date(), dnes = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const n = Math.round((zacatekObdobi(posunMesic(aktualniMesic(), 1)) - dnes) / 864e5); // včetně dneška
  const tvar = n === 1 ? 'den' : n >= 2 && n <= 4 ? 'dny' : 'dní';
  $('days').innerHTML = `${denVyplaty() === 1 ? 'Do konce měsíce' : 'Do výplaty'}: <b>${n} ${tvar}</b>`;
}

function prekresli() {
  dny();
  const seznam = aktivni();
  const novyPodpis = seznam.map(o => o.id + o.nazev + o.ikona + o.barva).join('|');
  if (novyPodpis !== podpis) {
    podpis = novyPodpis;
    if (otevrenaId && !seznam.some(o => o.id === otevrenaId)) zavri();
    if (grid.contains(panel)) document.body.appendChild(panel); // panel přežije přestavbu mřížky
    grid.innerHTML = '';
    tiles = seznam.map(o => {
      const t = document.createElement('button');
      t.type = 'button'; t.className = 'tile'; t.dataset.id = o.id;
      t.style.setProperty('--base', barvaHex(o.barva));
      t.setAttribute('aria-expanded', String(o.id === otevrenaId));
      t.innerHTML = `<span class="head"><span class="name">${esc(o.nazev)}</span>${ikonaSvg(o.ikona)}</span><span class="amt"></span><span class="bar"><i></i></span><span class="of"></span>`;
      t.addEventListener('click', () => klik(o.id));
      grid.appendChild(t);
      return t;
    });
    document.documentElement.style.setProperty('--rows', Math.max(1, Math.ceil(seznam.length / 2)));
    if (otevrenaId) umistitPanel();
  }
  seznam.forEach((o, i) => vykresliDlazdici(o, tiles[i]));
  const prazdno = $('prazdno');
  const neclen = zeServeru && !data.clenove.some(c => c.user_id === ja);
  prazdno.hidden = seznam.length > 0 && !neclen;
  prazdno.textContent = neclen
    ? 'Tvůj účet zatím není členem domácnosti. Spusť v Supabase poslední krok z návodu (README) a appku otevři znovu.'
    : 'Zatím tu nejsou žádné obálky. Přidej je v menu ⋯ → Nastavení obálek.';
  ukazFrontu();
}

function vykresliDlazdici(o, t) {
  const { dostupne, zbyva } = stavObalky(o);
  const podil = Math.max(0, Math.min(1, dostupne > 0 ? zbyva / dostupne : 0));
  const bezPenez = dostupne <= 0 && zbyva === 0; // obálka zatím bez přídělu: neutrální, ne červená
  const st = bezPenez ? 's-none' : zbyva <= 0 || podil < CERVENA_POD ? 's-red' : podil < ZELENA_OD ? 's-warn' : 's-ok';
  t.classList.remove('s-ok', 's-warn', 's-red', 's-none'); t.classList.add(st);
  t.classList.toggle('neg', zbyva < 0);
  t.querySelector('.amt').innerHTML = `${kc(zbyva)}<small>Kč</small>`;
  t.querySelector('.bar i').style.width = podil * 100 + '%';
  t.querySelector('.of').textContent = `z ${kc(dostupne)} Kč`;
  t.setAttribute('aria-label', `${o.nazev}: zbývá ${kc(zbyva)} Kč z ${kc(dostupne)} Kč`);
}

function umistitPanel() {
  const i = tiles.findIndex(t => t.dataset.id === otevrenaId);
  if (i < 0) return;
  tiles[Math.min(i | 1, tiles.length - 1)].after(panel);
}
function klik(id) {
  if (otevrenaId === id) { zavri(); return; }
  tiles.forEach(t => t.setAttribute('aria-expanded', String(t.dataset.id === id)));
  otevrenaId = id;
  umistitPanel();
  $('panelName').textContent = nazevObalky(id);
  input.value = ''; err.hidden = true;
  panel.hidden = false;
  input.focus(); // synchronně v obsluze ťuknutí, jinak iOS neotevře klávesnici
}
function zavri() {
  tiles.forEach(t => t.setAttribute('aria-expanded', 'false'));
  otevrenaId = null; panel.hidden = true; input.blur();
}
panel.addEventListener('submit', e => {
  e.preventDefault();
  const v = parseKc(input.value);
  if (!(v > 0)) { err.hidden = false; input.focus(); return; }
  const id = otevrenaId, nazev = nazevObalky(id);
  zavri();
  zmena([{ a: 'upsert', t: 'zapisy', row: { id: uuid(), obalka_id: id, cil_id: null, castka: v, typ: 'utrata', autor: ja, cas: new Date().toISOString() } }],
    `Odepsáno −${cislo.format(v)} Kč · ${nazev}`);
  const t = tiles.find(x => x.dataset.id === id);
  if (t) { t.classList.remove('bump'); void t.offsetWidth; t.classList.add('bump'); }
});
input.addEventListener('input', () => { err.hidden = true; });

function ukazFrontu() {
  const p = $('pending'), n = outbox.length;
  p.hidden = !n;
  p.textContent = n === 1 ? '1 neodesláno' : `${n} neodesláno`;
}

// ---------- potvrzení s vrácením ----------
const toast = $('toast'), undoBtn = $('undo');
let toastTimer = 0, zpet = null;
function ukazToast(text, inv) {
  const vListu = !sheet.hidden; // v menu: jen krátká zpráva dole, bez Vrátit, nezakrývá ovládání
  if (vListu) inv = null;
  toast.classList.toggle('dole', vListu);
  $('toastText').textContent = text;
  zpet = inv && inv.length ? inv : null;
  undoBtn.hidden = !zpet;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; zpet = null; }, zpet ? VRATIT_SEKUND * 1000 : 3000);
}
undoBtn.addEventListener('click', () => { if (zpet) { const ops = zpet; zpet = null; zmena(ops, 'Vráceno zpět', false); } });

// ---------- menu a listy ----------
const menu = $('menu'), menuBtn = $('menuBtn'), sheet = $('sheet'), sheetBody = $('sheetBody');
let pohled = null, filtr = '', presunZ = '', koncept = null, konceptPuvodni = {}, konceptStart = '';
const NADPISY = {
  historie: 'Historie zápisů', presun: 'Přesunout mezi obálkami', zustatky: 'Opravit zůstatek',
  prehled: 'Přehled minulého měsíce', ucet: 'Kontrola proti účtu', obalky: 'Nastavení obálek', heslo: 'Změnit heslo',
};
function zavritMenu() { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
menuBtn.addEventListener('click', e => { e.stopPropagation(); menu.hidden = !menu.hidden; menuBtn.setAttribute('aria-expanded', String(!menu.hidden)); });
document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) zavritMenu(); });
menu.addEventListener('click', e => {
  const b = e.target.closest('[data-view]'); if (!b) return;
  zavritMenu();
  if (b.dataset.view === 'odhlasit') { odhlasit(); return; }
  otevritList(b.dataset.view);
});
function skrytToast() { clearTimeout(toastTimer); toast.hidden = true; zpet = null; }
function otevritList(v) {
  zavri(); skrytToast();
  pohled = v; koncept = null;
  vykresliList();
  sheet.hidden = false; sheet.scrollTop = 0;
}
$('sheetClose').addEventListener('click', () => { pohled = null; koncept = null; sheet.hidden = true; skrytToast(); });

function vykresliList() {
  $('sheetTitle').textContent = NADPISY[pohled];
  sheetBody.innerHTML = ({
    historie: htmlHistorie, presun: htmlPresun, zustatky: htmlZustatky,
    prehled: htmlPrehled, ucet: htmlUcet, obalky: htmlObalky, heslo: htmlHeslo,
  })[pohled]();
  if (pohled === 'ucet') prepocitatUcet();
  if (pohled === 'obalky') soucetPridelu();
}

const vyberObalek = (vybrana, prazdna) => (prazdna ? `<option value="">${prazdna}</option>` : '') +
  aktivni().map(o => `<option value="${o.id}"${o.id === vybrana ? ' selected' : ''}>${esc(o.nazev)} (${kc(stavObalky(o).zbyva)} Kč)</option>`).join('');
const jmenoAutora = id => data.clenove.find(c => c.user_id === id)?.jmeno ?? '';

function htmlHistorie() {
  const zapisy = data.zapisy.filter(z => !filtr || z.obalka_id === filtr || z.cil_id === filtr).sort((a, b) => b.cas < a.cas ? -1 : 1);
  const moznosti = '<option value="">Všechny obálky</option>' + [...data.obalky].sort((a, b) => a.poradi - b.poradi)
    .map(o => `<option value="${o.id}"${o.id === filtr ? ' selected' : ''}>${esc(o.nazev)}</option>`).join('');
  let html = `<p class="hint"><select class="sel" id="hFiltr" aria-label="Filtr obálky">${moznosti}</select></p>`;
  if (!zapisy.length) return html + '<p class="empty">Zatím žádné zápisy.</p>';
  html += '<div class="list">' + zapisy.slice(0, 300).map(z => {
    const autor = jmenoAutora(z.autor), kdy = datumFmt.format(new Date(z.cas));
    let titul = esc(nazevObalky(z.obalka_id)), popis = '', ucinek = -z.castka, trida = '';
    if (z.typ === 'presun') {
      titul = `${esc(nazevObalky(z.obalka_id))} → ${esc(nazevObalky(z.cil_id))}`; popis = 'Přesun · ';
      ucinek = filtr === z.cil_id ? z.castka : filtr ? -z.castka : 0;
    } else if (z.typ === 'korekce') popis = 'Korekce zůstatku · ';
    popis += kdy + (autor ? ' · ' + esc(autor) : '');
    const t = new Date(z.cas).getTime(), predNaplnenim = id => { const n = casNaplneni(obalkaPodle(id) || {}); return n !== null && t < n; };
    if (predNaplnenim(z.obalka_id) && (!z.cil_id || predNaplnenim(z.cil_id))) popis += ' · před naplněním obálky, nepočítá se';
    if (ucinek > 0) trida = ' plus';
    const hodnota = ucinek === 0 ? `${kc(z.castka)} Kč` : `${kcZn(ucinek)} Kč`;
    const edit = z.typ === 'korekce'
      ? `<button class="btn ghost small" type="button" data-smazat="${z.id}">Smazat korekci</button>`
      : `<input class="inp num" name="castka" inputmode="numeric" pattern="[0-9]*" autocomplete="off" value="${z.castka}" aria-label="Částka v Kč">
         <button class="btn small" type="submit">Uložit</button>
         <button class="btn ghost small" type="button" data-smazat="${z.id}">Smazat</button>`;
    return `<div class="item"><button class="item-row" type="button" aria-expanded="false"><span><b>${titul}</b><small>${popis}</small></span><span class="val${trida}">${hodnota}</span></button>
      <form class="edit" data-id="${z.id}" novalidate hidden>${edit}</form></div>`;
  }).join('') + '</div>';
  if (zapisy.length > 300) html += `<p class="hint">Zobrazeno posledních 300 z ${zapisy.length} zápisů. Starší najdeš přes filtr obálky.</p>`;
  return html;
}

function htmlPresun() {
  return `<p class="hint">Přesun nemění celkový součet, jen rozdělení mezi obálky. Hodí se i na vyrovnání obálky v mínusu.</p>
  <form id="fPresun" class="stack" novalidate>
    <label>Z obálky<select class="sel" name="z">${vyberObalek(presunZ, 'Vyber obálku')}</select></label>
    <label>Do obálky<select class="sel" name="do">${vyberObalek('', 'Vyber obálku')}</select></label>
    <label>Částka (Kč)<input class="inp num" name="castka" inputmode="numeric" pattern="[0-9]*" autocomplete="off"></label>
    <button class="btn" type="submit">Přesunout</button>
    <p class="err" id="ferr" hidden></p>
  </form>`;
}

function htmlZustatky() {
  const radky = aktivni().map(o => {
    const st = stavObalky(o);
    return `<label class="frow"><span><b>${esc(o.nazev)}</b><small>z ${kc(st.dostupne)} Kč</small></span>
      <input class="inp num" data-id="${o.id}" data-puvodni="${st.zbyva}" inputmode="numeric" autocomplete="off" value="${st.zbyva}"></label>`;
  }).join('');
  return `<p class="hint">Přepiš, kolik v obálce opravdu zbývá: třeba když jste zapomněli zapsat útratu, nebo když do obálky jednorázově přidáváte peníze navíc. Rozdíl se uloží do historie jako korekce. Trvalou změnu přídělu udělej v Nastavení obálek.</p>
  <form id="hromadne" novalidate><div class="list">${radky}</div>
    <p class="err" id="ferr" hidden></p>
    <div class="actions"><button class="btn" type="submit">Uložit zůstatky</button></div></form>`;
}

function htmlPrehled() {
  const M = aktualniMesic(), P = posunMesic(M, -1);
  const radky = aktivni().map(o => [o, stavObalky(o, M).prenos]);
  const plus = radky.reduce((a, [, v]) => a + Math.max(0, v), 0), minus = radky.reduce((a, [, v]) => a + Math.min(0, v), 0);
  return `<p class="hint">Stav obálek na konci ${denVyplaty() === 1 ? 'měsíce' : 'období'} ${nazevObdobi(P)}, před připsáním nových přídělů. Přebytek i mínus se přenáší dál.</p>
  <div class="list">${radky.map(([o, v]) => `<div class="item"><div class="item-row"><span><b>${esc(o.nazev)}</b><small>${v < 0 ? 'v mínusu' : v > 0 ? 'zbylo' : 'vyčerpáno přesně'}</small></span><span class="val${v < 0 ? ' minus' : ''}">${kc(v)} Kč</span></div></div>`).join('')}</div>
  <p class="sum">Zbylo celkem <b>${cislo.format(plus)} Kč</b>${minus < 0 ? ` · v mínusu <b>${kc(minus)} Kč</b>` : ''}</p>
  ${minus < 0 ? '<p class="hint">Obálky v mínusu si půjčily od ostatních. Vyrovnej je přesunem z obálky, kde zbylo.</p>' : ''}
  <div class="actions"><button class="btn" type="button" data-jit="presun">Přesunout peníze</button><button class="btn plain" type="button" data-jit="ucet">Kontrola proti účtu</button></div>`;
}

function htmlUcet() {
  const u = lsCti('obalky-ucet-v1', {});
  return `<p class="hint">Porovná součet všech obálek se skutečnými penězi na účtu. Rozdíl často znamená zapomenutý zápis.</p>
  <form id="fUcet" class="stack" novalidate>
    <label>Zůstatek na účtu podle banky (Kč)<input class="inp num" name="ucet" inputmode="numeric" autocomplete="off" value="${esc(u.ucet ?? '')}"></label>
    <label>Pevné platby, které tento měsíc ještě odejdou (Kč)<input class="inp num" name="pevne" inputmode="numeric" autocomplete="off" value="${esc(u.pevne ?? '')}"></label>
    <div id="ucetVysledek"></div>
  </form>`;
}
function prepocitatUcet() {
  const f = $('fUcet'); if (!f) return;
  const ucet = parseKc(f.elements.ucet.value), pevne = parseKc(f.elements.pevne.value || '0');
  lsPis('obalky-ucet-v1', { ucet: f.elements.ucet.value, pevne: f.elements.pevne.value });
  const soucet = data.obalky.reduce((a, o) => a + stavObalky(o).zbyva, 0);
  let html = `<p class="sum">Součet všech obálek <b>${kc(soucet)} Kč</b></p>`;
  if (!isNaN(ucet) && !isNaN(pevne)) {
    const r = ucet - pevne - soucet;
    html += `<div><div class="big ${r < 0 ? 'val minus' : ''}">${kcZn(r)} Kč</div><p class="hint">${r === 0 ? 'Sedí to přesně.'
      : r > 0 ? 'Na účtu je víc, než je v obálkách. Peníze navíc můžeš rozdělit do obálek (Opravit zůstatek).'
      : 'V obálkách je víc, než je na účtu. Nejspíš chybí nějaký zápis útraty.'}</p></div>`;
  }
  $('ucetVysledek').innerHTML = html;
}

function htmlHeslo() {
  return `<p class="hint">Nové heslo musí mít aspoň 6 znaků. Klíčenka na iPhonu ti ho nabídne uložit.</p>
  <form id="fHeslo" class="stack" novalidate>
    <input type="email" autocomplete="username" value="${esc(jaEmail)}" hidden>
    <label>Nové heslo<input class="inp" type="password" name="h1" autocomplete="new-password"></label>
    <label>Znovu pro kontrolu<input class="inp" type="password" name="h2" autocomplete="new-password"></label>
    <button class="btn" type="submit">Změnit heslo</button>
    <p class="err" id="ferr" hidden></p>
  </form>`;
}

// nastavení obálek: pracuje nad konceptem, uloží se najednou
const radekPridelu = (id, M = aktualniMesic()) => data.pridely.find(p => p.obalka_id === id && p.mesic === M);
function volnaBarva() { // nejméně použitá barva z palety
  const n = k => koncept.filter(o => o.barva === k).length;
  return Object.keys(BARVY).filter(k => k !== 'seda').sort((a, b) => n(a) - n(b))[0];
}
function pridelTedLisi(o) {
  const r = radekPridelu(o.id);
  return r && !o.archivovana && r.castka !== parseKc(o.pridel) ? `<small class="ted">Tento měsíc zatím ${kc(r.castka)} Kč, uložením se srovná.</small>` : '';
}
function htmlObalky() {
  if (!koncept) {
    koncept = [...data.obalky].sort((a, b) => (a.archivovana - b.archivovana) || a.poradi - b.poradi).map(o => ({ ...o }));
    konceptPuvodni = Object.fromEntries(koncept.map(o => [o.id, { ...o }]));
    konceptStart = JSON.stringify(koncept);
  }
  const moznostiBarev = k => Object.entries(BARVY).map(([key, [n]]) => `<option value="${key}"${key === (k || 'seda') ? ' selected' : ''}>${n}</option>`).join('');
  const moznostiIkon = k => Object.entries(IKONY).map(([key, [n]]) => `<option value="${key}"${key === k ? ' selected' : ''}>${n}</option>`).join('');
  const karta = (o, i) => `<div class="ecard${o.archivovana ? ' arch' : ''}" data-i="${i}">
      <div class="full">${ikonaSvg(o.ikona)}<input class="inp" data-f="nazev" value="${esc(o.nazev)}" placeholder="Název obálky" maxlength="40" aria-label="Název"></div>
      <label>Ikona<select class="sel" data-f="ikona">${moznostiIkon(o.ikona)}</select></label>
      <label>Barva<select class="sel" data-f="barva" style="--base:${barvaHex(o.barva)}">${moznostiBarev(o.barva)}</select></label>
      <label>Měsíční příděl (Kč)<input class="inp num" data-f="pridel" inputmode="numeric" value="${o.pridel}">${pridelTedLisi(o)}</label>
      <div class="tools">${o.archivovana
        ? '<button class="btn plain small" type="button" data-akce="obnovit">Obnovit</button>'
        : '<button class="btn plain small" type="button" data-akce="nahoru" aria-label="Posunout výš">↑</button><button class="btn plain small" type="button" data-akce="dolu" aria-label="Posunout níž">↓</button><button class="btn plain small" type="button" data-akce="archivovat">Archivovat</button>'}</div>
    </div>`;
  const D = denVyplaty(), dalsi = zacatekObdobi(posunMesic(aktualniMesic(), 1));
  const moznostiDne = Array.from({ length: 31 }, (_, k) => `<option value="${k + 1}"${k + 1 === D ? ' selected' : ''}>${k + 1}.</option>`).join('');
  const varovani = migrace === false ? `<p class="warnbox">Databáze ještě nemá poslední úpravu, takže nejde nastavit den výplaty ani naplnit obálky.
    V Supabase otevři <b>SQL Editor</b>, vlož obsah souboru <b>supabase/migrace-vyplata.sql</b> z repozitáře a dej <b>Run</b>. Pak appku otevři znovu.</p>` : '';
  return `${varovani}<div class="frow vyplata"><span><b>Měsíc začíná dnem</b><small>den výplaty · další období od ${denFmt.format(dalsi)}</small></span>
    <select class="sel" id="denVyplaty" aria-label="Den, kterým začíná měsíc"${migrace === false ? ' disabled' : ''}>${moznostiDne}</select></div>
  <p class="hint">Když obálce změníš měsíční příděl a uložíš, obálka se hned naplní na novou částku. Skutečný stav pak upravíš v Opravit zůstatek. Příděl se pak připisuje vždy v den výplaty a přebytek i mínus se přelévají dál. Pořadí je i pořadí dlaždic. Archivovaná obálka zmizí z hlavní obrazovky, historie zůstane.</p>
  <div class="list" id="karty">${koncept.map(karta).join('')}</div>
  <div class="frow soucet"><span><b>Příděl všech obálek</b><small>měsíčně, bez archivovaných</small></span><span class="val" id="soucetPridelu"></span></div>
  <p class="err" id="ferr" hidden></p>
  <div class="actions"><button class="btn plain" type="button" data-akce="pridat">Přidat obálku</button><button class="btn" type="button" data-akce="ulozit">Uložit změny</button></div>
  <div class="actions"><button class="btn plain wide" type="button" data-akce="naplnit"${migrace === false ? ' disabled' : ''}>Naplnit všechny obálky na příděl</button></div>`;
}
function soucetPridelu() {
  const el = $('soucetPridelu'); if (!el || !koncept) return;
  const v = koncept.filter(o => !o.archivovana).reduce((a, o) => { const n = parseKc(o.pridel); return a + (isNaN(n) ? 0 : n); }, 0);
  el.textContent = `${cislo.format(v)} Kč`;
}
// Naplnění: obálka má od teď přesně svůj příděl, dřívější zápisy a příděly se do zůstatku nepočítají.
const naplnRow = pridel => ({ naplneno: new Date().toISOString(), pocatecni: pridel });
function naplnitVse() {
  if (JSON.stringify(koncept) !== konceptStart) { $('ferr').textContent = 'Nejdřív ulož rozepsané změny.'; $('ferr').hidden = false; return; }
  const seznam = aktivni();
  if (!seznam.length || !confirm(`Naplnit všech ${seznam.length} obálek na jejich příděl? Současné zůstatky se nahradí přídělem, přebytky i mínusy zmizí.`)) return;
  zmena(seznam.map(o => ({ a: 'update', t: 'obalky', match: { id: o.id }, row: naplnRow(o.pridel) })), 'Všechny obálky naplněny');
  koncept = null; vykresliList();
}

function ulozitObalky() {
  const aktivniK = koncept.filter(o => !o.archivovana), archK = koncept.filter(o => o.archivovana);
  [...aktivniK, ...archK].forEach((o, i) => { o.poradi = i + 1; });
  for (const o of koncept) {
    o.nazev = o.nazev.trim();
    if (!o.nazev) { $('ferr').textContent = 'Každá obálka musí mít název.'; $('ferr').hidden = false; return; }
    for (const f of ['pridel']) {
      const v = parseKc(o[f]);
      if (isNaN(v) || (f === 'pridel' && v < 0)) { $('ferr').textContent = `${o.nazev}: zadej celé číslo v Kč.`; $('ferr').hidden = false; return; }
      o[f] = v;
    }
  }
  const POLE = ['nazev', 'ikona', 'barva', 'poradi', 'pridel', 'pocatecni', 'archivovana'], ops = [], M = aktualniMesic();
  for (const o of koncept) {
    // posílat jen pole, která se v tomto formuláři opravdu změnila (jinak by se přepsaly změny druhého telefonu)
    const puvodni = konceptPuvodni[o.id];
    if (!puvodni) { ops.push({ a: 'upsert', t: 'obalky', row: { ...o } }); continue; }
    if (!obalkaPodle(o.id)) continue; // mezitím smazaná
    const row = {}; POLE.forEach(f => { if (o[f] !== puvodni[f]) row[f] = o[f]; });
    if ('pridel' in row) {
      // minulé měsíce bez uloženého přídělu zafixovat na starý příděl, jinak by se zpětně přepočítaly
      for (let k = String(o.od_mesice).slice(0, 10); k < M; k = posunMesic(k, 1)) {
        if (!radekPridelu(o.id, k)) ops.push({ a: 'upsert', t: 'pridely', row: { obalka_id: o.id, mesic: k, castka: puvodni.pridel } });
      }
    }
    // nový příděl = obálka se hned naplní na novou částku (jen když databáze umí naplnění)
    if ('pridel' in row && !o.archivovana && migrace !== false) Object.assign(row, naplnRow(o.pridel));
    if (Object.keys(row).length) ops.push({ a: 'update', t: 'obalky', match: { id: o.id }, row });
    // příděl z nastavení platí od tohoto období dál: srovnat uložené příděly tohoto a už založených dalších období
    if (!o.archivovana) data.pridely.filter(r => r.obalka_id === o.id && r.mesic >= M && r.castka !== o.pridel)
      .forEach(r => ops.push({ a: 'upsert', t: 'pridely', row: { obalka_id: o.id, mesic: r.mesic, castka: o.pridel } }));
  }
  koncept = null; konceptPuvodni = {};
  if (!ops.length) { ukazToast('Beze změny', null); vykresliList(); return; }
  zmena(ops, 'Obálky uloženy');
  vykresliList();
}

// události v listech
sheetBody.addEventListener('click', e => {
  const jit = e.target.closest('[data-jit]');
  if (jit) { presunZ = ''; otevritList(jit.dataset.jit); return; }
  const row = e.target.closest('button.item-row');
  if (row) {
    const form = row.nextElementSibling, otevrit = form.hidden;
    sheetBody.querySelectorAll('form.edit').forEach(f => { f.hidden = true; f.previousElementSibling.setAttribute('aria-expanded', 'false'); });
    form.hidden = !otevrit; row.setAttribute('aria-expanded', String(otevrit));
    if (otevrit && form.elements.castka) form.elements.castka.focus();
    return;
  }
  const del = e.target.closest('[data-smazat]');
  if (del) {
    const z = data.zapisy.find(x => x.id === del.dataset.smazat);
    if (z) zmena([{ a: 'delete', t: 'zapisy', match: { id: z.id } }], `Smazáno · ${nazevObalky(z.obalka_id)} ${kc(z.castka)} Kč`);
    vykresliList();
    return;
  }
  const akce = e.target.closest('[data-akce]');
  if (akce && pohled === 'obalky') {
    const i = Number(akce.closest('.ecard')?.dataset.i);
    const a = akce.dataset.akce;
    if (a === 'ulozit') { ulozitObalky(); return; }
    if (a === 'naplnit') { naplnitVse(); return; }
    if (a === 'pridat') {
      const M = aktualniMesic();
      koncept.splice(koncept.filter(o => !o.archivovana).length, 0,
        { id: uuid(), nazev: '', ikona: 'kosik', barva: volnaBarva(), poradi: 0, pridel: 0, pocatecni: 0, od_mesice: M, archivovana: false });
    } else if (a === 'nahoru' && i > 0) [koncept[i - 1], koncept[i]] = [koncept[i], koncept[i - 1]];
    else if (a === 'dolu' && koncept[i + 1] && !koncept[i + 1].archivovana) [koncept[i + 1], koncept[i]] = [koncept[i], koncept[i + 1]];
    else if (a === 'archivovat' || a === 'obnovit') {
      const [o] = koncept.splice(i, 1); o.archivovana = a === 'archivovat';
      koncept.splice(o.archivovana ? koncept.length : koncept.filter(x => !x.archivovana).length, 0, o);
    }
    const y = sheet.scrollTop; vykresliList(); sheet.scrollTop = y;
    if (a === 'pridat') sheetBody.querySelector(`.ecard[data-i="${koncept.findIndex(o => !o.nazev)}"] [data-f="nazev"]`)?.focus();
  }
});

sheetBody.addEventListener('change', e => {
  if (e.target.id === 'hFiltr') { filtr = e.target.value; vykresliList(); }
  if (e.target.id === 'denVyplaty') {
    const D = Number(e.target.value);
    zmena([{ a: 'upsert', t: 'nastaveni', row: { id: 1, zacatek_mesice: D } }], `Měsíc teď začíná ${D}. dnem`);
    const y = sheet.scrollTop; vykresliList(); sheet.scrollTop = y; // koncept zůstává, rozepsané změny nezmizí
  }
  if (pohled === 'obalky' && e.target.dataset.f === 'barva') {
    koncept[Number(e.target.closest('.ecard').dataset.i)].barva = e.target.value;
    e.target.style.setProperty('--base', barvaHex(e.target.value));
  }
  if (pohled === 'obalky' && e.target.dataset.f === 'ikona') {
    koncept[Number(e.target.closest('.ecard').dataset.i)].ikona = e.target.value;
    e.target.closest('.ecard').querySelector('.ico').outerHTML = ikonaSvg(e.target.value);
  }
});
sheetBody.addEventListener('input', e => {
  const f = $('ferr'); if (f) f.hidden = true;
  if (pohled === 'obalky' && e.target.dataset.f) { koncept[Number(e.target.closest('.ecard').dataset.i)][e.target.dataset.f] = e.target.value; soucetPridelu(); }
  if (e.target.closest('#hromadne')) {
    sheetBody.querySelectorAll('.frow .inp').forEach(inp => inp.closest('.frow').classList.toggle('changed', inp.value.trim() !== inp.dataset.puvodni));
  }
  if (e.target.closest('#fUcet')) prepocitatUcet();
});

sheetBody.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, chyba = t => { $('ferr').textContent = t; $('ferr').hidden = false; };
  if (f.classList.contains('edit')) {
    const z = data.zapisy.find(x => x.id === f.dataset.id), v = parseKc(f.elements.castka.value);
    if (!z) return;
    if (!(v > 0)) { f.elements.castka.focus(); f.elements.castka.select(); return; }
    if (v !== z.castka) zmena([{ a: 'update', t: 'zapisy', match: { id: z.id }, row: { castka: v } }], `Opraveno na ${cislo.format(v)} Kč · ${nazevObalky(z.obalka_id)}`);
    vykresliList();
    return;
  }
  if (f.id === 'fHeslo') {
    const h1 = f.elements.h1.value, h2 = f.elements.h2.value;
    if (h1.length < 6) return chyba('Heslo musí mít aspoň 6 znaků.');
    if (h1 !== h2) return chyba('Hesla se neshodují.');
    sb.auth.updateUser({ password: h1 }).then(({ error }) => {
      if (error) return chyba(jeSitova(error) ? 'Změna hesla potřebuje připojení k internetu.' : error.message);
      pohled = null; sheet.hidden = true; ukazToast('Heslo změněno', null);
    });
    return;
  }
  if (f.id === 'fPresun') {
    const z = f.elements.z.value, d = f.elements.do.value, v = parseKc(f.elements.castka.value);
    if (!z || !d) return chyba('Vyber obě obálky.');
    if (z === d) return chyba('Vyber dvě různé obálky.');
    if (!(v > 0)) return chyba('Zadej částku větší než 0 Kč.');
    zmena([{ a: 'upsert', t: 'zapisy', row: { id: uuid(), obalka_id: z, cil_id: d, castka: v, typ: 'presun', autor: ja, cas: new Date().toISOString() } }],
      `Přesunuto ${cislo.format(v)} Kč · ${nazevObalky(z)} → ${nazevObalky(d)}`);
    presunZ = ''; vykresliList();
    return;
  }
  if (f.id === 'hromadne') {
    const ops = [];
    for (const inp of f.querySelectorAll('.inp')) {
      const o = obalkaPodle(inp.dataset.id), v = parseKc(inp.value);
      if (isNaN(v)) { inp.focus(); return chyba(`${o.nazev}: zadej celé číslo v Kč.`); }
      const st = stavObalky(o);
      if (v !== st.zbyva) ops.push({ a: 'upsert', t: 'zapisy', row: { id: uuid(), obalka_id: o.id, cil_id: null, castka: st.zbyva - v, typ: 'korekce', autor: ja, cas: new Date().toISOString() } });
    }
    if (!ops.length) { ukazToast('Beze změny', null); return; }
    const n = ops.length, kolik = n === 1 ? '1 obálka' : n <= 4 ? `${n} obálky` : `${n} obálek`;
    zmena(ops, `Zůstatek opraven · ${kolik}`);
    vykresliList();
  }
});

// Přehled minulého měsíce se ukáže sám při prvním otevření v novém měsíci.
function zkontrolujNovyMesic() {
  const M = aktualniMesic(), videny = lsCti('obalky-videny-mesic', null);
  if (videny === M) return;
  lsPis('obalky-videny-mesic', M);
  if (videny && aktivni().length && sheet.hidden) otevritList('prehled');
}

// ---------- přihlášení ----------
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
let jaEmail = '';
function ukazLogin() {
  $('app').hidden = true; $('login').hidden = false; $('loginErr').hidden = true;
  $('email').focus();
}
$('loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = $('loginBtn'), chyba = t => { $('loginErr').textContent = t; $('loginErr').hidden = false; };
  const email = $('email').value.trim().toLowerCase(), heslo = $('heslo').value;
  if (!/^\S+@\S+\.\S+$/.test(email)) return chyba('Zadej platný e-mail.');
  if (!heslo) return chyba('Zadej heslo.');
  btn.disabled = true;
  try {
    const { error } = await sb.auth.signInWithPassword({ email, password: heslo });
    if (error) chyba(jeSitova(error) ? 'Nejsi připojený k internetu.' : /invalid/i.test(error.message) ? 'E-mail nebo heslo nesedí.' : error.message);
  } finally { btn.disabled = false; }
});

function spustit(session) {
  if (ja === session.user.id) return;
  ja = session.user.id; jaEmail = session.user.email || '';
  $('login').hidden = true; $('app').hidden = false;
  prekresli();
  if (kanal) sb.removeChannel(kanal);
  kanal = sb.channel('zmeny').on('postgres_changes', { event: '*', schema: 'public' }, planNacist).subscribe();
  synchronizovat();
}
async function odhlasit() {
  if (outbox.length) { ukazToast('Nejdřív se musí odeslat neuložené změny. Připoj se k internetu.', null); return; }
  await sb.auth.signOut();
  ja = null; zeServeru = false; podpis = '';
  data = prazdnaData(); ulozData(); migrace = null;
  if (kanal) { sb.removeChannel(kanal); kanal = null; }
  ukazLogin();
}
sb.auth.onAuthStateChange((udalost, session) => {
  if (session) setTimeout(() => spustit(session), 0); // mimo zámek knihovny
  else if (udalost === 'SIGNED_OUT' && ja) { ja = null; ukazLogin('email'); }
});
(async () => {
  const { data: { session } } = await sb.auth.getSession();
  if (session) spustit(session); else ukazLogin('email');
})();

// Po návratu do appky (iOS uspává spojení na pozadí) a po připojení dosynchronizovat.
document.addEventListener('visibilitychange', () => { if (!document.hidden) { dny(); synchronizovat(); } });
addEventListener('online', synchronizovat);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
