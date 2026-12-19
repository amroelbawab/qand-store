const P = [
  {id:'kunafa', name:'كنافة نابلسية بالجبن', cat:'كنافة', price:56, unit:'kg', mat:'جبنة عكاوي · قطر ورد', img:'kunafa-QHINMGL2.jpg', badge:'الأكثر طلبًا', alt:'صينية كنافة نحاسية بالجبن مقطّعة'},
  {id:'khashna', name:'كنافة خشنة', cat:'كنافة', price:52, unit:'kg', mat:'شعرية خشنة · سمن بلدي', img:'khashna-RNKKOGLZ.jpg', alt:'طبق كنافة خشنة ذهبية بالفستق'},
  {id:'baklava', name:'بقلاوة بالفستق', cat:'بقلاوة', price:96, unit:'kg', mat:'فستق حلبي · أربعون طبقة', img:'baklava-7WB23RGH.jpg', badge:'فاخرة', alt:'بقلاوة بالفستق الحلبي في صينية نحاسية'},
  {id:'mabroumeh', name:'مبرومة بالفستق', cat:'بقلاوة', price:88, unit:'kg', mat:'لفّة فستق · قطر خفيف', img:'mabroumeh-XB5MP2FJ.jpg', alt:'مبرومة بالفستق مقطّعة'},
  {id:'harissa', name:'هريسة', cat:'معمول وغريبة', price:44, unit:'kg', mat:'سميد ناعم · لوز', img:'harissa-HCWBSGQW.jpg', alt:'مربّعات هريسة باللوز'},
  {id:'mamoul', name:'معمول بالتمر', cat:'معمول وغريبة', price:72, unit:'kg', mat:'تمر مجدول · سميد', img:'mamoul-C7VUKZIC.jpg', alt:'معمول بالتمر مرشوش بالسكر'},
  {id:'ghraybeh', name:'غريبة', cat:'معمول وغريبة', price:60, unit:'kg', mat:'لوز مطحون · سكر ناعم', img:'ghraybeh-DLQRHIPM.jpg', alt:'أقراص غريبة بلون أبيض'},
  {id:'petitfour', name:'بيتيفور مشكّل', cat:'حلويات مشكّلة', price:80, unit:'kg', mat:'زبدة · مكسرات', img:'petitfour-MLRRYULZ.jpg', alt:'تشكيلة بيتيفور ملوّنة'},
  {id:'balah', name:'بلح الشام', cat:'حلويات مشكّلة', price:48, unit:'kg', mat:'عجين مقلي · قطر', img:'balah-EKRULE4N.jpg', alt:'أصابع بلح الشام بالقطر'},
  {id:'tray-kunafa', name:'صينية كنافة عائلية', cat:'صواني وهدايا', price:120, unit:'tray', mat:'تكفي من ٦ إلى ٨ أشخاص', img:'tray-kunafa-XYVDLYOI.jpg', badge:'للعزائم', alt:'صينية كنافة عائلية كبيرة'},
  {id:'tray-baklava', name:'صينية بقلاوة مشكّلة', cat:'صواني وهدايا', price:150, unit:'tray', mat:'فستق وجوز · صنفان', img:'tray-baklava-K2WYABFG.jpg', alt:'صينية بقلاوة مشكّلة بالفستق والجوز'},
  {id:'giftbox', name:'علبة هدايا مشكّلة', cat:'صواني وهدايا', price:110, unit:'tray', mat:'نصف كيلو مشكّل · علبة كرتون', img:'giftbox-DZ6CGALF.jpg', badge:'هدية', alt:'علبة هدايا كرتون بتشكيلة حلويات'}
];
const WEIGHTS = [{k:'0.25', l:'ربع كيلو', f:.25}, {k:'0.5', l:'نصف كيلو', f:.5}, {k:'1', l:'كيلو', f:1}];
const FREE = 150, SHIP = 10, KEY = 'qand-cart-v1';
const AR = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const money = n => AR(n) + ' ₪';
const $ = s => document.querySelector(s);
const grid = P.filter(p => p.unit === 'kg');
const trays = P.filter(p => p.unit === 'tray');

let cart = {};
try { cart = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { cart = {}; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };
const priceFor = (p, w) => p.unit === 'kg' ? Math.round(p.price * WEIGHTS.find(x => x.k === w).f) : p.price;

const cats = ['الكل', ...new Set(grid.map(p => p.cat))];
let activeCat = 'الكل';

function rail() {
  $('#rail').innerHTML = cats.map(c => {
    const n = c === 'الكل' ? grid.length : grid.filter(p => p.cat === c).length;
    return `<button data-cat="${c}" aria-pressed="${c === activeCat}">${c}<i>${AR(n)}</i></button>`;
  }).join('');
}

function card(p) {
  const kg = p.unit === 'kg';
  const w = kg ? '0.5' : 'tray';
  return `<article class="card" data-id="${p.id}">
    <div class="card-media">
      <img src="${p.img}" alt="${p.alt}" loading="lazy">
      ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}
    </div>
    <div class="card-body">
      <h3>${p.name}</h3>
      <p class="card-mat">${p.mat}</p>
      ${kg ? `<div class="weights" role="group" aria-label="الوزن">
        ${WEIGHTS.map(x => `<button data-w="${x.k}" aria-pressed="${x.k === w}">${x.l}</button>`).join('')}
      </div>` : `<p class="card-mat">صينية كاملة</p>`}
      <div class="card-foot">
        <span class="price" data-price>${money(priceFor(p, w))}<small>${kg ? 'نصف كيلو' : 'الصينية'}</small></span>
        <button class="add">أضف</button>
      </div>
    </div>
  </article>`;
}

function renderGrid() {
  $('#grid').innerHTML = grid.filter(p => activeCat === 'الكل' || p.cat === activeCat).map(card).join('');
}

function renderTrays() {
  $('#trayRow').innerHTML = trays.map(p => `<article class="tray" data-id="${p.id}">
    <img src="${p.img}" alt="${p.alt}" loading="lazy">
    <div class="tray-b">
      <h3>${p.name}</h3>
      <p>${p.mat}</p>
      <div class="tray-foot"><span class="price">${money(p.price)}</span><button class="add">أضف</button></div>
    </div>
  </article>`).join('');
}

function entries() {
  return Object.entries(cart).map(([k, q]) => {
    const [id, w] = k.split('|');
    const p = P.find(x => x.id === id);
    if (!p) return null;
    const label = p.unit === 'kg' ? WEIGHTS.find(x => x.k === w).l : 'صينية';
    return { key: k, p, w, q, label, unit: priceFor(p, w) };
  }).filter(Boolean);
}
const count = () => entries().reduce((s, e) => s + e.q, 0);
const subtotal = () => entries().reduce((s, e) => s + e.q * e.unit, 0);

function add(id, w) {
  const k = id + '|' + w;
  cart[k] = (cart[k] || 0) + 1;
  save(); paint();
}

function paint() {
  const n = count();
  $('#cnt').textContent = AR(n);
  document.title = (n ? '(' + AR(n) + ') ' : '') + 'قند — حلويات شرقية من غزة';
  renderSheet();
}

function renderSheet() {
  const es = entries(), body = $('#sheetBody');
  if (!es.length) {
    body.innerHTML = `<p class="empty">السلّة فاضية. اختر صنفك ووزنه من المنيو.</p>
      <button class="submit" id="go">روح للمنيو</button>`;
    $('#go').onclick = () => { close(); document.querySelector('#menu').scrollIntoView({behavior:'smooth'}); };
    return;
  }
  const sub = subtotal(), ship = sub >= FREE ? 0 : SHIP;
  body.innerHTML = `
    ${es.map(e => `<div class="line" data-key="${e.key}">
      <img src="${e.p.img}" alt="">
      <div>
        <h4>${e.p.name}</h4>
        <small>${e.label}</small>
        <div class="qty"><button data-act="dec" aria-label="أنقص">−</button><span>${AR(e.q)}</span><button data-act="inc" aria-label="زد">+</button></div>
        <button class="rm" data-act="rm">إزالة</button>
      </div>
      <div class="lp">${money(e.unit * e.q)}</div>
    </div>`).join('')}
    ${sub < FREE ? `<div class="note">باقي ${money(FREE - sub)} للتوصيل المجاني.</div>` : `<div class="note">توصيل مجاني ✓</div>`}
    <div class="sum"><span>المجموع</span><span>${money(sub)}</span></div>
    <div class="sum"><span>التوصيل</span><span>${ship ? money(ship) : 'مجاني'}</span></div>
    <div class="sum total"><span>الإجمالي</span><span>${money(sub + ship)}</span></div>
    <form class="co" id="co">
      <h3>إتمام الطلب (تجريبي)</h3>
      <div class="field"><label for="nm">الاسم</label><input id="nm" required placeholder="الاسم الكامل"></div>
      <div class="field"><label for="ph">الجوال</label><input id="ph" required inputmode="tel" placeholder="05X XXX XXXX"></div>
      <div class="field"><label for="ar">المنطقة</label>
        <select id="ar" required><option value="">اختر المنطقة</option>
          <option>غزة</option><option>جباليا</option><option>دير البلح</option><option>خان يونس</option><option>رفح</option>
        </select>
      </div>
      <div class="field"><label>وقت التوصيل</label>
        <select id="slot"><option>في أقرب وقت</option><option>بعد الظهر (١٢–٤)</option><option>مساءً (٤–٨)</option></select>
      </div>
      <div class="field"><label>الدفع</label>
        <div class="pays"><label class="pay"><input type="radio" name="pay" checked> عند الاستلام</label><label class="pay"><input type="radio" name="pay"> محفظة</label></div>
      </div>
      <button class="submit" type="submit">تأكيد الطلب · ${money(sub + ship)}</button>
    </form>`;
  body.querySelectorAll('[data-act]').forEach(b => {
    b.onclick = () => {
      const key = b.closest('.line').dataset.key, act = b.dataset.act;
      if (act === 'inc') cart[key]++;
      if (act === 'dec') { cart[key]--; if (cart[key] <= 0) delete cart[key]; }
      if (act === 'rm') delete cart[key];
      save(); paint();
    };
  });
  $('#co').onsubmit = ev => {
    ev.preventDefault();
    const nm = $('#nm').value.trim(), ph = $('#ph').value.trim(), ar = $('#ar').value, slot = $('#slot').value;
    if (!nm || !ph || !ar) return;
    const total = money(sub + ship);
    const order = 'QND-' + AR(String(Math.floor(Math.random() * 9000) + 1000));
    cart = {}; save(); paint();
    body.innerHTML = `<div class="done-box"><strong>وصل طلبك يا ${nm} ✓</strong>
      رقم الطلب ${order} · ${total}<br>${ar} · ${slot}. بنتصل على ${ph} قبل ما نطلع بالطلب.<br><br>
      <em>متجر تجريبي للعرض — لا يُنفَّذ طلب حقيقي.</em></div>
      <button class="submit" id="again">رجع للمنيو</button>`;
    $('#again').onclick = () => { close(); document.querySelector('#menu').scrollIntoView({behavior:'smooth'}); };
  };
}

function open() {
  $('#sheet').classList.add('on');
  $('#sheet').setAttribute('aria-hidden', 'false');
  $('#scrim').hidden = false;
  requestAnimationFrame(() => $('#scrim').classList.add('on'));
  document.body.style.overflow = 'hidden';
}
function close() {
  $('#sheet').classList.remove('on');
  $('#sheet').setAttribute('aria-hidden', 'true');
  $('#scrim').classList.remove('on');
  setTimeout(() => { $('#scrim').hidden = true; }, 260);
  document.body.style.overflow = '';
}

$('#basketBtn').onclick = open;
$('#closeSheet').onclick = close;
$('#scrim').onclick = close;
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

$('#rail').addEventListener('click', e => {
  const b = e.target.closest('button[data-cat]');
  if (!b) return;
  activeCat = b.dataset.cat;
  rail(); renderGrid();
});

document.addEventListener('click', e => {
  const card = e.target.closest('.card, .tray');
  if (!card) return;
  const id = card.dataset.id, p = P.find(x => x.id === id);
  const wb = e.target.closest('.weights button');
  if (wb) {
    card.querySelectorAll('.weights button').forEach(b => b.setAttribute('aria-pressed', String(b === wb)));
    const priceEl = card.querySelector('[data-price]');
    const lbl = WEIGHTS.find(x => x.k === wb.dataset.w).l;
    priceEl.innerHTML = money(priceFor(p, wb.dataset.w)) + `<small>${lbl}</small>`;
    return;
  }
  const addBtn = e.target.closest('.add');
  if (!addBtn) return;
  const sel = card.querySelector('.weights button[aria-pressed="true"]');
  const w = sel ? sel.dataset.w : 'tray';
  add(id, w);
  addBtn.textContent = 'تم ✓'; addBtn.classList.add('done');
  setTimeout(() => { addBtn.textContent = 'أضف'; addBtn.classList.remove('done'); }, 1200);
});

rail(); renderGrid(); renderTrays(); paint();
