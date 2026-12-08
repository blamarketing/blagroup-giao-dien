// TOÀN BỘ NỘI DUNG. Mỗi đoạn là cặp [tiếng Đức, tiếng Việt]. Sửa ở đây rồi chạy: node design/build.mjs

const hero = (t, img, { kicker, h1, sub, primary, secondary }) => `<div class="hero"><div class="wrap"><div>
<p class="kicker">${t(...kicker)}</p><h1>${t(...h1)}</h1><p>${t(...sub)}</p>
<div class="actions"><a class="btn" href="${primary[0]}">${t(primary[1], primary[2])}</a><a class="btn line" href="${secondary[0]}">${t(secondary[1], secondary[2])}</a></div>
</div>${img}</div></div><div class="stripe"></div>`;

const section = (inner, alt = false, id = '') => `<section${alt ? ' class="alt"' : ''}${id ? ` id="${id}"` : ''}><div class="wrap">${inner}</div></section>`;
const h2 = (t, de, vi) => `<h2>${t(de, vi)}</h2>`;
const cards = (t, list) => `<div class="grid">${list.map(([title, text, link]) => `<div class="card"><h3>${t(...title)}</h3><p>${t(...text)}</p>${link ? `<a class="more" href="${link[0]}">${t(link[1], link[2])} →</a>` : ''}</div>`).join('')}</div>`;
const picCards = (t, img, list) => `<div class="grid">${list.map(([key, title, text, link]) => `<div class="card pic">${img(key)}<div><h3>${t(...title)}</h3><p>${t(...text)}</p>${link ? `<a class="more" href="${link}">${t('Mehr erfahren', 'Xem thêm')} →</a>` : ''}</div></div>`).join('')}</div>`;
const rows = (t, list) => `<div class="scroll"><table><tbody>${list.map(([k, v]) => `<tr><th scope="row">${t(...k)}</th><td>${t(...v)}</td></tr>`).join('')}</tbody></table></div>`;
const steps = (t, list) => `<ol class="steps">${list.map(([title, text]) => `<li><h3>${t(...title)}</h3><p>${t(...text)}</p></li>`).join('')}</ol>`;
const band = (t) => `<section class="band"><div class="wrap">${h2(t, 'Wie viele Stellen möchten Sie besetzen?', 'Quý công ty cần tuyển bao nhiêu vị trí?')}
<p>${t('Schildern Sie uns Ihren Bedarf. Wir melden uns innerhalb von zwei Werktagen.', 'Hãy cho chúng tôi biết nhu cầu. Chúng tôi phản hồi trong hai ngày làm việc.')}</p>
<div class="actions"><a class="btn white" href="kontakt.html">${t('Termin buchen', 'Đặt lịch hẹn')}</a></div></div></section>`;

const stats = (t) => `<div class="stats">
<div><strong>2017</strong>${t('Gründungsjahr der BLA Group', 'Năm thành lập BLA Group')}</div>
<div><strong>1.000+</strong>${t('Lernende pro Jahr', 'Học viên mỗi năm')}</div>
<div><strong>60+</strong>${t('Partner in Deutschland', 'Đối tác tại Đức')}</div>
<div><strong>A1–B2</strong>${t('Deutschausbildung in Vietnam', 'Đào tạo tiếng Đức tại Việt Nam')}</div></div>`;

const process = (t) => steps(t, [
  [['Bedarf klären', 'Làm rõ nhu cầu'], ['Berufe, Anzahl, Standort, Startdatum und Anforderungen.', 'Nghề, số lượng, nơi làm việc, ngày bắt đầu và yêu cầu.']],
  [['Profile erhalten', 'Nhận hồ sơ'], ['Sie sehen vorausgewählte Profile mit Sprachniveau und Erfahrung.', 'Doanh nghiệp xem hồ sơ đã sơ tuyển, kèm trình độ tiếng và kinh nghiệm.']],
  [['Interview', 'Phỏng vấn'], ['Online oder vor Ort in Vietnam.', 'Trực tuyến hoặc trực tiếp tại Việt Nam.']],
  [['Vertrag und Visum', 'Hợp đồng và visa'], ['Wir begleiten Unterlagen, Anerkennung und Visumantrag.', 'Chúng tôi hỗ trợ giấy tờ, công nhận bằng và xin visa.']],
  [['Ankunft und Start', 'Sang Đức và nhận việc'], ['Ansprechpersonen helfen beim Einleben.', 'Có đầu mối hỗ trợ ổn định cuộc sống.']],
]);

const leadForm = (t) => `<form data-lead="arbeitgeber">
<h3>${t('Personalbedarf anfragen', 'Gửi nhu cầu tuyển dụng')}</h3>
<div class="two"><label>${t('Unternehmen', 'Công ty')}<input name="company" required autocomplete="organization"></label>
<label>${t('Ansprechperson', 'Người liên hệ')}<input name="name" required autocomplete="name"></label>
<label>${t('Geschäftliche E-Mail', 'Email công việc')}<input type="email" name="email" required autocomplete="email"></label>
<label>${t('Telefon (optional)', 'Điện thoại (không bắt buộc)')}<input type="tel" name="phone" autocomplete="tel"></label>
<label>${t('Bereich', 'Lĩnh vực')}<select name="sector">${[['Pflege', 'Điều dưỡng'], ['Hotel und Gastronomie', 'Khách sạn, nhà hàng'], ['Bau', 'Xây dựng'], ['Metall und Elektro', 'Cơ khí, điện'], ['Logistik und Verkehr', 'Vận tải, logistics'], ['Anderer Bereich', 'Lĩnh vực khác']].map(([de, vi]) => `<option>${t(de, vi)}</option>`).join('')}</select></label>
<label>${t('Anzahl Stellen', 'Số vị trí')}<input type="number" name="count" min="1"></label></div>
<label>${t('Nachricht', 'Nội dung')}<textarea name="message" rows="3"></textarea></label>
<label class="check"><input type="checkbox" name="consent" required><span>${t('Ich habe die <a href="datenschutz.html">Datenschutzhinweise</a> gelesen.', 'Tôi đã đọc <a href="datenschutz.html">thông báo quyền riêng tư</a>.')}</span></label>
<button class="btn">${t('Unverbindlich anfragen', 'Gửi yêu cầu (không ràng buộc)')}</button></form>`;

const leadSection = (t) => section(`<div class="lead"><div>${h2(t, 'Sprechen wir über Ihren Bedarf', 'Trao đổi về nhu cầu của quý công ty')}
<p>${t('Eine kurze Nachricht genügt. Sie erhalten eine Einschätzung zu Berufen, Zeitplan und nächsten Schritten.', 'Chỉ cần vài dòng. Quý công ty sẽ nhận được đánh giá về ngành nghề, thời gian và bước tiếp theo.')}</p>
<p><a href="tel:+4917623836988">+49 176 238 369 88</a><br><a href="mailto:contact@blagroup.de">contact@blagroup.de</a></p></div>${leadForm(t)}</div>`, true, 'anfrage');

const faqSection = (t, faq, items, alt = false) => section(h2(t, 'Häufige Fragen', 'Câu hỏi thường gặp') + faq(items), alt);

/* Trang đích dùng chung khung: trả lời nhanh → lợi ích → quy trình → FAQ → biểu mẫu */
const landing = (cfg) => ({ t, img, faq }) => hero(t, img(cfg.image, true), {
  kicker: cfg.kicker, h1: cfg.h1, sub: cfg.sub,
  primary: ['#anfrage', 'Bedarf anfragen', 'Gửi nhu cầu'], secondary: ['kontakt.html', 'Termin buchen', 'Đặt lịch hẹn'],
}) + section(h2(t, 'Auf einen Blick', 'Thông tin nhanh') + rows(t, cfg.facts))
  + section(h2(t, ...cfg.benefitTitle) + cards(t, cfg.benefits), true)
  + section(h2(t, 'So läuft die Zusammenarbeit', 'Quy trình hợp tác') + process(t))
  + faqSection(t, faq, cfg.faqs, true)
  + leadSection(t);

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
    file: 'ratgeber-mindestausbildungsverguetung-2027.html', image: 'tech',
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
<div class="box"><h3>${t('Sie suchen Auszubildende oder Fachkräfte?', 'Bạn đang tìm học viên nghề hoặc lao động?')}</h3><p>${t('Wir stellen Ihnen passende Profile aus Vietnam vor.', 'Chúng tôi giới thiệu hồ sơ phù hợp từ Việt Nam.')}</p><a class="btn white" href="kontakt.html">${t('Beratung vereinbaren', 'Đặt lịch tư vấn')}</a></div></article></div></section>
${section(h2(t, 'Weiterlesen', 'Bài liên quan') + articleCards(t, img, a.file, 3), true)}`,
}));

const legal = (file, de, vi, deHtml, viHtml) => ({
  file, title: [`${de} | BLA Germany`, `${vi} | BLA Germany`], desc: [`${de} der BLA Germany GmbH.`, `${vi} của BLA Germany GmbH.`],
  goal: 'Bắt buộc theo luật Đức và để được duyệt quảng cáo', keyword: '–',
  body: ({ t }) => section(`<h1>${t(de, vi)}</h1>${t(deHtml, viHtml)}`),
});

const jobs = [
  ['tech', ['Auszubildende Mechatronik (m/w/d)', 'Học nghề cơ điện tử'], ['Frankfurt am Main · Start August 2027 · Deutsch B1', 'Frankfurt am Main · Bắt đầu 08/2027 · Tiếng Đức B1']],
  ['nursing', ['Auszubildende Pflegefachkraft (m/w/d)', 'Học nghề điều dưỡng'], ['Baden-Württemberg · Start 2027 · Deutsch B1/B2', 'Baden-Württemberg · Bắt đầu 2027 · Tiếng Đức B1/B2']],
  ['build', ['Auszubildende Baugewerbe (m/w/d)', 'Học nghề xây dựng'], ['Thüringen · Start 2027 · Deutsch B1', 'Thüringen · Bắt đầu 2027 · Tiếng Đức B1']],
];

export const pages = [
  {
    file: 'index.html',
    title: ['Fachkräfte & Azubis aus Vietnam | BLA Germany', 'Lao động và học viên nghề Việt Nam | BLA Germany'],
    desc: ['BLA vermittelt Auszubildende und Fachkräfte aus Vietnam: Deutschausbildung, Auswahl, Visum und Begleitung in Deutschland.', 'BLA kết nối học viên nghề và lao động Việt Nam: đào tạo tiếng Đức, tuyển chọn, visa và đồng hành tại Đức.'],
    keyword: 'fachkräfte aus vietnam, fachkräfte aus dem ausland, thương hiệu BLA Germany',
    goal: 'Dẫn doanh nghiệp Đức tới biểu mẫu hoặc đặt lịch',
    body: ({ t, img, faq }) => hero(t, img('meeting', true), {
      kicker: ['Für Unternehmen in Deutschland', 'Dành cho doanh nghiệp tại Đức'],
      h1: ['Auszubildende und Fachkräfte aus Vietnam', 'Học viên nghề và lao động tay nghề từ Việt Nam'],
      sub: ['Wir bilden selbst in Deutsch aus, wählen passend zu Ihrem Betrieb aus und begleiten bis zum Arbeitsstart.', 'Chúng tôi tự đào tạo tiếng Đức, tuyển chọn theo nhu cầu doanh nghiệp và đồng hành đến ngày nhận việc.'],
      primary: ['#anfrage', 'Personalbedarf anfragen', 'Gửi nhu cầu tuyển dụng'], secondary: ['kontakt.html', 'Termin buchen', 'Đặt lịch hẹn'],
    }) + section(stats(t), true)
      + section(h2(t, 'Wen suchen Sie?', 'Doanh nghiệp đang cần ai?') + picCards(t, img, [
        ['class', ['Auszubildende', 'Học viên nghề'], ['Motivierte Nachwuchskräfte mit Deutschkenntnissen.', 'Người trẻ có động lực, đã học tiếng Đức.'], 'auszubildende-aus-vietnam.html'],
        ['tech', ['Fachkräfte', 'Lao động tay nghề'], ['Mit Berufsabschluss oder Studium, Anerkennung inklusive Begleitung.', 'Có bằng nghề hoặc đại học, được hỗ trợ công nhận bằng.'], 'fachkraefte-aus-vietnam.html'],
        ['nursing', ['Pflege', 'Điều dưỡng'], ['Für Kliniken, Pflegeheime und ambulante Dienste.', 'Cho bệnh viện, viện dưỡng lão và dịch vụ chăm sóc tại nhà.'], 'pflegekraefte-aus-vietnam.html'],
      ]))
      + section(h2(t, 'Warum BLA', 'Vì sao chọn BLA') + cards(t, [
        [['Ausbildung aus einer Hand', 'Đào tạo khép kín'], ['Deutschunterricht in unseren eigenen Zentren in Vietnam.', 'Dạy tiếng Đức tại các trung tâm của chính BLA ở Việt Nam.']],
        [['Präsenz in beiden Ländern', 'Có mặt ở cả hai nước'], ['Ansprechpersonen in Vietnam und in Deutschland.', 'Có đầu mối tại Việt Nam và tại Đức.']],
        [['Transparenter Stand', 'Tiến độ minh bạch'], ['Im Arbeitgeberportal sehen Sie Bewerbungen und Besetzung je Projekt.', 'Cổng doanh nghiệp hiển thị hồ sơ và số vị trí đã tuyển theo dự án.']],
        [['Datenschutz', 'Bảo vệ dữ liệu'], ['Profile und Lebensläufe werden nur nach Freigabe geteilt.', 'Hồ sơ và CV chỉ chia sẻ sau khi được phòng HTQT duyệt.']],
      ]), true)
      + section(h2(t, 'So läuft die Zusammenarbeit', 'Quy trình hợp tác') + process(t))
      + section(h2(t, 'Arbeitgeberportal', 'Cổng doanh nghiệp') + `<p>${t('Aufträge anlegen und Bewerbungen je Projekt verfolgen. Den Zugang gibt unser Team einzeln frei.', 'Tạo đơn và theo dõi hồ sơ theo từng dự án. Quyền truy cập do đội ngũ BLA duyệt riêng.')}</p><div class="actions"><a class="btn" href="registrieren.html">${t('Zugang beantragen', 'Xin cấp quyền')}</a><a class="btn line" href="login.html">${t('Anmelden', 'Đăng nhập')}</a></div>`, true)
      + section(h2(t, 'Aus dem Ratgeber', 'Từ cẩm nang') + articleCards(t, img, null, 3), true)
      + faqSection(t, faq, [
        [['Welche Berufe vermittelt BLA?', 'BLA cung ứng những ngành nào?'], ['Unter anderem Pflege, Hotel und Gastronomie, Bau, Metall, Elektro, Mechatronik, Verkauf und Bäckerei.', 'Gồm điều dưỡng, khách sạn nhà hàng, xây dựng, cơ khí, điện, cơ điện tử, bán hàng và làm bánh.']],
        [['Wie lange dauert es bis zum Start?', 'Bao lâu thì ứng viên đi làm được?'], ['Das hängt vom Sprachstand und von den Behörden ab. In der Regel sollten Sie 6 bis 12 Monate einplanen.', 'Tùy trình độ tiếng và thủ tục. Thông thường nên dự trù 6 đến 12 tháng.']],
      ])
      + leadSection(t),
  },
  {
    file: 'fachkraefte-aus-vietnam.html',
    title: ['Fachkräfte aus Vietnam einstellen | BLA Germany', 'Tuyển lao động tay nghề Việt Nam | BLA Germany'],
    desc: ['Fachkräfte aus Vietnam für Ihren Betrieb: Vorauswahl, Interviews, Anerkennung und Visum. Jetzt Bedarf unverbindlich anfragen.', 'Lao động tay nghề Việt Nam cho doanh nghiệp: sơ tuyển, phỏng vấn, công nhận bằng và visa. Gửi nhu cầu ngay.'],
    keyword: 'fachkräfte aus vietnam, fachkräfte aus dem ausland, personalvermittlung ausländische fachkräfte',
    goal: 'Trang đích quảng cáo Google và LinkedIn cho doanh nghiệp',
    body: landing({
      image: 'tech', kicker: ['Personalvermittlung', 'Cung ứng nhân lực'], h1: ['Fachkräfte aus Vietnam einstellen', 'Tuyển lao động tay nghề từ Việt Nam'],
      sub: ['Vorausgewählte Profile, begleitete Anerkennung und Visum.', 'Hồ sơ đã sơ tuyển, hỗ trợ công nhận bằng và visa.'],
      facts: [
        [['Zielgruppe', 'Đối tượng'], ['Personen mit Berufsausbildung oder Hochschulabschluss', 'Người có bằng nghề hoặc bằng đại học']],
        [['Rechtliche Wege', 'Diện visa'], ['§ 18a, § 18b, § 16d AufenthG, Blaue Karte EU', '§ 18a, § 18b, § 16d Luật Cư trú, Thẻ xanh EU']],
        [['Zeitrahmen', 'Thời gian'], ['Abhängig von Anerkennung und Sprachstand, meist 6–12 Monate', 'Tùy công nhận bằng và trình độ tiếng, thường 6–12 tháng']],
        [['Konditionen', 'Chi phí cho doanh nghiệp'], ['Individuelles Angebot nach Bedarf', 'Báo giá theo nhu cầu']],
      ],
      benefitTitle: ['Was Sie von uns bekommen', 'Doanh nghiệp nhận được gì'],
      benefits: [
        [['Passende Auswahl', 'Chọn đúng người'], ['Abgleich von Beruf, Erfahrung und Sprachniveau.', 'Đối chiếu nghề, kinh nghiệm và trình độ tiếng.']],
        [['Begleitete Verfahren', 'Đồng hành thủ tục'], ['Unterlagen, Übersetzungen, Anerkennung, Visum.', 'Giấy tờ, dịch thuật, công nhận bằng, visa.']],
        [['Nachbetreuung', 'Hỗ trợ sau khi đến'], ['Hilfe beim Einleben und feste Ansprechpersonen.', 'Giúp ổn định cuộc sống, có đầu mối cố định.']],
      ],
      faqs: [
        [['Wird der vietnamesische Abschluss anerkannt?', 'Bằng Việt Nam có được công nhận không?'], ['Das wird im Einzelfall geprüft. Bei teilweiser Anerkennung sind Anpassungsqualifizierungen möglich.', 'Được xét từng trường hợp. Nếu chỉ công nhận một phần thì có thể học bổ sung.']],
        [['Gibt es ein schnelleres Verfahren?', 'Có thủ tục nhanh không?'], ['Ja, das beschleunigte Fachkräfteverfahren nach § 81a AufenthG.', 'Có, thủ tục nhanh theo § 81a Luật Cư trú.']],
      ],
    }),
  },
  {
    file: 'auszubildende-aus-vietnam.html',
    title: ['Auszubildende aus Vietnam finden | BLA Germany', 'Tìm học viên nghề Việt Nam | BLA Germany'],
    desc: ['Azubis aus Vietnam mit Deutschkenntnissen für Ihr Ausbildungsjahr. Auswahlgespräche, Visum und Betreuung durch BLA.', 'Học viên Việt Nam đã học tiếng Đức cho năm đào tạo mới. BLA tổ chức phỏng vấn, visa và hỗ trợ.'],
    keyword: 'auszubildende aus vietnam, azubis aus vietnam, azubi vermittlung ausland',
    goal: 'Trang đích quảng cáo cho doanh nghiệp thiếu học viên nghề',
    body: landing({
      image: 'class', kicker: ['Ausbildung 2027', 'Khóa đào tạo 2027'], h1: ['Auszubildende aus Vietnam für Ihren Betrieb', 'Học viên nghề Việt Nam cho doanh nghiệp'],
      sub: ['Sichern Sie sich Ihre Azubis für das kommende Ausbildungsjahr.', 'Chủ động nguồn học viên cho năm đào tạo tới.'],
      facts: [
        [['Sprachniveau', 'Trình độ tiếng'], ['In der Regel B1 zum Visumantrag', 'Thông thường B1 khi nộp visa']],
        [['Alter', 'Độ tuổi'], ['Meist 18–30 Jahre, mit Schulabschluss', 'Thường 18–30 tuổi, tốt nghiệp phổ thông']],
        [['Mindestvergütung 2027', 'Lương tối thiểu 2027'], ['764 € brutto im 1. Jahr, Tarif geht vor', '764 € trước thuế năm đầu, ưu tiên mức theo thỏa ước']],
        [['Berufe', 'Ngành'], ['Pflege, Gastronomie, Bau, Metall, Elektro, Verkauf, Bäckerei', 'Điều dưỡng, nhà hàng, xây dựng, cơ khí, điện, bán hàng, làm bánh']],
      ],
      benefitTitle: ['Vorteile für Ausbildungsbetriebe', 'Lợi ích cho doanh nghiệp đào tạo'],
      benefits: [
        [['Planbarer Nachwuchs', 'Chủ động nhân lực'], ['Mehrere Ausbildungsplätze in einem Projekt besetzen.', 'Tuyển nhiều chỗ học trong một dự án.']],
        [['Sprache vor Ort geprüft', 'Kiểm tra tiếng tại chỗ'], ['Niveau und Zertifikat stehen in jedem Profil.', 'Trình độ và chứng chỉ ghi trong từng hồ sơ.']],
        [['Start gut vorbereitet', 'Chuẩn bị trước khi đi'], ['Orientierung zu Arbeitsalltag und Berufsschule.', 'Định hướng về môi trường làm việc và trường nghề.']],
      ],
      faqs: [
        [['Wann sollten wir anfragen?', 'Nên gửi yêu cầu khi nào?'], ['Für einen Start im Spätsommer möglichst im Winter davor.', 'Để nhập học cuối hè, nên gửi từ mùa đông trước đó.']],
        [['Können wir die Bewerber vorher kennenlernen?', 'Có gặp ứng viên trước không?'], ['Ja, per Videointerview oder bei einem Besuch in Vietnam.', 'Có, phỏng vấn video hoặc sang Việt Nam.']],
      ],
    }),
  },
  {
    file: 'pflegekraefte-aus-vietnam.html',
    title: ['Pflegekräfte aus Vietnam gewinnen | BLA Germany', 'Tuyển điều dưỡng Việt Nam | BLA Germany'],
    desc: ['Pflegekräfte und Pflege-Azubis aus Vietnam für Kliniken und Pflegeheime: Deutschausbildung, Auswahl, Anerkennung, Begleitung.', 'Điều dưỡng và học viên điều dưỡng Việt Nam cho bệnh viện, viện dưỡng lão: tiếng Đức, tuyển chọn, công nhận bằng, đồng hành.'],
    keyword: 'pflegekräfte aus dem ausland, pflegekräfte aus vietnam',
    goal: 'Trang đích quảng cáo cho cơ sở y tế, dưỡng lão',
    body: landing({
      image: 'nursing', kicker: ['Pflege', 'Điều dưỡng'], h1: ['Pflegekräfte aus Vietnam für Ihre Einrichtung', 'Điều dưỡng Việt Nam cho cơ sở của bạn'],
      sub: ['Ausbildung oder Anerkennung: Wir finden den passenden Weg.', 'Học nghề hoặc công nhận bằng: chọn lộ trình phù hợp.'],
      facts: [
        [['Wege', 'Lộ trình'], ['Pflegeausbildung oder Anerkennung eines Pflegeabschlusses', 'Học nghề điều dưỡng hoặc công nhận bằng điều dưỡng']],
        [['Sprachniveau', 'Trình độ tiếng'], ['B1 bis B2, je nach Weg und Bundesland', 'B1 đến B2, tùy lộ trình và tiểu bang']],
        [['Einrichtungen', 'Loại cơ sở'], ['Klinik, Pflegeheim, ambulanter Dienst', 'Bệnh viện, viện dưỡng lão, chăm sóc tại nhà']],
      ],
      benefitTitle: ['Darauf achten wir', 'Chúng tôi chú trọng'],
      benefits: [
        [['Fachsprache', 'Tiếng Đức chuyên ngành'], ['Vorbereitung auf Wortschatz und Situationen der Pflege.', 'Luyện từ vựng và tình huống điều dưỡng.']],
        [['Motivation', 'Động lực nghề'], ['Gespräche zur Berufswahl vor der Vermittlung.', 'Trao đổi định hướng trước khi giới thiệu.']],
        [['Bleibeperspektive', 'Gắn bó lâu dài'], ['Begleitung auch nach der Ankunft.', 'Hỗ trợ cả sau khi sang Đức.']],
      ],
      faqs: [[['Dürfen die Kräfte sofort als Pflegefachkraft arbeiten?', 'Sang là làm điều dưỡng chính thức được ngay không?'], ['Erst nach Anerkennung. Bis dahin sind je nach Verfahren Tätigkeiten als Hilfskraft möglich.', 'Chỉ sau khi bằng được công nhận. Trước đó có thể làm phụ trợ tùy diện.']]],
    }),
  },
  {
    file: 'stellen.html',
    title: ['Ausbildung & Jobs in Deutschland | BLA Germany', 'Học nghề và việc làm tại Đức | BLA Germany'],
    desc: ['Aktuelle Ausbildungsplätze und Stellen in Deutschland für Bewerberinnen und Bewerber aus Vietnam.', 'Chỗ học nghề và việc làm tại Đức đang mở cho ứng viên Việt Nam.'],
    keyword: 'ausbildung in deutschland, stellen für vietnamesen', goal: 'Nhận CV ứng viên (chạy quảng cáo ứng viên ở bla.vn)',
    body: ({ t, img }) => section(`<h1>${t('Ausbildung und Jobs in Deutschland', 'Học nghề và việc làm tại Đức')}</h1><p class="note">${t('Beispielanzeigen für die Gestaltung. Echte Anzeigen erscheinen erst nach Freigabe.', 'Tin mẫu để duyệt giao diện. Tin thật chỉ hiện sau khi phòng HTQT duyệt.')}</p>
${picCards(t, img, jobs.map((j) => [j[0], j[1], j[2], 'kontakt.html']))}`),
  },
  {
    file: 'ratgeber.html',
    title: ['Ratgeber Fachkräfte aus Vietnam | BLA Germany', 'Cẩm nang tuyển dụng Việt Nam | BLA Germany'],
    desc: ['Leitfäden zu Visum, Verfahren, Vergütung und Integration für Unternehmen, die aus Vietnam rekrutieren.', 'Hướng dẫn về visa, thủ tục, lương và hội nhập cho doanh nghiệp tuyển người Việt Nam.'],
    keyword: 'ratgeber fachkräfteeinwanderung', goal: 'Trung tâm nội dung SEO, liên kết nội bộ',
    body: ({ t, img }) => section(`<h1>${t('Ratgeber für Arbeitgeber', 'Cẩm nang cho doanh nghiệp')}</h1><p>${t('Visum, Verfahren, Vergütung und Integration verständlich erklärt.', 'Visa, thủ tục, lương và hội nhập, giải thích dễ hiểu.')}</p>${articleCards(t, img)}`) + band(t),
  },
  ...articlePages,
  {
    file: 'ueber-uns.html',
    title: ['Über uns: BLA Germany & BLA Education Group', 'Giới thiệu BLA Germany và BLA Education Group'],
    desc: ['BLA Education Group bildet seit 2017 in Vietnam aus. BLA Germany ist Ihre Ansprechstelle in Deutschland.', 'BLA Education Group đào tạo tại Việt Nam từ 2017. BLA Germany là đầu mối tại Đức.'],
    keyword: 'bla germany, bla group', goal: 'Tạo lòng tin (E-E-A-T)',
    body: ({ t, img }) => hero(t, img('building', true), {
      kicker: ['Über uns', 'Giới thiệu'], h1: ['Zwei Länder, ein Team', 'Hai quốc gia, một đội ngũ'],
      sub: ['Die BLA Education Group bildet seit 2017 in Vietnam aus. BLA Germany verbindet Absolventinnen und Absolventen mit Betrieben in Deutschland.', 'BLA Education Group đào tạo tại Việt Nam từ 2017. BLA Germany kết nối học viên với doanh nghiệp Đức.'],
      primary: ['kontakt.html', 'Kontakt', 'Liên hệ'], secondary: ['ratgeber.html', 'Ratgeber', 'Cẩm nang'],
    }) + section(stats(t), true) + section(h2(t, 'Zulassungen und Mitgliedschaften', 'Giấy phép và hội viên') + rows(t, [
      [['Bildungsberatung (Vietnam)', 'Tư vấn du học'], ['Genehmigung 2661/GCN-SGDĐT', 'Giấy chứng nhận 2661/GCN-SGDĐT']],
      [['Deutschunterricht (Vietnam)', 'Đào tạo tiếng Đức'], ['Entscheidung 947/QĐ-UBND', 'Quyết định 947/QĐ-UBND']],
      [['Mitgliedschaft', 'Hội viên'], ['VGECA', 'VGECA']],
      [['Deutsche Gesellschaft', 'Pháp nhân tại Đức'], ['BLA Germany GmbH, Tochtergesellschaft der BLA Education Group, Betriebserlaubnis seit März 2025', 'BLA Germany GmbH, công ty con của BLA Education Group, được cấp phép hoạt động từ tháng 3/2025']],
      [['Ausbildungspartner', 'Đối tác đào tạo'], ['BiW (Bildungswerk BAU Hessen-Thüringen), offizieller Partner seit 2024', 'BiW (Bildungswerk BAU Hessen-Thüringen), đối tác chính thức từ 2024']],
    ])) + section(h2(t, 'Einblicke', 'Hình ảnh') + `<div class="grid">${img('class')}${img('meeting')}${img('airport')}</div>`, true) + band(t),
  },
  {
    file: 'kontakt.html',
    title: ['Kontakt & Termin buchen | BLA Germany', 'Liên hệ và đặt lịch hẹn | BLA Germany'],
    desc: ['Sprechen Sie mit BLA Germany in Stuttgart oder Heidelberg. Bedarf anfragen oder Beratungstermin buchen.', 'Trao đổi với BLA Germany tại Stuttgart hoặc Heidelberg. Gửi nhu cầu hoặc đặt lịch tư vấn.'],
    keyword: 'bla germany kontakt', goal: 'Chuyển đổi chính: yêu cầu và lịch hẹn',
    body: ({ t }) => section(`<h1>${t('Kontakt und Termin', 'Liên hệ và đặt lịch')}</h1><div class="lead"><form data-lead="termin">
<h3>${t('Beratungstermin buchen', 'Đặt lịch tư vấn')}</h3>
<label>${t('Wunschtermin', 'Ngày mong muốn')}<input type="date" name="date" required></label>
<label>${t('Uhrzeit (deutsche Zeit)', 'Giờ (giờ Đức)')}<select name="time">${['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'].map((x) => `<option>${x}</option>`).join('')}</select></label>
<label>Name<input name="name" required></label><label>E-Mail<input type="email" name="email" required></label>
<label class="check"><input type="checkbox" name="consent" required><span>${t('Ich habe die <a href="datenschutz.html">Datenschutzhinweise</a> gelesen.', 'Tôi đã đọc <a href="datenschutz.html">thông báo quyền riêng tư</a>.')}</span></label>
<button class="btn">${t('Termin anfragen', 'Gửi lịch hẹn')}</button>
<p class="note">${t('Der Termin gilt nach unserer Bestätigung per E-Mail.', 'Lịch có hiệu lực sau khi chúng tôi xác nhận qua email.')}</p></form>${leadForm(t)}</div>`)
      + section(h2(t, 'Ihre Ansprechpersonen', 'Người phụ trách') + `<div class="grid"><div class="card"><h3>Hoang Ha Phan</h3><p>${t('Geschäftsführer, Stuttgart', 'Giám đốc, Stuttgart')}<br>Lange Str. 51, 70174 Stuttgart<br><a href="tel:+4917623836988">+49 176 238 369 88</a><br><a href="mailto:ha.phan@blagroup.de">ha.phan@blagroup.de</a></p></div><div class="card"><h3>Hanh Ho</h3><p>${t('Ansprechpartnerin, Heidelberg', 'Phụ trách tại Heidelberg')}<br>Uferstraße 64, 69120 Heidelberg<br><a href="tel:+491708245024">+49 170 824 5024</a><br><a href="mailto:heidelberg@bla.vn">heidelberg@bla.vn</a></p></div></div>`, true),
  },
  {
    file: 'danke.html', title: ['Vielen Dank | BLA Germany', 'Cảm ơn | BLA Germany'], desc: ['Ihre Anfrage ist eingegangen.', 'Yêu cầu của bạn đã được ghi nhận.'],
    keyword: '–', goal: 'Điểm đo chuyển đổi quảng cáo (sự kiện generate_lead)',
    body: ({ t }) => section(`<h1>${t('Vielen Dank!', 'Xin cảm ơn!')}</h1><p>${t('Bitte bestätigen Sie den Link in unserer E-Mail. Danach melden wir uns.', 'Vui lòng bấm link xác nhận trong email. Sau đó chúng tôi sẽ liên hệ.')}</p><a class="btn" href="index.html">${t('Zur Startseite', 'Về trang chủ')}</a>`),
  },
  legal('impressum.html', 'Impressum', 'Thông tin pháp nhân',
    `<p>Angaben gemäß § 5 DDG</p><p>BLA Germany GmbH<br>Lange Str. 51<br>70174 Stuttgart<br>Deutschland</p>
<h2>Vertreten durch</h2><p>Geschäftsführer: Hoang Ha Phan</p><h2>Kontakt</h2><p>Telefon: +49 176 238 369 88<br>E-Mail: contact@blagroup.de</p>
<h2>Registereintrag und Umsatzsteuer</h2><p class="quick">[NOCH ZU ERGÄNZEN] Registergericht, HRB-Nummer, Umsatzsteuer-Identifikationsnummer.</p>`,
    `<p>Thông tin theo § 5 DDG</p><p>BLA Germany GmbH<br>Lange Str. 51<br>70174 Stuttgart, Đức</p>
<h2>Người đại diện</h2><p>Giám đốc: Hoang Ha Phan</p><h2>Liên hệ</h2><p>Điện thoại: +49 176 238 369 88<br>Email: contact@blagroup.de</p>
<h2>Đăng ký kinh doanh và thuế</h2><p class="quick">[CẦN BỔ SUNG] Tòa đăng ký, số HRB, mã số thuế VAT.</p>`),
  legal('datenschutz.html', 'Datenschutzerklärung', 'Chính sách quyền riêng tư',
    `<p class="quick">Entwurf, noch rechtlich zu prüfen.</p>
<h2>Verantwortlicher</h2><p>BLA Germany GmbH, Lange Str. 51, 70174 Stuttgart, contact@blagroup.de</p>
<h2>Welche Daten wir verarbeiten</h2><ul><li>Anfragen und Termine: Name, E-Mail, Unternehmen, Telefon, Nachricht</li><li>Bewerbungen: Name, Kontaktdaten, Sprachniveau, Erfahrung, Lebenslauf</li><li>Arbeitgeberportal: Zugangsdaten, Projekte, Zugriffsprotokolle</li></ul>
<h2>Zwecke und Rechtsgrundlagen</h2><p>Bearbeitung Ihrer Anfrage und vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO), Einwilligung (lit. a), Sicherheit des Angebots (lit. f).</p>
<h2>Empfänger und Übermittlung nach Vietnam</h2><p>Zur Vermittlung arbeiten wir mit der BLA Education Group in Vietnam zusammen. Arbeitgeber erhalten Profile nur nach Freigabe durch unser Team. [NOCH ZU ERGÄNZEN] Garantien nach Art. 44 ff. DSGVO.</p>
<h2>Cookies und Werbung</h2><p>Für die Anmeldung setzen wir ein notwendiges Cookie. Statistik und Marketing nur mit Ihrer Einwilligung, die Sie jederzeit unter „Cookie-Einstellungen“ ändern können.</p>
<h2>Speicherdauer</h2><p>[NOCH ZU ERGÄNZEN] Fristen je Datenart.</p>
<h2>Ihre Rechte</h2><p>Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch und Widerruf einer Einwilligung. Sie können sich bei einer Aufsichtsbehörde beschweren, z. B. beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg.</p>`,
    `<p class="quick">Bản nháp, cần pháp lý rà soát.</p>
<h2>Bên chịu trách nhiệm</h2><p>BLA Germany GmbH, Lange Str. 51, 70174 Stuttgart, contact@blagroup.de</p>
<h2>Dữ liệu được xử lý</h2><ul><li>Yêu cầu và lịch hẹn: tên, email, công ty, điện thoại, nội dung</li><li>Ứng tuyển: tên, liên hệ, trình độ tiếng, kinh nghiệm, CV</li><li>Cổng doanh nghiệp: tài khoản, dự án, nhật ký truy cập</li></ul>
<h2>Mục đích và căn cứ</h2><p>Xử lý yêu cầu và bước trước hợp đồng (Điều 6.1.b GDPR), sự đồng ý (6.1.a), bảo mật hệ thống (6.1.f).</p>
<h2>Bên nhận và chuyển dữ liệu về Việt Nam</h2><p>Chúng tôi phối hợp với BLA Education Group tại Việt Nam. Doanh nghiệp chỉ nhận hồ sơ sau khi được duyệt. [CẦN BỔ SUNG] Biện pháp bảo đảm theo Điều 44 trở đi.</p>
<h2>Cookie và quảng cáo</h2><p>Đăng nhập dùng một cookie cần thiết. Thống kê và quảng cáo chỉ khi bạn đồng ý, đổi được tại "Cài đặt cookie".</p>
<h2>Thời hạn lưu</h2><p>[CẦN BỔ SUNG] Thời hạn theo từng loại dữ liệu.</p>
<h2>Quyền của bạn</h2><p>Xem, sửa, xóa, hạn chế, chuyển dữ liệu, phản đối, rút lại đồng ý và khiếu nại tới cơ quan bảo vệ dữ liệu bang Baden-Württemberg.</p>`),
];
