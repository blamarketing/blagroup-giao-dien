// Khung trang công khai, dùng chung cho bản duyệt (design/) và web chạy thật.
import { CONTACT, LINKEDIN } from './contact.mjs';
export const SITE = 'https://blagroup.de';
// Ảnh nằm trong design/assets/img (lấy từ bla.vn, blagroup.de cũ và Drive của BLA).
export const images = {
  sglClass: ['lai-tau-lop-hoc.jpg', 'Lokführer-Klasse „Train up Vietnam“ von BLA und SGL in Hanoi', 'Lớp lái tàu "Train up Vietnam" của BLA và SGL tại Hà Nội'],
  sglStudents: ['lai-tau-hoc-vien.jpg', 'Zwei Teilnehmende der Lokführer-Klasse beim Lernen', 'Hai học viên lớp lái tàu đang học'],
  lutzMeeting: ['xxxlutz-gap-go.jpg', 'Teilnehmende des XXXLutz-Programms im Gespräch mit dem Unternehmen in Hanoi', 'Học viên chương trình XXXLutz trao đổi với doanh nghiệp tại Hà Nội'],
  lutzGuests: ['xxxlutz-doanh-nghiep.jpg', 'Vorstellung des Unternehmens vor den Teilnehmenden', 'Đại diện doanh nghiệp trình bày với học viên'],
  lutzKitchen: ['xxxlutz-thuc-hanh.jpg', 'Praktische Übung zur Gastronomie im XXXLutz-Programm', 'Học viên chương trình XXXLutz thực hành chế biến món ăn'],
  lutzClass: ['xxxlutz-lop-b2.jpg', 'Start der B2-Klasse für das XXXLutz-Programm', 'Khai giảng lớp B2 chương trình XXXLutz'],
  meeting: ['gap-go-doanh-nghiep-biw-2026-09.webp', 'Gespräch zwischen BLA und dem Ausbildungspartner BiW', 'BLA làm việc với đối tác đào tạo BiW'],
  class: ['lop-hoc-b2-1.webp', 'Deutschkurs bei BLA in Vietnam', 'Lớp tiếng Đức tại BLA'],
  airport: ['tien-bay-hoc-vien.webp', 'Verabschiedung von Teilnehmenden am Flughafen', 'Tiễn học viên tại sân bay'],
  building: ['khai-truong-toa-nha.webp', 'Eröffnung des BLA-Gebäudes in Hanoi', 'Khai trương tòa nhà BLA tại Hà Nội'],
  nursing: ['khai-giang-2026-2027.webp', 'Lernende und Lehrkräfte bei BLA, Schuljahr 2026–2027', 'Học viên và giáo viên BLA, khai giảng 2026–2027'],
  build: ['nganh-xay-dung.webp', 'BLA zu Besuch beim Bildungswerk BAU Hessen-Thüringen', 'BLA thăm đối tác đào tạo BiW (Bildungswerk BAU)'],
  stuttgart: ['eroffnung.jpg', 'Einladung zur Eröffnung der BLA Germany GmbH in Stuttgart am 13.06.2025', 'Thiệp mời khai trương BLA Germany tại Stuttgart ngày 13/06/2025'],
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
export const pageUrl = (file) => (file === 'index.html' ? `${SITE}/` : `${SITE}/${file.replace('.html', '')}`);

/**
 * live = null: bản thiết kế (có thanh duyệt, noindex).
 * live = { index, account, transform }: trang của web chạy thật.
 */
export function render(page, lang, live = null) {
  const t = (de, vi) => (lang === 'de' ? de : vi);
  const a = live ? '/assets/' : lang === 'de' ? 'assets/' : '../assets/';
  const faqs = [];
  const img = (key, eager = false) => {
    const [src, de, vi] = images[key];
    return `<img src="${a}img/${src}" alt="${esc(t(de, vi))}" width="800" height="600" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
  };
  const faq = (items) => {
    faqs.push(...items);
    return `<div class="faq">${items.map(([q, ans]) => `<details><summary>${t(...q)}</summary><p>${t(...ans)}</p></details>`).join('')}</div>`;
  };
  let body = page.body({ t, img, faq });
  const url = pageUrl(page.file);
  const title = t(...page.title);
  const desc = t(...page.desc);
  // Menu hai cấp: mục có mảng thứ tư là menu xổ xuống.
  const nav = [
    ['index.html', 'Startseite', 'Trang chủ'],
    ['', 'Lösungen', 'Giải pháp tuyển dụng', [
      ['auszubildende-aus-vietnam.html', 'Auszubildende', 'Du học nghề'],
      ['fachkraefte-aus-vietnam.html', 'Qualifizierte Fachkräfte', 'Lao động có tay nghề'],
      ['saisonarbeitskraefte-aus-vietnam.html', 'Saisonarbeitskräfte', 'Lao động thời vụ'],
    ]],
    ['bla-modell.html', 'Das BLA-Modell', 'Mô hình BLA'],
    ['', 'Branchen', 'Ngành nghề', [
      ['branchen.html', 'Alle Branchen', 'Tất cả ngành'],
      ['pflegekraefte-aus-vietnam.html', 'Gesundheit & Pflege', 'Y tế, điều dưỡng'],
      ['branche-gastronomie.html', 'Hotel & Gastronomie', 'Khách sạn, nhà hàng'],
      ['branche-bau.html', 'Bau & Handwerk', 'Xây dựng'],
      ['branche-metall-elektro.html', 'Metall & Elektro', 'Cơ khí, điện'],
      ['branche-logistik-bahn.html', 'Logistik & Bahn', 'Vận tải, đường sắt'],
    ]],
    ['referenzen.html', 'Referenzen', 'Dự án'],
    ['ueber-uns.html', 'Über BLA', 'Về BLA'],
    ['kontakt.html', 'Kontakt', 'Liên hệ'],
  ];
  const link = ([f, de, vi]) => `<a href="${f}"${f === page.file ? ' aria-current="page"' : ''}>${t(de, vi)}</a>`;
  const menu = nav.map((item) => (item[3]
    ? `<details class="drop" name="menu"><summary${item[3].some(([f]) => f === page.file) ? ' aria-current="true"' : ''}>${t(item[1], item[2])}</summary><div>${item[3].map(link).join('')}</div></details>`
    : link(item))).join('');
  const schema = [{
    '@context': 'https://schema.org', '@type': 'Organization', name: 'BLA Germany GmbH', url: SITE, email: CONTACT.email, telephone: CONTACT.phone,
    address: { '@type': 'PostalAddress', streetAddress: 'Lange Str. 51', postalCode: '70174', addressLocality: 'Stuttgart', addressCountry: 'DE' },
    parentOrganization: { '@type': 'Organization', name: 'BLA Education Group', url: 'https://bla.vn' },
    sameAs: ['https://www.facebook.com/BLAGermany', LINKEDIN],
  }];
  if (page.file !== 'index.html') {
    schema.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('Startseite', 'Trang chủ'), item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: title, item: url }] });
  }
  if (faqs.length) {
    schema.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, ans]) => ({ '@type': 'Question', name: t(...q), acceptedAnswer: { '@type': 'Answer', text: t(...ans) } })) });
  }
  if (page.article) {
    schema.push({ '@context': 'https://schema.org', '@type': 'Article', headline: title, dateModified: '2026-12-08', author: { '@type': 'Organization', name: 'BLA Germany' }, mainEntityOfPage: url });
  }

  const reviewBar = live ? '' : `<div class="review"><strong>BẢN THIẾT KẾ ĐỂ DUYỆT</strong>
<a href="${lang === 'de' ? 'vi/' : '../'}${page.file}">${lang === 'de' ? 'Xem tiếng Việt' : 'Xem tiếng Đức (bản đăng thật)'}</a>
<a href="${lang === 'de' ? '' : '../'}xem.html#${page.file}">Trang xem và góp ý</a></div>`;

  let out = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${live?.index ? '' : '<meta name="robots" content="noindex,nofollow">'}
<link rel="canonical" href="${url}">
<meta property="og:type" content="${page.article ? 'article' : 'website'}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/img/${images.meeting[0]}">
<link rel="icon" href="${a}logo-mau.png">
<link rel="stylesheet" href="${a}fonts.css">
<link rel="stylesheet" href="${a}site.css">
${schema.map(ld).join('\n')}
</head>
<body${page.file === 'danke.html' ? ' data-thanks' : ''}>
<a class="skip" href="#main">${t('Zum Inhalt', 'Đến nội dung')}</a>
${reviewBar}
<header class="top"><div class="wrap">
<a class="brand" href="index.html"><img src="${a}logo-mau.png" alt="BLA Education Group" width="170" height="65"></a>
<button class="burger" type="button" aria-expanded="false" aria-controls="menu">${t('Menü', 'Menu')}</button>
<nav class="nav" id="menu" aria-label="${t('Hauptmenü', 'Menu chính')}">${menu}</nav>
<div class="side-actions">${live ? live.account : `<a href="login.html">${t('Arbeitgeberportal', 'Cổng doanh nghiệp')}</a>`}
<a class="btn small" href="kontakt.html#anfrage">${t('Personalbedarf melden', 'Gửi nhu cầu')}</a></div>
</div></header>
<main id="main">
${body}
</main>
<section class="cta"><div class="wrap">
<div><h2>${t('Wie viele Stellen möchten Sie besetzen?', 'Quý công ty cần tuyển bao nhiêu vị trí?')}</h2>
<p>${t('Schildern Sie uns Ihren Bedarf. Wir melden uns innerhalb von zwei Werktagen.', 'Hãy cho chúng tôi biết nhu cầu. Chúng tôi phản hồi trong hai ngày làm việc.')}</p></div>
<div class="cta-side"><a class="cta-phone" href="tel:${CONTACT.tel}"><span aria-hidden="true">☎</span><span><small>${t('Rufen Sie uns an', 'Gọi cho chúng tôi')}</small><b>${CONTACT.phone}</b></span></a>
<a class="btn" href="kontakt.html#anfrage">${t('Personalbedarf melden', 'Gửi nhu cầu tuyển dụng')}</a></div>
</div></section>
<footer><div class="wrap cols">
<div><img class="logo" src="${a}logo-trang-ngang.png" alt="BLA Education Group" width="170" height="51">
<p><b>BLA Germany GmbH</b><br>${t('Fachkräfte und Auszubildende aus Vietnam für Unternehmen in Deutschland.', 'Lao động tay nghề và học viên nghề từ Việt Nam cho doanh nghiệp tại Đức.')}</p>
<h3>${t('Kontakt', 'Liên hệ')}</h3><p><a href="tel:${CONTACT.tel}">${CONTACT.phone}</a><br><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>
<div class="social"><a href="${LINKEDIN}" rel="noopener" target="_blank" aria-label="LinkedIn">in</a><a href="https://www.facebook.com/BLAGermany" rel="noopener" target="_blank" aria-label="Facebook">f</a><a href="https://bla.vn" rel="noopener" target="_blank" aria-label="bla.vn">vn</a></div>
<a class="gold-btn" href="kontakt.html#termin">${t('Erstgespräch anfragen', 'Hẹn trao đổi')}</a></div>
<div><h3>${t('Lösungen', 'Giải pháp')}</h3><ul>${nav[1][3].map((x) => `<li>${link(x)}</li>`).join('')}</ul>
<h3>${t('Branchen', 'Ngành nghề')}</h3><ul>${nav[3][3].slice(1).map((x) => `<li>${link(x)}</li>`).join('')}</ul></div>
<div><h3>${t('Standorte', 'Địa điểm')}</h3>
<p><b>Stuttgart</b><br>Lange Str. 51, 70174 Stuttgart</p><p><b>Heidelberg</b><br>Uferstraße 64, 69120 Heidelberg</p><p><b>Vietnam</b><br>Hanoi · Da Nang · Ho-Chi-Minh-Stadt</p></div>
<div><h3>${t('Mehr über BLA', 'Thông tin thêm')}</h3><ul>${[nav[2], nav[4], nav[5], ['ratgeber.html', 'Ratgeber', 'Cẩm nang'], nav[6]].map((x) => `<li>${link(x)}</li>`).join('')}</ul>
<h3>${t('Rechtliches', 'Pháp lý')}</h3><ul><li><a href="impressum.html">Impressum</a></li><li><a href="datenschutz.html">${t('Datenschutz', 'Quyền riêng tư')}</a></li><li><a href="#" data-consent-open>${t('Cookie-Einstellungen', 'Cài đặt cookie')}</a></li></ul></div>
</div>
<img class="skyline" src="${a}img/chan-trang.svg" alt="" width="1440" height="150" loading="lazy">
<p class="copy">© 2026 BLA Germany GmbH · BLA Education Group</p></footer>
<div class="mobilebar"><a class="btn" href="tel:${CONTACT.tel}">${t('Anrufen', 'Gọi điện')}</a><a class="btn" href="kontakt.html#anfrage">${t('Personalbedarf melden', 'Gửi nhu cầu')}</a></div>
<script src="${a}site.js"></script>
</body>
</html>
`;
  if (live) {
    out = live.transform(out)
      .replace(/href="index\.html"/g, 'href="/"')
      .replace(/href="([a-z0-9-]+)\.html([?#][^"]*)?"/g, (_, name, rest) => `href="/${name}${rest || ''}"`);
  }
  return out;
}
