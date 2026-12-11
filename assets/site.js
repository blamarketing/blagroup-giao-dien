// Đo quảng cáo cho bản thiết kế: đồng ý cookie, sự kiện dataLayer, giữ nguồn UTM.
// Chưa nạp GTM thật và không gửi dữ liệu đi đâu.
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* file:// có thể chặn */ } },
};
const track = (event, data = {}) => window.dataLayer.push({ event, ...data });

// Google Consent Mode v2: mặc định từ chối cho đến khi khách bấm đồng ý.
const SIGNALS = ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage'];
const consent = (value) => Object.fromEntries(SIGNALS.map((s) => [s, value]));
gtag('consent', 'default', consent('denied'));
const choice = store.get('consent');
if (choice === 'granted') gtag('consent', 'update', consent('granted'));

const de = document.documentElement.lang === 'de';
const params = new URLSearchParams(location.search);
const SOURCES = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid', 'li_fat_id', 'fbclid'];
// Chỉ lưu nguồn quảng cáo trên máy khách sau khi họ đồng ý.
function keepSources() {
  for (const k of SOURCES) if (params.get(k)) store.set(k, params.get(k));
}
function showConsent() {
  if (document.querySelector('.consent')) return;
  const box = document.createElement('div');
  box.className = 'consent';
  box.innerHTML = de
    ? '<strong>Datenschutz-Einstellungen</strong><br>Wir möchten Statistik- und Marketing-Cookies verwenden. Sie entscheiden.<div class="actions"><button class="btn small" data-c="granted">Alle akzeptieren</button><button class="btn small" data-c="denied">Nur notwendige</button></div>'
    : '<strong>Cài đặt quyền riêng tư</strong><br>Chúng tôi muốn dùng cookie thống kê và quảng cáo. Bạn quyết định.<div class="actions"><button class="btn small" data-c="granted">Đồng ý tất cả</button><button class="btn small" data-c="denied">Chỉ cookie cần thiết</button></div>';
  box.addEventListener('click', (e) => {
    const c = e.target.dataset.c;
    if (!c) return;
    store.set('consent', c);
    gtag('consent', 'update', consent(c));
    if (c === 'granted') keepSources();
    else for (const k of SOURCES) store.set(k, '');
    box.remove();
  });
  document.body.append(box);
}
if (choice === 'granted') keepSources();
if (!choice) showConsent();
document.querySelectorAll('[data-consent-open]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); showConsent(); }));

// Gắn nguồn quảng cáo vào biểu mẫu để phòng HTQT biết khách đến từ đâu.
document.querySelectorAll('form[method=post]').forEach((f) => f.addEventListener('submit', () => {
  for (const k of SOURCES) {
    const value = params.get(k) || (store.get('consent') === 'granted' && store.get(k));
    if (value) f.append(Object.assign(document.createElement('input'), { type: 'hidden', name: k, value }));
  }
}));

// Menu trên điện thoại, và đóng menu xổ khi bấm ra ngoài hoặc nhấn Esc.
const burger = document.querySelector('.burger');
burger?.addEventListener('click', () => burger.setAttribute('aria-expanded', document.getElementById('menu').classList.toggle('open')));
const closeDrops = (except) => document.querySelectorAll('.drop[open]').forEach((d) => { if (d !== except) d.open = false; });
document.addEventListener('click', (e) => closeDrops(e.target.closest('.drop')));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrops(); });

document.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a) return;
  if (a.href.startsWith('tel:')) track('click_phone');
  else if (a.href.startsWith('mailto:')) track('click_email');
  else if (a.classList.contains('btn')) track('click_cta', { label: a.textContent.trim() });
});

document.querySelectorAll('form[data-lead]').forEach((f) => {
  f.addEventListener('submit', (e) => {
    e.preventDefault(); // bản thiết kế: không gửi dữ liệu
    location.href = `danke.html?typ=${f.dataset.lead}`;
  });
});

const typ = document.body.dataset.thanks !== undefined && params.get('typ');
if (typ) track('generate_lead', { lead_type: typ });
