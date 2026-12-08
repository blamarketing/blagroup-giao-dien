// Khung trang công khai, dùng chung cho bản duyệt (design/) và web chạy thật.
export const SITE = 'https://blagroup.de';
// Ảnh nằm trong design/assets/img (lấy từ bla.vn và blagroup.de cũ).
export const images = {
  meeting: ['gap-go-doanh-nghiep-biw-2026-09.webp', 'Gespräch zwischen BLA und dem Ausbildungspartner BiW', 'BLA làm việc với đối tác đào tạo BiW'],
  class: ['lop-hoc-b2-1.webp', 'Deutschkurs auf Niveau B2 bei BLA in Vietnam', 'Lớp tiếng Đức B2 tại BLA'],
  airport: ['tien-bay-hoc-vien.webp', 'Verabschiedung von Teilnehmenden am Flughafen', 'Tiễn học viên tại sân bay'],
  building: ['khai-truong-toa-nha.webp', 'Eröffnung des BLA-Gebäudes in Hanoi', 'Khai trương tòa nhà BLA tại Hà Nội'],
  nursing: ['khai-giang-2026-2027.webp', 'Lernende und Lehrkräfte bei BLA, Schuljahr 2026–2027', 'Học viên và giáo viên BLA, khai giảng 2026–2027'],
  build: ['nganh-xay-dung.webp', 'Ausbildung im Baugewerbe', 'Đào tạo ngành xây dựng'],
  stuttgart: ['eroffnung.jpg', 'Einladung zur Eröffnung der BLA Germany GmbH in Stuttgart am 13.06.2025', 'Thiệp mời khai trương BLA Germany tại Stuttgart ngày 13/06/2025'],
  tech: ['co-khi-dien.webp', 'Ausbildung in Metall- und Elektroberufen', 'Đào tạo cơ khí, điện'],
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
  const nav = [
    ['fachkraefte-aus-vietnam.html', 'Fachkräfte', 'Lao động tay nghề'],
    ['auszubildende-aus-vietnam.html', 'Auszubildende', 'Du học nghề'],
    ['pflegekraefte-aus-vietnam.html', 'Pflege', 'Điều dưỡng'],
    ['stellen.html', 'Stellen', 'Việc làm'],
    ['ratgeber.html', 'Ratgeber', 'Cẩm nang'],
    ['ueber-uns.html', 'Über uns', 'Giới thiệu'],
  ];
  const schema = [{
    '@context': 'https://schema.org', '@type': 'Organization', name: 'BLA Germany GmbH', url: SITE, email: 'contact@blagroup.de',
    address: { '@type': 'PostalAddress', streetAddress: 'Lange Str. 51', postalCode: '70174', addressLocality: 'Stuttgart', addressCountry: 'DE' },
    parentOrganization: { '@type': 'Organization', name: 'BLA Education Group', url: 'https://bla.vn' },
    sameAs: ['https://www.facebook.com/BLAGermany'],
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
<nav class="nav" aria-label="${t('Hauptmenü', 'Menu chính')}">${nav.map(([f, de, vi]) => `<a href="${f}"${f === page.file ? ' aria-current="page"' : ''}>${t(de, vi)}</a>`).join('')}</nav>
${live ? live.account : `<a href="login.html">${t('Arbeitgeber-Login', 'Đăng nhập doanh nghiệp')}</a>`}
<a class="btn small" href="kontakt.html">${t('Bedarf anfragen', 'Gửi nhu cầu')}</a>
</div></header>
<main id="main">
${body}
</main>
<footer><div class="wrap grid">
<div><img src="${a}logo-trang-ngang.png" alt="BLA Education Group" width="150" height="45"><p>${t('Fachkräfte und Auszubildende aus Vietnam für Unternehmen in Deutschland.', 'Lao động tay nghề và học viên nghề từ Việt Nam cho doanh nghiệp tại Đức.')}</p></div>
<div><strong>BLA Germany GmbH</strong><br>Lange Str. 51, 70174 Stuttgart<br><a href="tel:+4917623836988">+49 176 238 369 88</a><br><a href="mailto:contact@blagroup.de">contact@blagroup.de</a></div>
<div><strong>BLA Heidelberg</strong><br>Uferstraße 64, 69120 Heidelberg<br><a href="mailto:heidelberg@bla.vn">heidelberg@bla.vn</a><br><strong>Vietnam</strong><br>Hanoi · Da Nang · Ho-Chi-Minh-Stadt</div>
<div><a href="kontakt.html">${t('Kontakt', 'Liên hệ')}</a><br><a href="https://www.facebook.com/BLAGermany" rel="noopener" target="_blank">Facebook</a><br><a href="https://bla.vn" rel="noopener" target="_blank">bla.vn</a><br><a href="impressum.html">Impressum</a><br><a href="datenschutz.html">${t('Datenschutz', 'Quyền riêng tư')}</a><br><a href="#" data-consent-open>${t('Cookie-Einstellungen', 'Cài đặt cookie')}</a></div>
</div></footer>
<div class="mobilebar"><a class="btn" href="tel:+4917623836988">${t('Anrufen', 'Gọi điện')}</a><a class="btn" href="kontakt.html">${t('Termin buchen', 'Đặt lịch hẹn')}</a></div>
<script src="${a}site.js"></script>
</body>
</html>
`;
  if (live) {
    out = live.transform(out)
      .replace(/href="index\.html"/g, 'href="/"')
      .replace(/href="([a-z0-9-]+)\.html(\?[^"]*)?"/g, (_, name, q) => `href="/${name}${q || ''}"`);
  }
  return out;
}
