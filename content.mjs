// TOÀN BỘ NỘI DUNG. Mỗi đoạn là cặp [tiếng Đức, tiếng Việt]. Sửa ở đây rồi chạy: node design/build.mjs
import { CONTACT } from './contact.mjs';

const REQUEST = ['Personalbedarf melden', 'Gửi nhu cầu tuyển dụng'];
const TALK = ['Erstgespräch anfragen', 'Hẹn trao đổi'];

// Hero: mỗi loại trang một kiểu, học theo bla.vn.
const intro = (t, { kicker, h1, sub, primary = ['#anfrage', ...REQUEST], secondary = ['kontakt.html#termin', ...TALK], chips }) => `<p class="kicker">${t(...kicker)}</p><h1>${t(...h1)}</h1><p>${t(...sub)}</p>${chips ? `<ul class="chips">${chips.map((c) => `<li>${t(...c)}</li>`).join('')}</ul>` : ''}
<div class="actions"><a class="btn" href="${primary[0]}">${t(primary[1], primary[2])}</a><a class="btn line" href="${secondary[0]}">${t(secondary[1], secondary[2])}</a></div>`;
const stripe = '<div class="stripe"></div>';
// Nền tím, ảnh bên phải: trang giải pháp.
const hero = (t, img, cfg) => `<div class="hero"><div class="wrap"><div>${intro(t, cfg)}</div><div class="shot">${img}</div></div></div>${stripe}`;
// Banner ảnh nền sáng: trang chủ.
const bannerHero = (t, img, cfg) => `<div class="hero banner"><div class="wrap"><div>${intro(t, cfg)}</div></div>${img}</div>${stripe}`;
// Ảnh tràn toàn khung, phủ tím: trang ngành.
const photoHero = (t, img, cfg, crumb) => `<div class="hero photo">${img}<div class="wrap"><div><p class="crumb">${crumb}</p>${intro(t, cfg)}</div></div></div>${stripe}`;
// Nền sáng, bên phải là khung danh sách: trang mô hình.
const panelHero = (t, cfg, title, items) => `<div class="hero steps-hero"><div class="wrap"><div>${intro(t, cfg)}</div><div class="panel"><p class="kicker">${t(...title)}</p><ol>${items.map(([name, note]) => `<li><b>${t(...name)}</b><span>${t(...note)}</span></li>`).join('')}</ol></div></div></div>${stripe}`;
// Nền tím có bảng số liệu đè lên mép dưới: trang giới thiệu.
const aboutHero = (t, img, cfg, figures) => `<div class="hero about"><div class="wrap"><div>${intro(t, cfg)}</div><div class="shot">${img}</div></div></div><div class="wrap figures">${figures}</div>`;
// Nền sáng, đường dẫn và tiêu đề: trang danh sách, liên hệ.
const lightHero = (t, title, sub, extra = '') => `<div class="hero light"><div class="wrap"><p class="crumb"><a href="index.html">${t('Startseite', 'Trang chủ')}</a> › ${t(...title)}</p><h1>${t(...title)}</h1><p>${t(...sub)}</p>${extra}</div></div>`;

const section = (inner, alt = false, id = '') => `<section${alt ? ' class="alt"' : ''}${id ? ` id="${id}"` : ''}><div class="wrap">${inner}</div></section>`;
const h2 = (t, de, vi) => `<h2>${t(de, vi)}</h2>`;
const cards = (t, list) => `<div class="grid">${list.map(([title, text, link]) => `<div class="card"><h3>${t(...title)}</h3><p>${t(...text)}</p>${link ? `<a class="more" href="${link[0]}">${t(link[1], link[2])} →</a>` : ''}</div>`).join('')}</div>`;
const picCards = (t, img, list) => `<div class="grid">${list.map(([key, title, text, link]) => `<div class="card pic">${img(key)}<div><h3>${t(...title)}</h3><p>${t(...text)}</p>${link ? `<a class="more" href="${link}">${t('Mehr erfahren', 'Xem thêm')} →</a>` : ''}</div></div>`).join('')}</div>`;
const rows = (t, list) => `<div class="scroll"><table><tbody>${list.map(([k, v]) => `<tr><th scope="row">${t(...k)}</th><td>${t(...v)}</td></tr>`).join('')}</tbody></table></div>`;
// Số chưa được phòng HTQT xác nhận thì để trống, không đăng số ước lượng.
const pending = (t) => `<span class="pending">${t('Zahl folgt', 'chờ số liệu')}</span>`;
const stats = (t) => `<div class="stats">
<div><strong>2017</strong>${t('Gründungsjahr der BLA Group', 'Năm thành lập BLA Group')}</div>
<div><strong>A1–B2</strong>${t('Deutschausbildung in Vietnam', 'Đào tạo tiếng Đức tại Việt Nam')}</div>
<div><strong>${pending(t)}</strong>${t('Vermittelte Auszubildende und Fachkräfte', 'Học viên và lao động đã sang Đức')}</div>
<div><strong>${pending(t)}</strong>${t('Partnerschulen in Vietnam', 'Trường đối tác tại Việt Nam')}</div></div>`;

// Mỗi bước: BLA làm gì, doanh nghiệp làm gì, kết quả nhận được.
const STAGES = [
  [['Bedarf klären', 'Làm rõ nhu cầu'], ['Berät und erstellt das Anforderungsprofil', 'Tư vấn, lập tiêu chí tuyển'], ['Nennen Beruf, Anzahl, Standort und Start', 'Cho biết nghề, số lượng, nơi làm, ngày bắt đầu'], ['Anforderungsprofil', 'Bản tiêu chí tuyển']],
  [['Vorauswahl', 'Sơ tuyển'], ['Sucht Bewerbende und prüft Sprache und Eignung', 'Tìm ứng viên, kiểm tra tiếng và mức phù hợp'], ['Bestätigen die Auswahlkriterien', 'Xác nhận tiêu chí chọn'], ['Liste passender Profile', 'Danh sách hồ sơ phù hợp']],
  [['Interview', 'Phỏng vấn'], ['Organisiert Termine und Übersetzung', 'Sắp lịch và phiên dịch'], ['Führen Gespräche, online oder in Vietnam, und entscheiden', 'Phỏng vấn trực tuyến hoặc tại Việt Nam và quyết định'], ['Zusagen und Verträge', 'Danh sách trúng tuyển, hợp đồng']],
  [['Vorbereitung in Vietnam', 'Chuẩn bị tại Việt Nam'], ['Unterrichtet Deutsch, Beruf und Alltag', 'Dạy tiếng Đức, kỹ năng nghề, đời sống'], ['Benennen eine Ansprechperson, gern mit Online-Treffen', 'Cử người phụ trách, nên gặp học viên trực tuyến'], ['Sprachnachweis', 'Chứng chỉ tiếng']],
  [['Visum und Start', 'Visa và nhận việc'], ['Begleitet Unterlagen, Anerkennung, Visum und Ankunft', 'Hỗ trợ hồ sơ, công nhận bằng, visa, đón đến'], ['Stellen den Vertrag, helfen bei Wohnung und Einarbeitung', 'Cung cấp hợp đồng, hỗ trợ chỗ ở và hướng dẫn việc'], ['Arbeitsbeginn im Betrieb', 'Bắt đầu làm việc']],
];
const process = (t) => `<ol class="steps">${STAGES.map(([title, bla, firm, result]) => `<li><h3>${t(...title)}</h3><p><b>BLA:</b> ${t(...bla)}.</p><p><b>${t('Sie', 'Doanh nghiệp')}:</b> ${t(...firm)}.</p><p class="result">${t('Ergebnis', 'Kết quả')}: ${t(...result)}</p></li>`).join('')}</ol>`;

const preparation = (t) => cards(t, [
  [['Deutsch', 'Tiếng Đức'], ['Unterricht von A1 bis B2 in den Zentren der BLA, mit Fachsprache für den Beruf.', 'Học từ A1 đến B2 tại trung tâm của BLA, có tiếng chuyên ngành.']],
  [['Beruf', 'Nghề'], ['Vorbereitung auf Aufgaben, Sicherheit und Abläufe, bei Projekten gemeinsam mit dem Betrieb.', 'Làm quen công việc, an toàn và quy trình; theo dự án có doanh nghiệp tham gia.']],
  [['Alltag in Deutschland', 'Đời sống tại Đức'], ['Kultur, Verhalten am Arbeitsplatz, Wohnen und Behörden.', 'Văn hóa, tác phong, chỗ ở và giấy tờ.']],
]);

const SECTORS = [['Pflege', 'Điều dưỡng'], ['Hotel und Gastronomie', 'Khách sạn, nhà hàng'], ['Bau', 'Xây dựng'], ['Metall und Elektro', 'Cơ khí, điện'], ['Logistik und Bahn', 'Vận tải, đường sắt'], ['Anderer Bereich', 'Lĩnh vực khác']];
const TYPES = [['Auszubildende', 'Học viên nghề'], ['Qualifizierte Fachkräfte', 'Lao động có tay nghề'], ['Saisonarbeitskräfte', 'Lao động thời vụ']];
// Giá trị gửi đi luôn là tiếng Đức; preset lấy theo trang khách đang xem.
const choose = (t, name, label, list, preset) => `<label>${t(...label)}<select name="${name}"><option value="">${t('Bitte auswählen', 'Chọn')}</option>${list.map(([de, vi]) => `<option value="${de}"${de === preset ? ' selected' : ''}>${t(de, vi)}</option>`).join('')}</select></label>`;

const leadForm = (t, preset = {}) => `<form data-lead="arbeitgeber">
<h3>${t(...REQUEST)}</h3>
<div class="two"><label>${t('Unternehmen', 'Công ty')} *<input name="company" required autocomplete="organization"></label>
<label>${t('Ansprechperson', 'Người liên hệ')} *<input name="name" required autocomplete="name"></label>
<label>${t('Geschäftliche E-Mail', 'Email công việc')} *<input type="email" name="email" required autocomplete="email"></label>
<label>${t('Position / Berufsprofil', 'Vị trí cần tuyển')} *<input name="position" required></label>
${choose(t, 'type', ['Art der Einstellung', 'Loại tuyển'], TYPES, preset.type)}
${choose(t, 'sector', ['Branche', 'Ngành'], SECTORS, preset.sector)}
<label>${t('Anzahl Stellen', 'Số vị trí')}<input type="number" name="count" min="1"></label>
<label>${t('Telefon (optional)', 'Điện thoại (không bắt buộc)')}<input type="tel" name="phone" autocomplete="tel"></label></div>
<label>${t('Nachricht (optional)', 'Nội dung (không bắt buộc)')}<textarea name="message" rows="3"></textarea></label>
<label class="check"><input type="checkbox" name="consent" required><span>${t('Ich habe die <a href="datenschutz.html">Datenschutzhinweise</a> gelesen.', 'Tôi đã đọc <a href="datenschutz.html">thông báo quyền riêng tư</a>.')}</span></label>
<button class="btn">${t('Personalbedarf senden', 'Gửi nhu cầu')}</button></form>`;

const contactLines = `<a href="tel:${CONTACT.tel}">${CONTACT.phone}</a><br><a href="mailto:${CONTACT.email}">${CONTACT.email}</a>`;

const leadSection = (t, preset) => section(`<div class="lead"><div>${h2(t, 'Sprechen wir über Ihren Bedarf', 'Trao đổi về nhu cầu của quý công ty')}
<p>${t('Eine kurze Nachricht genügt. Sie erhalten eine Einschätzung zu Berufen, Zeitplan und nächsten Schritten.', 'Chỉ cần vài dòng. Quý công ty sẽ nhận được đánh giá về ngành nghề, thời gian và bước tiếp theo.')}</p>
<p>${contactLines}</p><p><a href="kontakt.html#termin">${t('Lieber zuerst sprechen? Erstgespräch anfragen', 'Muốn trao đổi trước? Đặt lịch hẹn')} →</a></p></div>${leadForm(t, preset)}</div>`, true, 'anfrage');

const faqSection = (t, faq, items, alt = false) => section(h2(t, 'Häufige Fragen', 'Câu hỏi thường gặp') + faq(items), alt);

/* Dự án thật, chỉ ghi dữ kiện đã đăng trên bla.vn. Cần phòng HTQT xác nhận quyền công bố. */
const PROJECTS = {
  xxxlutz: {
    image: 'lutzMeeting', extra: ['lutzKitchen', 'lutzGuests'], name: ['XXXLutz: Ausbildung in der Gastronomie', 'XXXLutz: học nghề nhà hàng'],
    short: ['B2-Klasse in Hanoi, abgestimmt auf die Restaurants von XXXLutz in Baden-Württemberg.', 'Lớp B2 tại Hà Nội theo yêu cầu của hệ thống nhà hàng XXXLutz ở Baden-Württemberg.'],
    facts: [
      [['Bedarf', 'Nhu cầu'], ['Auszubildende für die Restaurants, u. a. in Heidelberg und Villingen', 'Học viên nghề cho nhà hàng tại Heidelberg, Villingen và nơi khác']],
      [['Vorbereitung in Vietnam', 'Chuẩn bị tại Việt Nam'], ['Deutsch bis B2 mit Bezug zur Gastronomie, Online-Treffen mit dem Unternehmen', 'Tiếng Đức đến B2 chuyên ngành nhà hàng, gặp trực tuyến với doanh nghiệp']],
      [['Stand', 'Tiến độ'], ['April 2026: Start der B2-Klasse mit 14 ausgewählten Teilnehmenden. August 2026: erstes Visum erteilt.', '04/2026: khai giảng lớp B2 với 14 học viên trúng tuyển. 08/2026: học viên đầu tiên nhận visa.']],
    ],
  },
  sgl: {
    image: 'sglClass', extra: ['sglStudents'], name: ['SGL: Ausbildung zum Lokführer', 'SGL: đào tạo lái tàu'],
    short: ['Sprache und Berufstheorie in Vietnam, danach Ausbildung bei SGL in Würzburg.', 'Học tiếng và lý thuyết nghề tại Việt Nam, sau đó đào tạo tại SGL ở Würzburg.'],
    facts: [
      [['Bedarf', 'Nhu cầu'], ['Nachwuchs für den Bahnbetrieb, Einsatzort Würzburg', 'Nhân lực lái tàu, làm việc tại Würzburg']],
      [['Vorbereitung in Vietnam', 'Chuẩn bị tại Việt Nam'], ['Rund 6 Monate: Deutsch, Bahnsicherheit und Betriebsregeln', 'Khoảng 6 tháng: tiếng Đức, an toàn đường sắt, quy tắc vận hành']],
      [['Stand', 'Tiến độ'], ['November 2025: Kooperation unterzeichnet. Dezember 2025: Klassenstart mit 22 Teilnehmenden.', '11/2025: ký hợp tác. 12/2025: khai giảng lớp 22 học viên.']],
    ],
  },
};
const projectCards = (t, img, keys) => picCards(t, img, keys.map((k) => [PROJECTS[k].image, PROJECTS[k].name, PROJECTS[k].short, `referenzen.html`]));

const INDUSTRIES = [
  { file: 'pflegekraefte-aus-vietnam.html', sector: 'Pflege', image: 'nursing', name: ['Gesundheit & Pflege', 'Y tế, điều dưỡng'], short: ['Kliniken, Pflegeheime, ambulante Dienste.', 'Bệnh viện, viện dưỡng lão, chăm sóc tại nhà.'] },
  { file: 'branche-gastronomie.html', sector: 'Hotel und Gastronomie', image: 'lutzKitchen', name: ['Hotel & Gastronomie', 'Khách sạn, nhà hàng'], short: ['Küche, Service, Hotel, Bäckerei.', 'Bếp, phục vụ, lễ tân, làm bánh.'] },
  { file: 'branche-bau.html', sector: 'Bau', image: 'build', name: ['Bau & Handwerk', 'Xây dựng'], short: ['Hoch- und Tiefbau, Ausbau.', 'Xây dựng dân dụng, hạ tầng, hoàn thiện.'] },
  { file: 'branche-metall-elektro.html', sector: 'Metall und Elektro', image: 'meeting', name: ['Metall & Elektro', 'Cơ khí, điện'], short: ['Mechatronik, Elektronik, Metallbau.', 'Cơ điện tử, điện tử, gia công kim loại.'] },
  { file: 'branche-logistik-bahn.html', sector: 'Logistik und Bahn', image: 'sglClass', name: ['Logistik & Bahn', 'Vận tải, đường sắt'], short: ['Lokführer, Lager, Logistik.', 'Lái tàu, kho vận.'] },
];
const industryCards = (t, img) => picCards(t, img, INDUSTRIES.map((i) => [i.image, i.name, i.short, i.file]));

const team = (t) => `<div class="grid"><div class="card"><h3>${t('Abteilung Internationale Kooperation', 'Phòng Hợp tác quốc tế')}</h3><p>${t('Ihr erster Kontakt für Anfragen und Projekte', 'Đầu mối nhận yêu cầu và dự án')}<br>${contactLines}</p></div>
<div class="card"><h3>Hoang Ha Phan</h3><p>${t('Geschäftsführer BLA Germany, Stuttgart', 'Giám đốc BLA Germany, Stuttgart')}<br>Lange Str. 51, 70174 Stuttgart</p></div>
<div class="card"><h3>Hanh Ho</h3><p>${t('Ansprechperson in Heidelberg', 'Phụ trách tại Heidelberg')}<br>Uferstraße 64, 69120 Heidelberg</p></div></div>`;

// Trang giải pháp: đúng 9 mục phòng HTQT yêu cầu.
const service = (cfg) => ({ t, img, faq }) => hero(t, img(cfg.image, true), cfg)                       // 1. Giới thiệu
  + section(h2(t, 'Zielgruppe und Anforderungen', 'Đối tượng và tiêu chuẩn ứng viên') + rows(t, cfg.audience))
  + section(h2(t, 'Branchen', 'Ngành nghề cung ứng') + industryCards(t, img), true)
  + section(h2(t, 'Vorbereitung in Vietnam', 'Chương trình đào tạo và chuẩn bị') + preparation(t))
  + section(h2(t, 'Ablauf und Zeitrahmen', 'Quy trình và thời gian') + `<p>${t(...cfg.timeline)}</p>` + process(t), true)
  + section(h2(t, 'Wer macht was?', 'Trách nhiệm hai bên') + rows(t, [
    [['BLA', 'BLA'], ['Auswahl, Deutschunterricht, Vorbereitung, Unterlagen, Visumbegleitung, Betreuung nach der Ankunft', 'Tuyển chọn, dạy tiếng, chuẩn bị, hồ sơ, hỗ trợ visa, đồng hành sau khi đến']],
    [['Ihr Betrieb', 'Doanh nghiệp'], cfg.duty],
  ]))
  + section(h2(t, 'Projekte aus der Praxis', 'Dự án thực tế') + projectCards(t, img, ['xxxlutz', 'sgl']), true)
  + faqSection(t, faq, cfg.faqs)
  + leadSection(t, { type: cfg.type });

// Trang ngành.
const industry = (file, cfg) => {
  const me = INDUSTRIES.find((i) => i.file === file);
  return {
    file, title: cfg.title, desc: cfg.desc, keyword: cfg.keyword, goal: 'Trang đích theo ngành, dẫn sang biểu mẫu đã chọn sẵn ngành',
    body: ({ t, img, faq }) => photoHero(t, img(me.image, true), { kicker: ['Branche', 'Ngành'], h1: cfg.h1, sub: cfg.sub }, `<a href="branchen.html">${t('Branchen', 'Ngành nghề')}</a> › ${t(...me.name)}`)
      + section(h2(t, 'Berufe', 'Vị trí cung ứng') + rows(t, cfg.jobs))
      + section(h2(t, 'Zwei Wege für Ihren Betrieb', 'Hai cách tuyển') + cards(t, [
        [['Auszubildende', 'Học viên nghề'], cfg.azubi, ['auszubildende-aus-vietnam.html', 'Zur Lösung', 'Xem giải pháp']],
        [['Qualifizierte Fachkräfte', 'Lao động có tay nghề'], cfg.skilled, ['fachkraefte-aus-vietnam.html', 'Zur Lösung', 'Xem giải pháp']],
      ]), true)
      + (cfg.project ? section(h2(t, 'Projekt aus der Praxis', 'Dự án thực tế') + projectCards(t, img, [cfg.project])) : '')
      + (cfg.faqs ? faqSection(t, faq, cfg.faqs) : '')
      + leadSection(t, { sector: me.sector }),
  };
};

/* Bài viết: trả lời ngắn → mục lục → nội dung → nguồn → FAQ → hộp kêu gọi → bài liên quan */
export const articles = [
  {
    file: 'ratgeber-beschleunigtes-fachkraefteverfahren.html', image: 'meeting',
    h1: ['Beschleunigtes Fachkräfteverfahren: Ablauf, Kosten, Voraussetzungen', 'Thủ tục tuyển dụng lao động nhanh (§ 81a): quy trình, chi phí, điều kiện'],
    title: ['Beschleunigtes Fachkräfteverfahren: Ablauf & Kosten', 'Thủ tục nhanh § 81a: quy trình và chi phí'],
    desc: ['§ 81a AufenthG erklärt: So leiten Arbeitgeber das beschleunigte Fachkräfteverfahren ein, was es kostet und für wen es gilt.', 'Giải thích § 81a: doanh nghiệp Đức khởi động thủ tục nhanh thế nào, chi phí và đối tượng áp dụng.'],
    keyword: 'beschleunigtes fachkräfteverfahren',
    quick: ['Arbeitgeber können in Vollmacht der Fachkraft bei der zuständigen Ausländerbehörde ein beschleunigtes Verfahren einleiten. Die Behörde erhebt dafür 411 Euro.', 'Doanh nghiệp được ủy quyền có thể nộp đề nghị làm thủ tục nhanh tại Sở Ngoại kiều. Phí của cơ quan này là 411 euro.'],
    parts: [
      [['Für wen gilt das Verfahren?', 'Áp dụng cho ai?'], ['Unter anderem für die Berufsausbildung (§ 16a), die Anerkennung ausländischer Abschlüsse (§ 16d), Fachkräfte mit Berufsausbildung (§ 18a) oder Hochschulabschluss (§ 18b) und die Blaue Karte EU (§ 18g AufenthG).', 'Gồm: học nghề (§ 16a), công nhận bằng cấp nước ngoài (§ 16d), lao động có bằng nghề (§ 18a) hoặc bằng đại học (§ 18b) và Thẻ xanh EU (§ 18g Luật Cư trú).']],
      [['Wie läuft es ab?', 'Quy trình thế nào?'], ['Sie erhalten eine Vollmacht der Fachkraft, schließen mit der Ausländerbehörde eine Vereinbarung und reichen die Unterlagen ein. Die Behörde koordiniert Anerkennungsstelle und Bundesagentur für Arbeit. Mit der Vorabzustimmung beantragt die Fachkraft das Visum.', 'Doanh nghiệp lấy giấy ủy quyền của người lao động, ký thỏa thuận với Sở Ngoại kiều và nộp hồ sơ. Cơ quan này phối hợp với nơi công nhận bằng và Cục Việc làm Liên bang. Có văn bản chấp thuận trước, người lao động nộp visa.']],
      [['Was kostet es?', 'Chi phí bao nhiêu?'], ['Die Gebühr der Ausländerbehörde beträgt 411 Euro. Kosten für Anerkennung, Übersetzungen und Visum kommen hinzu. Arbeitgeber können die Gebühren übernehmen.', 'Phí của Sở Ngoại kiều là 411 euro, chưa gồm phí công nhận bằng, dịch thuật và visa. Doanh nghiệp có thể trả thay.']],
      [['Wie BLA unterstützt', 'BLA hỗ trợ gì'], ['Wir bereiten die Unterlagen in Vietnam vor, organisieren Übersetzungen und halten die Bewerberinnen und Bewerber über jeden Schritt informiert.', 'Chúng tôi chuẩn bị hồ sơ tại Việt Nam, tổ chức dịch thuật và thông báo cho ứng viên từng bước.']],
    ],
    sources: [['make-it-in-germany.com: Beschleunigtes Fachkräfteverfahren', 'https://www.make-it-in-germany.com/de/unternehmen/rekrutieren/einreise/das-beschleunigte-fachkraefteverfahren']],
    faqs: [[['Garantiert das Verfahren ein Visum?', 'Thủ tục này có bảo đảm được visa không?'], ['Nein. Es verkürzt Fristen, die Entscheidung bleibt bei den Behörden.', 'Không. Thủ tục rút ngắn thời hạn, quyết định vẫn thuộc cơ quan chức năng.']]],
  },
  {
    file: 'ratgeber-azubis-aus-vietnam-einstellen.html', image: 'class',
    h1: ['Azubis aus Vietnam einstellen: Leitfaden für Betriebe', 'Tuyển học viên nghề Việt Nam: cẩm nang cho doanh nghiệp'],
    title: ['Azubis aus Vietnam einstellen: Leitfaden | BLA', 'Tuyển học viên nghề Việt Nam: cẩm nang | BLA'],
    desc: ['Voraussetzungen, Ablauf, Zeitplan und Integration: Was Betriebe wissen sollten, bevor sie Auszubildende aus Vietnam einstellen.', 'Điều kiện, quy trình, thời gian và hội nhập: điều doanh nghiệp cần biết trước khi nhận học viên Việt Nam.'],
    keyword: 'azubis aus vietnam, auszubildende aus vietnam, azubis aus dem ausland',
    quick: ['Für das Visum zur Ausbildung braucht es einen Ausbildungsvertrag und in der Regel Deutschkenntnisse auf Niveau B1.', 'Để xin visa học nghề cần có hợp đồng đào tạo và thông thường là tiếng Đức trình độ B1.'],
    parts: [
      [['Voraussetzungen', 'Điều kiện'], ['Schulabschluss, Ausbildungsvertrag, Sprachnachweis, gesicherter Lebensunterhalt und in vielen Fällen die Zustimmung der Bundesagentur für Arbeit.', 'Tốt nghiệp phổ thông, hợp đồng đào tạo, chứng chỉ tiếng, bảo đảm sinh hoạt phí và trong nhiều trường hợp cần Cục Việc làm Liên bang chấp thuận.']],
      [['Zeitplan', 'Thời gian'], ['Beginnen Sie früh: Für einen Start im August oder September sollten Auswahlgespräche möglichst im Winter oder Frühjahr stattfinden.', 'Nên làm sớm: để nhập học tháng 8 hoặc 9, nên phỏng vấn từ mùa đông hoặc mùa xuân.']],
      [['Vergütung', 'Lương học nghề'], ['Es gilt mindestens die gesetzliche Mindestausbildungsvergütung oder der Tarif. Für das Visum kann ein höherer Betrag nötig sein, um den Lebensunterhalt zu sichern.', 'Tối thiểu theo mức lương học nghề luật định hoặc thỏa ước ngành. Để được cấp visa có thể cần mức cao hơn nhằm bảo đảm sinh hoạt phí.']],
      [['Integration', 'Hội nhập'], ['Eine feste Ansprechperson im Betrieb, Hilfe bei Wohnung und Behörden und Sprachförderung während der Ausbildung senken das Abbruchrisiko.', 'Một người phụ trách cố định, hỗ trợ chỗ ở, giấy tờ và học tiếng trong thời gian đào tạo giúp giảm nguy cơ bỏ dở.']],
    ],
    sources: [['make-it-in-germany.com: Informationen für Unternehmen', 'https://www.make-it-in-germany.com/de/unternehmen']],
    faqs: [[['Welches Sprachniveau bringen die Bewerber mit?', 'Ứng viên có trình độ tiếng nào?'], ['BLA bildet von A1 bis B2 aus. Das erreichte Niveau steht in jedem Profil.', 'BLA đào tạo từ A1 đến B2. Trình độ đạt được ghi trong từng hồ sơ.']]],
  },
  {
    file: 'ratgeber-mindestausbildungsverguetung-2027.html', image: 'class',
    h1: ['Mindest&shy;ausbildungs&shy;vergütung 2027: Was Betriebe zahlen müssen', 'Lương học nghề tối thiểu 2027: doanh nghiệp phải trả bao nhiêu'],
    title: ['Mindestausbildungsvergütung 2027: alle Beträge', 'Lương học nghề tối thiểu 2027: các mức'],
    desc: ['764 Euro im ersten Jahr: die Mindestausbildungsvergütung 2027 im Überblick und was bei Azubis aus dem Ausland zu beachten ist.', '764 euro cho năm đầu: các mức tối thiểu 2027 và lưu ý khi nhận học viên từ nước ngoài.'],
    keyword: 'mindestausbildungsvergütung 2027',
    quick: ['Für Ausbildungen, die 2027 beginnen, gelten mindestens 764 Euro brutto im ersten Jahr.', 'Với hợp đồng bắt đầu trong năm 2027, mức tối thiểu năm đầu là 764 euro trước thuế.'],
    table: [['1. Ausbildungsjahr', 'Năm 1', '764 €'], ['2. Ausbildungsjahr', 'Năm 2', '902 €'], ['3. Ausbildungsjahr', 'Năm 3', '1.031 €'], ['4. Ausbildungsjahr', 'Năm 4', '1.070 €']],
    parts: [
      [['Tarifverträge', 'Thỏa ước ngành'], ['Tarifliche Regelungen gehen vor. In vielen Branchen liegen die Vergütungen deutlich über dem Minimum.', 'Quy định theo thỏa ước được ưu tiên áp dụng. Nhiều ngành trả cao hơn hẳn mức tối thiểu.']],
      [['Azubis aus dem Ausland', 'Học viên từ nước ngoài'], ['Für das Visum prüft die Behörde, ob der Lebensunterhalt gesichert ist. Die Mindestvergütung reicht dafür oft nicht allein. Klären Sie den Betrag vor Vertragsabschluss.', 'Khi xét visa, cơ quan chức năng kiểm tra sinh hoạt phí. Chỉ mức tối thiểu thường chưa đủ. Nên xác định mức lương trước khi ký hợp đồng.']],
    ],
    sources: [['BIBB: Mindestausbildungsvergütung steigt 2027 auf 764 Euro', 'https://www.bibb.de/de/pressemitteilung_229684.php']],
    faqs: [[['Gilt der Betrag auch für Verträge von 2026?', 'Hợp đồng ký 2026 có áp dụng mức này không?'], ['Nein, maßgeblich ist das Jahr des Ausbildungsbeginns.', 'Không, tính theo năm bắt đầu đào tạo.']]],
  },
  {
    file: 'ratgeber-vorbereitung-in-vietnam.html', image: 'class', date: ['20. September 2024', '20/09/2024'],
    h1: ['Wie BLA vor der Ausreise auf die Arbeit in Deutschland vorbereitet', 'BLA chuẩn bị cho học viên thế nào trước khi sang Đức'],
    title: ['So bereitet BLA auf Deutschland vor | BLA', 'BLA chuẩn bị trước khi sang Đức | BLA'],
    desc: ['Deutsch von A1 bis B1, Kultur, Arbeitsalltag und Soft Skills: So bereitet BLA Lernende in Vietnam vor.', 'Tiếng Đức A1 đến B1, văn hóa, tác phong và kỹ năng mềm: BLA chuẩn bị cho học viên tại Việt Nam.'],
    keyword: 'deutschausbildung vietnam, vorbereitung auszubildende',
    quick: ['Sprachunterricht, interkulturelle Vorbereitung und praktische Übungen zum Arbeitsalltag.', 'Học tiếng, chuẩn bị văn hóa và thực hành tình huống công việc.'],
    parts: [
      [['Deutschunterricht', 'Tiếng Đức'], ['Systematischer Unterricht von A1 bis B1 mit der P4F-Lehrmethode, die auf das Sprechen im Alltag setzt. Für starke Lernende gibt es Aufbaukurse.', 'Học bài bản từ A1 đến B1 theo phương pháp P4F, chú trọng nói trong đời sống. Học viên khá giỏi có khóa nâng cao.']],
      [['Kultur und Arbeitsalltag', 'Văn hóa và tác phong'], ['Kurse zur deutschen Kultur und zum Verhalten am Arbeitsplatz, mit Übungen zu typischen Arbeitssituationen.', 'Học văn hóa Đức và tác phong làm việc, thực hành các tình huống công việc thường gặp.']],
      [['Soft Skills', 'Kỹ năng mềm'], ['Kommunikation, Teamarbeit und kritisches Denken.', 'Giao tiếp, làm việc nhóm và tư duy phản biện.']],
    ],
  },
  {
    file: 'ratgeber-bla-germany-in-stuttgart.html', image: 'stuttgart', date: ['31. Mai 2025', '31/05/2025'],
    h1: ['BLA Germany eröffnet Hauptsitz in Stuttgart', 'BLA Germany khai trương trụ sở tại Stuttgart'],
    title: ['Neuer Hauptsitz in Stuttgart | BLA Germany', 'Trụ sở mới tại Stuttgart | BLA Germany'],
    desc: ['Die BLA Germany GmbH, Tochter der BLA Education Group, hat ihren Hauptsitz in der Lange Str. 51 in Stuttgart.', 'BLA Germany GmbH, công ty con của BLA Education Group, đặt trụ sở tại Lange Str. 51, Stuttgart.'],
    keyword: 'bla germany stuttgart',
    quick: ['Die BLA Germany GmbH sitzt in der Lange Str. 51, 70174 Stuttgart.', 'BLA Germany GmbH đặt tại Lange Str. 51, 70174 Stuttgart.'],
    parts: [
      [['Eine Tochter der BLA Education Group', 'Công ty con của BLA Education Group'], ['Ziel ist es, junge Menschen aus Vietnam von der Ankunft in Deutschland bis zur dauerhaften Beschäftigung zu begleiten.', 'Mục tiêu là đồng hành với người trẻ Việt Nam từ khi đến Đức tới khi có việc làm lâu dài.']],
      [['Eröffnung', 'Khai trương'], ['Nach einem Jahr Vorbereitung erhielt das Unternehmen im März 2025 die Betriebserlaubnis. Zur Eröffnung lud BLA Germany für den 13. Juni 2025 ein.', 'Sau một năm chuẩn bị, công ty nhận giấy phép hoạt động tháng 3/2025. BLA Germany mời dự khai trương ngày 13/06/2025.']],
    ],
  },
];

const articleCards = (t, img, except, max = 99) => picCards(t, img, articles.filter((a) => a.file !== except).slice(0, max).map((a) => [a.image, a.h1, a.desc, a.file]));

const articlePages = articles.map((a) => ({
  file: a.file, title: a.title, desc: a.desc, keyword: a.keyword, article: true,
  goal: 'Kéo tìm kiếm tự nhiên, dẫn sang biểu mẫu doanh nghiệp',
  body: ({ t, img, faq }) => `<div class="wrap crumb"><a href="index.html">${t('Startseite', 'Trang chủ')}</a> › <a href="ratgeber.html">${t('Ratgeber', 'Cẩm nang')}</a></div>
<section><div class="wrap article"><aside class="toc"><strong>${t('Inhalt', 'Mục lục')}</strong>${a.parts.map((p, i) => `<a href="#t${i}">${t(...p[0])}</a>`).join('')}</aside>
<article><h1>${t(...a.h1)}</h1><p class="note">${a.date ? t('Redaktion BLA Germany · ' + a.date[0], 'Ban biên tập BLA Germany · ' + a.date[1]) : t('Redaktion BLA Germany · Stand: 8. Dezember 2026', 'Ban biên tập BLA Germany · Cập nhật: 08/12/2026')}</p>
<div class="quick"><strong>${t('Kurz beantwortet', 'Trả lời nhanh')}:</strong> ${t(...a.quick)}</div>
${a.table ? `<h2>${t('Beträge 2027', 'Các mức 2027')}</h2><table><tbody>${a.table.map(([de, vi, v]) => `<tr><th scope="row">${t(de, vi)}</th><td>${v}</td></tr>`).join('')}</tbody></table>` : ''}
${a.parts.map((p, i) => `<h2 id="t${i}">${t(...p[0])}</h2><p>${t(...p[1])}</p>`).join('')}
${a.sources ? `<p class="note">${t('Quelle', 'Nguồn')}: ${a.sources.map(([n, u]) => `<a href="${u}" rel="noopener" target="_blank">${n}</a>`).join(', ')}. ${t('Allgemeine Information, keine Rechtsberatung.', 'Thông tin tham khảo, không phải tư vấn pháp lý.')}</p>` : ''}
${a.faqs ? `<h2>${t('Häufige Fragen', 'Câu hỏi thường gặp')}</h2>${faq(a.faqs)}` : ''}
<div class="box"><h3>${t('Sie suchen Auszubildende oder Fachkräfte?', 'Bạn đang tìm học viên nghề hoặc lao động?')}</h3><p>${t('Wir stellen Ihnen passende Profile aus Vietnam vor.', 'Chúng tôi giới thiệu hồ sơ phù hợp từ Việt Nam.')}</p><a class="btn white" href="kontakt.html#anfrage">${t(...REQUEST)}</a></div></article></div></section>
${section(h2(t, 'Weiterlesen', 'Bài liên quan') + articleCards(t, img, a.file, 3), true)}`,
}));

const legal = (file, de, vi, deHtml, viHtml) => ({
  file, title: [`${de} | BLA Germany`, `${vi} | BLA Germany`], desc: [`${de} der BLA Germany GmbH.`, `${vi} của BLA Germany GmbH.`],
  goal: 'Bắt buộc theo luật Đức và để được duyệt quảng cáo', keyword: '–',
  body: ({ t }) => section(`<h1>${t(de, vi)}</h1>${t(deHtml, viHtml)}`),
});

// Tin mẫu. Trang này không nằm trên menu, ứng viên vào bằng link từ bài đăng.
const jobs = [
  ['class', ['Auszubildende Mechatronik (m/w/d)', 'Học nghề cơ điện tử'], ['Frankfurt am Main · Start August 2027 · Deutsch B1', 'Frankfurt am Main · Bắt đầu 08/2027 · Tiếng Đức B1']],
  ['nursing', ['Auszubildende Pflegefachkraft (m/w/d)', 'Học nghề điều dưỡng'], ['Baden-Württemberg · Start 2027 · Deutsch B1/B2', 'Baden-Württemberg · Bắt đầu 2027 · Tiếng Đức B1/B2']],
  ['build', ['Auszubildende Baugewerbe (m/w/d)', 'Học nghề xây dựng'], ['Thüringen · Start 2027 · Deutsch B1', 'Thüringen · Bắt đầu 2027 · Tiếng Đức B1']],
];

export const pages = [
  {
    file: 'index.html',
    title: ['Auszubildende & Fachkräfte aus Vietnam | BLA Germany', 'Trang chủ | BLA Germany'],
    desc: ['BLA gewinnt für Unternehmen in Deutschland Auszubildende, Fachkräfte und Saisonkräfte aus Vietnam: Deutschausbildung, Auswahl, Visum, Begleitung.', 'BLA cung ứng học viên nghề, lao động tay nghề và thời vụ Việt Nam cho doanh nghiệp Đức: đào tạo tiếng, tuyển chọn, visa, đồng hành.'],
    keyword: 'fachkräfte aus vietnam, fachkräfte aus dem ausland, thương hiệu BLA Germany',
    goal: 'Dẫn doanh nghiệp Đức tới biểu mẫu hoặc đặt lịch',
    body: ({ t, img, faq }) => bannerHero(t, img('lutzMeeting', true), {
      kicker: ['Für Unternehmen in Deutschland', 'Dành cho doanh nghiệp tại Đức'],
      h1: ['Auszubildende und Fachkräfte <em>aus Vietnam</em>', 'Học viên nghề và lao động tay nghề <em>từ Việt Nam</em>'],
      sub: ['BLA bildet in Vietnam selbst aus: Deutsch, Beruf und Alltag. Wir wählen passend zu Ihrem Betrieb aus und begleiten bis zum Arbeitsstart.', 'BLA tự đào tạo tại Việt Nam: tiếng Đức, nghề và đời sống. Chúng tôi tuyển theo nhu cầu của doanh nghiệp và đồng hành đến ngày nhận việc.'],
    })
      + section(h2(t, 'BLA in Zahlen', 'Năng lực BLA') + stats(t), true)
      + section(h2(t, 'Unsere Lösungen', 'Giải pháp tuyển dụng') + picCards(t, img, [
        ['lutzClass', ['Auszubildende', 'Du học nghề'], ['Nachwuchs mit Deutschkenntnissen für Ihr Ausbildungsjahr.', 'Người trẻ đã học tiếng Đức cho năm đào tạo mới.'], 'auszubildende-aus-vietnam.html'],
        ['sglStudents', ['Qualifizierte Fachkräfte', 'Lao động có tay nghề'], ['Mit Abschluss und Erfahrung, Anerkennung begleitet.', 'Có bằng cấp, kinh nghiệm, được hỗ trợ công nhận bằng.'], 'fachkraefte-aus-vietnam.html'],
        ['airport', ['Saisonarbeitskräfte', 'Lao động thời vụ'], ['Verstärkung für Ihre Hochsaison.', 'Bổ sung nhân lực cho mùa cao điểm.'], 'saisonarbeitskraefte-aus-vietnam.html'],
      ]))
      + section(h2(t, 'Wartezeit wird Qualifizierungszeit', 'Thời gian chờ visa là thời gian đào tạo') + `<p>${t('Bis das Visum da ist, lernen Ihre künftigen Mitarbeitenden weiter. So starten sie besser vorbereitet.', 'Trong lúc chờ visa, nhân viên tương lai của bạn tiếp tục học, nên bắt đầu công việc với sự chuẩn bị tốt hơn.')}</p>` + preparation(t), true)
      + section(h2(t, 'So läuft die Zusammenarbeit', 'Quy trình tuyển dụng') + process(t))
      + section(h2(t, 'Branchen', 'Ngành nghề tuyển dụng') + industryCards(t, img), true)
      + section(h2(t, 'Ausgewählte Projekte', 'Dự án tiêu biểu') + projectCards(t, img, ['xxxlutz', 'sgl']))
      + section(h2(t, 'Unsere Partner', 'Đối tác') + cards(t, [
        [['XXXLutz', 'XXXLutz'], ['Ausbildung in der Gastronomie.', 'Học nghề nhà hàng.']],
        [['SGL', 'SGL'], ['Ausbildung zum Lokführer.', 'Đào tạo lái tàu.']],
        [['BiW Bildungswerk BAU Hessen-Thüringen', 'BiW Bildungswerk BAU Hessen-Thüringen'], ['Ausbildungspartner im Bau seit 2024.', 'Đối tác đào tạo xây dựng từ 2024.']],
      ]), true)
      + section(h2(t, 'Ihre Ansprechpersonen', 'Đội ngũ phụ trách') + team(t))
      + faqSection(t, faq, [
        [['Wie lange dauert es bis zum Start?', 'Bao lâu thì ứng viên đi làm được?'], ['Das hängt vom Sprachstand und von den Behörden ab. In der Regel sollten Sie 6 bis 12 Monate einplanen.', 'Tùy trình độ tiếng và thủ tục. Thông thường nên dự trù 6 đến 12 tháng.']],
        [['Welche Kosten entstehen für den Betrieb?', 'Doanh nghiệp tốn chi phí gì?'], ['Das hängt von Beruf, Anzahl und Leistungsumfang ab. Sie erhalten vorab ein individuelles Angebot.', 'Tùy ngành, số lượng và phạm vi dịch vụ. Doanh nghiệp nhận báo giá riêng trước khi bắt đầu.']],
        [['Wer kümmert sich um das Visum?', 'Ai lo visa?'], ['Wir bereiten die Unterlagen vor und begleiten den Antrag. Die Entscheidung trifft die Behörde.', 'BLA chuẩn bị hồ sơ và đồng hành khi nộp. Cơ quan chức năng quyết định.']],
        [['Wird der Abschluss anerkannt?', 'Bằng cấp có được công nhận không?'], ['Das wird im Einzelfall geprüft. Bei teilweiser Anerkennung sind Anpassungsqualifizierungen möglich.', 'Xét từng trường hợp. Nếu chỉ công nhận một phần thì có thể học bổ sung.']],
        [['Welche Unterlagen brauchen Sie von uns?', 'Doanh nghiệp cần cung cấp gì?'], ['Eine Stellenbeschreibung, Angaben zu Standort und Start und später den Arbeits- oder Ausbildungsvertrag.', 'Mô tả công việc, nơi làm, ngày bắt đầu và sau đó là hợp đồng lao động hoặc đào tạo.']],
      ], true)
      + leadSection(t),
  },
  {
    file: 'auszubildende-aus-vietnam.html',
    title: ['Auszubildende aus Vietnam finden | BLA Germany', 'Du học nghề | BLA Germany'],
    desc: ['Azubis aus Vietnam mit Deutschkenntnissen für Ihr Ausbildungsjahr. Auswahlgespräche, Visum und Betreuung durch BLA.', 'Học viên Việt Nam đã học tiếng Đức cho năm đào tạo mới. BLA tổ chức phỏng vấn, visa và hỗ trợ.'],
    keyword: 'auszubildende aus vietnam, azubis aus vietnam, azubi vermittlung ausland',
    goal: 'Trang đích quảng cáo cho doanh nghiệp thiếu học viên nghề',
    body: service({
      type: 'Auszubildende', image: 'lutzClass', kicker: ['Lösungen', 'Giải pháp'], h1: ['Auszubildende aus Vietnam für Ihren Betrieb', 'Học viên nghề Việt Nam cho doanh nghiệp'],
      sub: ['Junge Menschen, vorbereitet auf Betrieb, Berufsschule und Arbeitsalltag.', 'Người trẻ được chuẩn bị cho công việc, trường nghề và đời sống.'],
      chips: [['Meist 18–30 Jahre', 'Thường 18–30 tuổi'], ['Deutsch B1, je nach Beruf B2', 'Tiếng Đức B1, một số nghề B2'], ['Begleitung beim Visum', 'Hỗ trợ visa']],
      audience: [
        [['Alter', 'Độ tuổi'], ['Meist 18–30 Jahre, mit Schulabschluss', 'Thường 18–30 tuổi, tốt nghiệp phổ thông']],
        [['Sprachniveau', 'Trình độ tiếng'], ['In der Regel B1 zum Visumantrag, je nach Beruf B2', 'Thông thường B1 khi nộp visa, một số nghề cần B2']],
        [['Mindestvergütung 2027', 'Lương tối thiểu 2027'], ['764 € brutto im 1. Jahr, Tarif geht vor', '764 € trước thuế năm đầu, ưu tiên mức theo thỏa ước']],
      ],
      timeline: ['Für einen Start im Spätsommer sollten Auswahlgespräche im Winter oder Frühjahr davor stattfinden.', 'Để nhập học cuối hè, nên phỏng vấn từ mùa đông hoặc mùa xuân trước đó.'],
      duty: ['Ausbildungsvertrag, Ansprechperson im Betrieb, Hilfe bei der Wohnungssuche', 'Hợp đồng đào tạo, người phụ trách, hỗ trợ tìm chỗ ở'],
      faqs: [[['Können wir die Bewerber vorher kennenlernen?', 'Có gặp ứng viên trước không?'], ['Ja, per Videointerview oder bei einem Besuch in Vietnam.', 'Có, phỏng vấn video hoặc sang Việt Nam.']]],
    }),
  },
  {
    file: 'fachkraefte-aus-vietnam.html',
    title: ['Fachkräfte aus Vietnam einstellen | BLA Germany', 'Lao động có tay nghề | BLA Germany'],
    desc: ['Fachkräfte aus Vietnam für Ihren Betrieb: Vorauswahl, Interviews, Anerkennung und Visum. Jetzt Personalbedarf melden.', 'Lao động tay nghề Việt Nam cho doanh nghiệp: sơ tuyển, phỏng vấn, công nhận bằng và visa. Gửi nhu cầu ngay.'],
    keyword: 'fachkräfte aus vietnam, fachkräfte aus dem ausland, personalvermittlung ausländische fachkräfte',
    goal: 'Trang đích quảng cáo Google và LinkedIn cho doanh nghiệp',
    body: service({
      type: 'Qualifizierte Fachkräfte', image: 'sglStudents', kicker: ['Lösungen', 'Giải pháp'], h1: ['Qualifizierte Fachkräfte aus Vietnam', 'Lao động có tay nghề từ Việt Nam'],
      sub: ['Vorausgewählte Profile, begleitete Anerkennung und Visum.', 'Hồ sơ đã sơ tuyển, hỗ trợ công nhận bằng và visa.'],
      chips: [['Berufsausbildung oder Studium', 'Bằng nghề hoặc đại học'], ['Deutsch meist B1–B2', 'Tiếng Đức thường B1–B2'], ['§ 18a · § 18b · Blaue Karte EU', '§ 18a · § 18b · Thẻ xanh EU']],
      audience: [
        [['Zielgruppe', 'Đối tượng'], ['Personen mit Berufsausbildung oder Hochschulabschluss', 'Người có bằng nghề hoặc bằng đại học']],
        [['Sprachniveau', 'Trình độ tiếng'], ['Meist B1 bis B2, je nach Beruf', 'Thường B1 đến B2, tùy nghề']],
        [['Rechtliche Wege', 'Diện visa'], ['§ 18a, § 18b, § 16d AufenthG, Blaue Karte EU', '§ 18a, § 18b, § 16d Luật Cư trú, Thẻ xanh EU']],
      ],
      timeline: ['Abhängig von Anerkennung und Sprachstand, meist 6 bis 12 Monate. Mit dem beschleunigten Fachkräfteverfahren (§ 81a AufenthG) verkürzen sich Behördenfristen.', 'Tùy việc công nhận bằng và trình độ tiếng, thường 6 đến 12 tháng. Thủ tục nhanh theo § 81a rút ngắn thời hạn xử lý.'],
      duty: ['Arbeitsvertrag, Angaben für die Anerkennung, Einarbeitung', 'Hợp đồng lao động, thông tin phục vụ công nhận bằng, hướng dẫn việc'],
      faqs: [[['Gibt es ein schnelleres Verfahren?', 'Có thủ tục nhanh không?'], ['Ja, das beschleunigte Fachkräfteverfahren nach § 81a AufenthG.', 'Có, thủ tục nhanh theo § 81a Luật Cư trú.']]],
    }),
  },
  {
    file: 'saisonarbeitskraefte-aus-vietnam.html',
    title: ['Saisonarbeitskräfte aus Vietnam | BLA Germany', 'Lao động thời vụ | BLA Germany'],
    desc: ['Saisonarbeitskräfte aus Vietnam für Ihre Hochsaison: Auswahl, Vorbereitung und Begleitung durch BLA.', 'Lao động thời vụ Việt Nam cho mùa cao điểm: BLA tuyển chọn, chuẩn bị và đồng hành.'],
    keyword: 'saisonarbeitskräfte aus vietnam, saisonkräfte aus dem ausland',
    goal: 'Nhận nhu cầu lao động thời vụ',
    body: service({
      type: 'Saisonarbeitskräfte', image: 'airport', kicker: ['Lösungen', 'Giải pháp'], h1: ['Saisonarbeitskräfte aus Vietnam', 'Lao động thời vụ từ Việt Nam'],
      sub: ['Verstärkung für Ihre Hochsaison, ausgewählt und vorbereitet von BLA.', 'Bổ sung nhân lực mùa cao điểm, do BLA tuyển chọn và chuẩn bị.'],
      chips: [['Befristeter Einsatz', 'Làm việc có thời hạn'], ['Auswahl durch BLA', 'BLA tuyển chọn'], ['Bedarf früh melden', 'Gửi nhu cầu sớm']],
      audience: [
        [['Einsatz', 'Công việc'], ['Zeitlich befristete Tätigkeiten in der Saison', 'Công việc có thời hạn theo mùa vụ']],
        [['Sprachniveau', 'Trình độ tiếng'], ['Nach Anforderung des Arbeitsplatzes', 'Theo yêu cầu của vị trí']],
        [['Aufenthaltsrecht', 'Diện lưu trú'], ['Wird für jeden Einsatz vorab geprüft', 'Được xét cho từng đợt trước khi triển khai']],
      ],
      timeline: ['Melden Sie Ihren Bedarf möglichst viele Monate vor Saisonbeginn, damit Genehmigungen rechtzeitig vorliegen.', 'Nên gửi nhu cầu trước mùa vụ nhiều tháng để kịp xin giấy phép.'],
      duty: ['Befristeter Arbeitsvertrag, Unterkunft, Einweisung', 'Hợp đồng có thời hạn, chỗ ở, hướng dẫn việc'],
      faqs: [[['Für welchen Zeitraum ist ein Einsatz möglich?', 'Làm được trong bao lâu?'], ['Das hängt vom Aufenthaltsrecht und von der Tätigkeit ab. Wir klären es vor dem Angebot.', 'Tùy diện lưu trú và công việc. BLA làm rõ trước khi báo giá.']]],
    }),
  },
  {
    file: 'bla-modell.html',
    title: ['Das BLA-Modell | BLA Germany', 'Mô hình của BLA | BLA Germany'],
    desc: ['Wartezeit wird Qualifizierungszeit: So wählt BLA aus, bildet in Vietnam aus und begleitet bis zum Arbeitsstart.', 'Thời gian chờ thành thời gian đào tạo: BLA tuyển chọn, đào tạo tại Việt Nam và đồng hành đến ngày nhận việc.'],
    keyword: 'bla modell, vorbereitung fachkräfte vietnam', goal: 'Giải thích điểm khác biệt',
    body: ({ t, img }) => panelHero(t, {
      kicker: ['Das BLA-Modell', 'Mô hình của BLA'], h1: ['Wartezeit wird Qualifizierungszeit', 'Thời gian chờ là thời gian đào tạo'],
      sub: ['Während Behörden prüfen, lernen Ihre künftigen Mitarbeitenden Deutsch und den Beruf.', 'Trong lúc chờ thủ tục, nhân viên tương lai của bạn học tiếng Đức và học nghề.'],
      primary: ['kontakt.html#anfrage', ...REQUEST],
    }, ['Fünf Schritte zum Arbeitsstart', 'Năm bước đến ngày nhận việc'], STAGES.map((s) => [s[0], s[3]]))
      + section(h2(t, 'Vorbereitung in Vietnam', 'Chuẩn bị tại Việt Nam') + preparation(t))
      + section(h2(t, 'Fünf Schritte mit klaren Ergebnissen', 'Năm bước, mỗi bước có kết quả') + process(t), true)
      + section(h2(t, 'So sieht das in Projekten aus', 'Áp dụng trong dự án') + projectCards(t, img, ['xxxlutz', 'sgl'])),
  },
  {
    file: 'branchen.html',
    title: ['Branchen | BLA Germany', 'Ngành nghề tuyển dụng | BLA Germany'],
    desc: ['Personal aus Vietnam für Pflege, Hotel und Gastronomie, Bau, Metall und Elektro sowie Logistik und Bahn.', 'Nhân lực Việt Nam cho điều dưỡng, khách sạn nhà hàng, xây dựng, cơ khí điện và vận tải đường sắt.'],
    keyword: 'personal aus vietnam branchen', goal: 'Điều hướng tới trang ngành',
    body: ({ t, img }) => lightHero(t, ['Branchen', 'Ngành nghề tuyển dụng'], ['Wählen Sie Ihre Branche.', 'Chọn ngành của doanh nghiệp.']) + section(industryCards(t, img)),
  },
  industry('pflegekraefte-aus-vietnam.html', {
    title: ['Pflegekräfte aus Vietnam gewinnen | BLA Germany', 'Y tế, điều dưỡng | BLA Germany'],
    desc: ['Pflegekräfte und Pflege-Azubis aus Vietnam für Kliniken und Pflegeheime: Deutschausbildung, Auswahl, Anerkennung, Begleitung.', 'Điều dưỡng và học viên điều dưỡng Việt Nam cho bệnh viện, viện dưỡng lão.'],
    keyword: 'pflegekräfte aus dem ausland, pflegekräfte aus vietnam',
    h1: ['Pflegekräfte aus Vietnam für Ihre Einrichtung', 'Điều dưỡng Việt Nam cho cơ sở của bạn'],
    sub: ['Ausbildung oder Anerkennung: Wir finden den passenden Weg.', 'Học nghề hoặc công nhận bằng: chọn lộ trình phù hợp.'],
    jobs: [[['Einrichtungen', 'Loại cơ sở'], ['Klinik, Pflegeheim, ambulanter Dienst', 'Bệnh viện, viện dưỡng lão, chăm sóc tại nhà']], [['Sprachniveau', 'Trình độ tiếng'], ['B1 bis B2, je nach Weg und Bundesland', 'B1 đến B2, tùy lộ trình và tiểu bang']]],
    azubi: ['Pflegeausbildung mit Vorbereitung auf Betrieb und Pflegeschule.', 'Học nghề điều dưỡng, chuẩn bị cho cơ sở thực hành và trường.'],
    skilled: ['Mit Pflegeabschluss aus Vietnam; die Anerkennung begleiten wir.', 'Có bằng điều dưỡng Việt Nam, được hỗ trợ công nhận bằng.'],
    faqs: [[['Dürfen die Kräfte sofort als Pflegefachkraft arbeiten?', 'Sang là làm điều dưỡng chính thức được ngay không?'], ['Erst nach Anerkennung. Bis dahin sind je nach Verfahren Tätigkeiten als Hilfskraft möglich.', 'Chỉ sau khi bằng được công nhận. Trước đó có thể làm phụ trợ tùy diện.']]],
  }),
  industry('branche-gastronomie.html', {
    title: ['Personal für Hotel & Gastronomie aus Vietnam | BLA', 'Khách sạn, nhà hàng | BLA Germany'],
    desc: ['Auszubildende und Fachkräfte aus Vietnam für Küche, Service, Hotel und Bäckerei.', 'Học viên và lao động Việt Nam cho bếp, phục vụ, khách sạn, làm bánh.'],
    keyword: 'azubis gastronomie aus vietnam, köche aus vietnam',
    h1: ['Personal für Hotel und Gastronomie', 'Nhân lực khách sạn, nhà hàng'],
    sub: ['Mit Deutschkenntnissen für Küche und Gast.', 'Có tiếng Đức để làm bếp và phục vụ khách.'],
    jobs: [[['Küche', 'Bếp'], ['Koch / Köchin, Fachkraft Küche', 'Đầu bếp, phụ bếp chuyên môn']], [['Service und Hotel', 'Phục vụ, khách sạn'], ['Restaurant- und Hotelfachleute', 'Nhân viên nhà hàng, khách sạn']], [['Lebensmittelhandwerk', 'Thực phẩm'], ['Bäckerei, Verkauf', 'Làm bánh, bán hàng']]],
    azubi: ['Ausbildung in Restaurant, Küche oder Hotel.', 'Học nghề nhà hàng, bếp hoặc khách sạn.'],
    skilled: ['Mit Abschluss und Berufserfahrung in der Gastronomie.', 'Có bằng và kinh nghiệm ngành nhà hàng.'],
    project: 'xxxlutz',
  }),
  industry('branche-bau.html', {
    title: ['Auszubildende & Fachkräfte für den Bau | BLA', 'Xây dựng | BLA Germany'],
    desc: ['Personal aus Vietnam für das Baugewerbe, vorbereitet mit Deutsch und Berufsorientierung.', 'Nhân lực Việt Nam cho ngành xây dựng, đã học tiếng Đức và định hướng nghề.'],
    keyword: 'azubis bau aus dem ausland',
    h1: ['Nachwuchs und Fachkräfte für den Bau', 'Nhân lực cho ngành xây dựng'],
    sub: ['Gemeinsam mit unserem Ausbildungspartner BiW.', 'Phối hợp với đối tác đào tạo BiW.'],
    jobs: [[['Bauberufe', 'Nghề xây dựng'], ['Hochbau, Tiefbau, Ausbau', 'Xây dựng dân dụng, hạ tầng, hoàn thiện']], [['Ausbildungspartner', 'Đối tác đào tạo'], ['BiW Bildungswerk BAU Hessen-Thüringen, seit 2024', 'BiW Bildungswerk BAU Hessen-Thüringen, từ 2024']]],
    azubi: ['Ausbildung in Bauberufen, mit Vorbereitung auf die Baustelle.', 'Học nghề xây dựng, làm quen công trường.'],
    skilled: ['Mit Berufserfahrung; die Anerkennung prüfen wir im Einzelfall.', 'Có kinh nghiệm, xét công nhận bằng từng trường hợp.'],
  }),
  industry('branche-metall-elektro.html', {
    title: ['Personal für Metall & Elektro aus Vietnam | BLA', 'Cơ khí, điện | BLA Germany'],
    desc: ['Auszubildende und Fachkräfte aus Vietnam für Mechatronik, Elektrotechnik und Metallbau.', 'Học viên và lao động Việt Nam cho cơ điện tử, điện và cơ khí.'],
    keyword: 'mechatroniker aus vietnam, elektriker aus dem ausland',
    h1: ['Personal für Metall und Elektro', 'Nhân lực cơ khí, điện'],
    sub: ['Technisch interessierte Bewerbende mit Deutschkenntnissen.', 'Ứng viên yêu thích kỹ thuật, có tiếng Đức.'],
    jobs: [[['Elektro', 'Điện'], ['Mechatronik, Elektronik', 'Cơ điện tử, điện tử']], [['Metall', 'Cơ khí'], ['Industriemechanik, Metallbau', 'Cơ khí công nghiệp, gia công kim loại']]],
    azubi: ['Ausbildung in technischen Berufen.', 'Học nghề kỹ thuật.'],
    skilled: ['Mit technischem Abschluss und Erfahrung.', 'Có bằng kỹ thuật và kinh nghiệm.'],
  }),
  industry('branche-logistik-bahn.html', {
    title: ['Lokführer & Logistikpersonal aus Vietnam | BLA', 'Vận tải, đường sắt | BLA Germany'],
    desc: ['Ausbildung zum Lokführer und Personal für die Logistik aus Vietnam.', 'Đào tạo lái tàu và nhân lực kho vận từ Việt Nam.'],
    keyword: 'lokführer aus dem ausland, logistik personal vietnam',
    h1: ['Personal für Bahn und Logistik', 'Nhân lực đường sắt và kho vận'],
    sub: ['Sprache und Berufstheorie schon in Vietnam.', 'Học tiếng và lý thuyết nghề ngay tại Việt Nam.'],
    jobs: [[['Bahn', 'Đường sắt'], ['Lokführer / Lokführerin', 'Lái tàu']], [['Logistik', 'Kho vận'], ['Lager und Logistik', 'Kho, vận chuyển']]],
    azubi: ['Ausbildung in Logistikberufen.', 'Học nghề kho vận.'],
    skilled: ['Qualifizierung zum Lokführer nach den Anforderungen des Unternehmens.', 'Đào tạo lái tàu theo yêu cầu doanh nghiệp.'],
    project: 'sgl',
  }),
  {
    file: 'referenzen.html',
    title: ['Referenzen und Projekte | BLA Germany', 'Dự án và đối tác tiêu biểu | BLA Germany'],
    desc: ['Projekte von BLA mit Unternehmen in Deutschland: Gastronomie-Ausbildung bei XXXLutz und Lokführer-Ausbildung mit SGL.', 'Dự án của BLA với doanh nghiệp Đức: học nghề nhà hàng tại XXXLutz và đào tạo lái tàu cùng SGL.'],
    keyword: 'bla referenzen', goal: 'Tạo lòng tin bằng dự án thật',
    body: ({ t, img }) => lightHero(t, ['Referenzen', 'Dự án tiêu biểu'], ['Zwei Programme, in denen wir Bewerbende in Vietnam gezielt für ein Unternehmen vorbereiten.', 'Hai chương trình chuẩn bị ứng viên tại Việt Nam riêng cho từng doanh nghiệp.'])
      + Object.values(PROJECTS).map((p, i) => section(`<h2>${t(...p.name)}</h2><div class="lead">${img(p.image)}<div><p>${t(...p.short)}</p>${rows(t, p.facts)}</div></div><div class="grid gallery">${p.extra.map((k) => img(k)).join('')}</div>`, i % 2 === 0)).join('')
      + section(h2(t, 'Ausbildungspartner', 'Đối tác đào tạo') + `<div class="lead">${img('build')}<p>${t('BiW (Bildungswerk BAU Hessen-Thüringen) ist seit 2024 offizieller Partner von BLA.', 'BiW (Bildungswerk BAU Hessen-Thüringen) là đối tác chính thức của BLA từ 2024.')}</p></div>`),
  },
  {
    file: 'stellen.html',
    title: ['Ausbildung & Jobs in Deutschland | BLA Germany', 'Tin tuyển cho ứng viên (không nằm trên menu) | BLA Germany'],
    desc: ['Aktuelle Ausbildungsplätze und Stellen in Deutschland für Bewerberinnen und Bewerber aus Vietnam.', 'Chỗ học nghề và việc làm tại Đức đang mở cho ứng viên Việt Nam.'],
    keyword: 'ausbildung in deutschland, stellen für vietnamesen', goal: 'Nhận CV ứng viên qua link từ bài đăng',
    body: ({ t, img }) => section(`<h1>${t('Ausbildung und Jobs in Deutschland', 'Học nghề và việc làm tại Đức')}</h1><p class="note">${t('Beispielanzeigen für die Gestaltung. Echte Anzeigen erscheinen erst nach Freigabe.', 'Tin mẫu để duyệt giao diện. Tin thật chỉ hiện sau khi phòng HTQT duyệt.')}</p>
${picCards(t, img, jobs.map((j) => [j[0], j[1], j[2], 'stelle-detail.html']))}`),
  },
  {
    file: 'ratgeber.html',
    title: ['Ratgeber Fachkräfte aus Vietnam | BLA Germany', 'Cẩm nang tuyển dụng | BLA Germany'],
    desc: ['Leitfäden zu Visum, Verfahren, Vergütung und Integration für Unternehmen, die aus Vietnam rekrutieren.', 'Hướng dẫn về visa, thủ tục, lương và hội nhập cho doanh nghiệp tuyển người Việt Nam.'],
    keyword: 'ratgeber fachkräfteeinwanderung', goal: 'Trung tâm nội dung SEO, liên kết nội bộ',
    body: ({ t, img }) => lightHero(t, ['Ratgeber für Arbeitgeber', 'Cẩm nang cho doanh nghiệp'], ['Visum, Verfahren, Vergütung und Integration verständlich erklärt.', 'Visa, thủ tục, lương và hội nhập, giải thích dễ hiểu.']) + section(articleCards(t, img)),
  },
  ...articlePages,
  {
    file: 'ueber-uns.html',
    title: ['Über BLA: BLA Germany & BLA Education Group', 'Giới thiệu về BLA | BLA Germany'],
    desc: ['BLA Education Group bildet seit 2017 in Vietnam aus. BLA Germany ist Ihre Ansprechstelle in Deutschland.', 'BLA Education Group đào tạo tại Việt Nam từ 2017. BLA Germany là đầu mối tại Đức.'],
    keyword: 'bla germany, bla group', goal: 'Tạo lòng tin (E-E-A-T)',
    body: ({ t, img }) => aboutHero(t, img('building', true), {
      kicker: ['Über BLA', 'Giới thiệu'], h1: ['Zwei Länder, ein Team', 'Hai quốc gia, một đội ngũ'],
      sub: ['Die BLA Education Group bildet seit 2017 in Vietnam aus. BLA Germany verbindet Absolventinnen und Absolventen mit Betrieben in Deutschland.', 'BLA Education Group đào tạo tại Việt Nam từ 2017. BLA Germany kết nối học viên với doanh nghiệp Đức.'],
      primary: ['kontakt.html#anfrage', ...REQUEST],
    }, stats(t)) + section(h2(t, 'Zulassungen und Mitgliedschaften', 'Giấy phép và hội viên') + rows(t, [
      [['Bildungsberatung (Vietnam)', 'Tư vấn du học'], ['Genehmigung 2661/GCN-SGDĐT', 'Giấy chứng nhận 2661/GCN-SGDĐT']],
      [['Deutschunterricht (Vietnam)', 'Đào tạo tiếng Đức'], ['Entscheidung 947/QĐ-UBND', 'Quyết định 947/QĐ-UBND']],
      [['Mitgliedschaft', 'Hội viên'], ['VGECA', 'VGECA']],
      [['Deutsche Gesellschaft', 'Pháp nhân tại Đức'], ['BLA Germany GmbH, Tochtergesellschaft der BLA Education Group, Betriebserlaubnis seit März 2025', 'BLA Germany GmbH, công ty con của BLA Education Group, được cấp phép hoạt động từ tháng 3/2025']],
      [['Ausbildungspartner', 'Đối tác đào tạo'], ['BiW (Bildungswerk BAU Hessen-Thüringen), offizieller Partner seit 2024', 'BiW (Bildungswerk BAU Hessen-Thüringen), đối tác chính thức từ 2024']],
    ])) + section(h2(t, 'Ihre Ansprechpersonen', 'Đội ngũ phụ trách') + team(t), true)
      + section(h2(t, 'Einblicke', 'Hình ảnh') + `<div class="grid">${img('class')}${img('meeting')}${img('airport')}</div>`),
  },
  {
    file: 'kontakt.html',
    title: ['Kontakt | BLA Germany', 'Liên hệ | BLA Germany'],
    desc: ['Personalbedarf melden oder ein Erstgespräch mit BLA Germany anfragen.', 'Gửi nhu cầu tuyển dụng hoặc hẹn trao đổi với BLA Germany.'],
    keyword: 'bla germany kontakt', goal: 'Chuyển đổi chính: yêu cầu và lịch hẹn',
    body: ({ t }) => lightHero(t, ['Kontakt', 'Liên hệ'], ['Rufen Sie an, schreiben Sie uns oder fragen Sie einen Termin an.', 'Gọi điện, gửi email hoặc đặt lịch hẹn.'], `<div class="actions"><a class="btn" href="tel:${CONTACT.tel}">${CONTACT.phone}</a><a class="btn line" href="mailto:${CONTACT.email}">${CONTACT.email}</a></div>`)
      + section(`<div class="lead"><div id="anfrage">${leadForm(t)}</div><div id="termin"><form data-lead="termin">
<h3>${t(...TALK)}</h3>
<label>${t('Wunschtermin', 'Ngày mong muốn')}<input type="date" name="date" required></label>
<label>${t('Uhrzeit (deutsche Zeit)', 'Giờ (giờ Đức)')}<select name="time">${['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'].map((x) => `<option>${x}</option>`).join('')}</select></label>
<label>Name<input name="name" required></label><label>E-Mail<input type="email" name="email" required></label>
<label class="check"><input type="checkbox" name="consent" required><span>${t('Ich habe die <a href="datenschutz.html">Datenschutzhinweise</a> gelesen.', 'Tôi đã đọc <a href="datenschutz.html">thông báo quyền riêng tư</a>.')}</span></label>
<button class="btn">${t('Termin anfragen', 'Gửi lịch hẹn')}</button>
<p class="note">${t('Der Termin gilt nach unserer Bestätigung per E-Mail.', 'Lịch có hiệu lực sau khi chúng tôi xác nhận qua email.')}</p></form></div></div>`)
      + section(h2(t, 'Ihre Ansprechpersonen', 'Người phụ trách') + team(t), true),
  },
  {
    file: 'danke.html', title: ['Vielen Dank | BLA Germany', 'Cảm ơn | BLA Germany'], desc: ['Ihre Anfrage ist eingegangen.', 'Yêu cầu của bạn đã được ghi nhận.'],
    keyword: '–', goal: 'Điểm đo chuyển đổi quảng cáo (sự kiện generate_lead)',
    body: ({ t }) => section(`<h1>${t('Vielen Dank!', 'Xin cảm ơn!')}</h1><p>${t('Bitte bestätigen Sie den Link in unserer E-Mail. Danach melden wir uns.', 'Vui lòng bấm link xác nhận trong email. Sau đó chúng tôi sẽ liên hệ.')}</p><a class="btn" href="index.html">${t('Zur Startseite', 'Về trang chủ')}</a>`),
  },
  legal('impressum.html', 'Impressum', 'Thông tin pháp nhân',
    `<p>Angaben gemäß § 5 DDG</p><p>BLA Germany GmbH<br>Lange Str. 51<br>70174 Stuttgart<br>Deutschland</p>
<h2>Vertreten durch</h2><p>Geschäftsführer: Hoang Ha Phan</p><h2>Kontakt</h2><p>Telefon: ${CONTACT.phone}<br>E-Mail: ${CONTACT.email}</p>
<h2>Registereintrag und Umsatzsteuer</h2><p class="quick">[NOCH ZU ERGÄNZEN] Registergericht, HRB-Nummer, Umsatzsteuer-Identifikationsnummer.</p>`,
    `<p>Thông tin theo § 5 DDG</p><p>BLA Germany GmbH<br>Lange Str. 51<br>70174 Stuttgart, Đức</p>
<h2>Người đại diện</h2><p>Giám đốc: Hoang Ha Phan</p><h2>Liên hệ</h2><p>Điện thoại: ${CONTACT.phone}<br>Email: ${CONTACT.email}</p>
<h2>Đăng ký kinh doanh và thuế</h2><p class="quick">[CẦN BỔ SUNG] Tòa đăng ký, số HRB, mã số thuế VAT.</p>`),
  legal('datenschutz.html', 'Datenschutzerklärung', 'Chính sách quyền riêng tư',
    `<p class="quick">Entwurf, noch rechtlich zu prüfen.</p>
<h2>Verantwortlicher</h2><p>BLA Germany GmbH, Lange Str. 51, 70174 Stuttgart, ${CONTACT.email}</p>
<h2>Welche Daten wir verarbeiten</h2><ul><li>Anfragen und Termine: Name, E-Mail, Unternehmen, Telefon, Nachricht</li><li>Bewerbungen: Name, Kontaktdaten, Sprachniveau, Erfahrung, Lebenslauf</li><li>Arbeitgeberportal: Zugangsdaten, Projekte, Zugriffsprotokolle</li></ul>
<h2>Zwecke und Rechtsgrundlagen</h2><p>Bearbeitung Ihrer Anfrage und vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO), Einwilligung (lit. a), Sicherheit des Angebots (lit. f).</p>
<h2>Empfänger und Übermittlung nach Vietnam</h2><p>Zur Vermittlung arbeiten wir mit der BLA Education Group in Vietnam zusammen. Arbeitgeber erhalten Profile nur nach Freigabe durch unser Team. [NOCH ZU ERGÄNZEN] Garantien nach Art. 44 ff. DSGVO.</p>
<h2>Cookies und Werbung</h2><p>Für die Anmeldung setzen wir ein notwendiges Cookie. Statistik und Marketing nur mit Ihrer Einwilligung, die Sie jederzeit unter „Cookie-Einstellungen“ ändern können.</p>
<h2>Speicherdauer</h2><p>[NOCH ZU ERGÄNZEN] Fristen je Datenart.</p>
<h2>Ihre Rechte</h2><p>Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch und Widerruf einer Einwilligung. Sie können sich bei einer Aufsichtsbehörde beschweren, z. B. beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg.</p>`,
    `<p class="quick">Bản nháp, cần pháp lý rà soát.</p>
<h2>Bên chịu trách nhiệm</h2><p>BLA Germany GmbH, Lange Str. 51, 70174 Stuttgart, ${CONTACT.email}</p>
<h2>Dữ liệu được xử lý</h2><ul><li>Yêu cầu và lịch hẹn: tên, email, công ty, điện thoại, nội dung</li><li>Ứng tuyển: tên, liên hệ, trình độ tiếng, kinh nghiệm, CV</li><li>Cổng doanh nghiệp: tài khoản, dự án, nhật ký truy cập</li></ul>
<h2>Mục đích và căn cứ</h2><p>Xử lý yêu cầu và bước trước hợp đồng (Điều 6.1.b GDPR), sự đồng ý (6.1.a), bảo mật hệ thống (6.1.f).</p>
<h2>Bên nhận và chuyển dữ liệu về Việt Nam</h2><p>Chúng tôi phối hợp với BLA Education Group tại Việt Nam. Doanh nghiệp chỉ nhận hồ sơ sau khi được duyệt. [CẦN BỔ SUNG] Biện pháp bảo đảm theo Điều 44 trở đi.</p>
<h2>Cookie và quảng cáo</h2><p>Đăng nhập dùng một cookie cần thiết. Thống kê và quảng cáo chỉ khi bạn đồng ý, đổi được tại "Cài đặt cookie".</p>
<h2>Thời hạn lưu</h2><p>[CẦN BỔ SUNG] Thời hạn theo từng loại dữ liệu.</p>
<h2>Quyền của bạn</h2><p>Xem, sửa, xóa, hạn chế, chuyển dữ liệu, phản đối, rút lại đồng ý và khiếu nại tới cơ quan bảo vệ dữ liệu bang Baden-Württemberg.</p>`),
];
