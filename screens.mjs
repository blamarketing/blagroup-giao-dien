// Bản vẽ các màn hình hệ thống để chốt giao diện. Dữ liệu giả, nút bấm chỉ chuyển màn hình.
// "Lần 2" = đã vẽ giao diện, chức năng làm ở giai đoạn sau.

const later = '<span class="later">Lần 2</span>';
const pill = (text, kind = '') => `<span class="pill ${kind}">${text}</span>`;
const table = (head, rows) => `<div class="scroll"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const kv = (list) => `<dl class="kv">${list.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
const kpi = (list) => `<div class="kpi">${list.map(([n, l]) => `<div><strong>${n}</strong>${l}</div>`).join('')}</div>`;
const panel = (inner) => `<div class="panel">${inner}</div>`;
const btn = (text, href, cls = '') => `<a class="btn small ${cls}" href="${href}">${text}</a>`;
const input = (label, type = 'text', value = '') => `<label>${label}<input type="${type}" value="${value}"></label>`;
const select = (label, options) => `<label>${label}<select>${options.map((o) => `<option>${o}</option>`).join('')}</select></label>`;
const area = (label, value = '') => `<label>${label}<textarea rows="3">${value}</textarea></label>`;
const check = (label, on = false) => `<label class="check"><input type="checkbox" ${on ? 'checked' : ''}><span>${label}</span></label>`;

/* ---------- Khách, ứng viên, doanh nghiệp (Đức + Việt) ---------- */
const guest = [
  {
    file: 'stelle-detail.html', name: 'Chi tiết việc làm và nộp CV', ref: 'Trang 6, 7',
    body: (t) => `<div class="cols"><div>${panel(`<h1>Mechatroniker (m/w/d)</h1><p>${pill('Frankfurt am Main')} ${pill(t('Bewerbung bis 30.06.2027', 'Hạn nộp 30/06/2027'))} ${pill('Deutsch B1')}</p>
<h2>${t('Ihre Aufgaben', 'Công việc')}</h2><p>${t('Montage und Wartung von Anlagen im Team.', 'Lắp ráp, bảo trì hệ thống theo nhóm.')}</p><h2>${t('Das bringen Sie mit', 'Yêu cầu')}</h2><p>${t('Schulabschluss, Deutsch B1, technisches Interesse.', 'Tốt nghiệp phổ thông, tiếng Đức B1, yêu thích kỹ thuật.')}</p>`)}</div>
<form>${`<h2>${t('Jetzt bewerben', 'Ứng tuyển')}</h2>`}${input('Name')}${input('E-Mail', 'email')}${input(t('Telefon', 'Điện thoại'), 'tel')}${select(t('Deutschniveau', 'Trình độ tiếng Đức'), ['A2', 'B1', 'B2'])}${input(t('Lebenslauf (PDF, max. 5 MB)', 'CV (PDF, tối đa 5 MB)'), 'file')}${check(t('Ich stimme den Datenschutzhinweisen zu.', 'Tôi đồng ý với thông báo quyền riêng tư.'))}${btn(t('Bewerbung senden', 'Gửi hồ sơ'), 'bestaetigen.html')}</form></div>`,
  },
  {
    file: 'bestaetigen.html', name: 'Xác nhận email', ref: 'Trang 3',
    body: (t) => `<div class="box-form">${panel(`<h1>${t('E-Mail bestätigen', 'Xác nhận email')}</h1><p>${t('Wir haben Ihnen einen Link geschickt. Erst nach der Bestätigung prüft unser Team Ihre Angaben.', 'Chúng tôi đã gửi một liên kết. Sau khi xác nhận, phòng HTQT mới xem xét thông tin của bạn.')}</p>${btn(t('Jetzt bestätigen', 'Xác nhận'), 'portal-status.html')}`)}</div>`,
  },
  {
    file: 'login.html', name: 'Đăng nhập doanh nghiệp', ref: 'Trang 3',
    body: (t) => `<form class="box-form"><h1>${t('Anmelden', 'Đăng nhập')}</h1>${input('E-Mail', 'email')}${input(t('Passwort', 'Mật khẩu'), 'password')}<div class="row end">${btn(t('Anmelden', 'Đăng nhập'), 'portal-projekte.html')}<span>${t('Passwort vergessen?', 'Quên mật khẩu?')} ${later}</span></div><p>${t('Noch kein Zugang?', 'Chưa có tài khoản?')} <a href="registrieren.html">${t('Zugang beantragen', 'Xin cấp quyền')}</a></p></form>`,
  },
  {
    file: 'registrieren.html', name: 'Doanh nghiệp xin cấp quyền', ref: 'Trang 3',
    body: (t) => `<form class="box-form"><h1>${t('Zugang beantragen', 'Xin cấp quyền truy cập')}</h1>${input(t('Unternehmen', 'Công ty'))}${input(t('Ihr Name', 'Họ tên'))}${input(t('Position im Unternehmen', 'Chức vụ'))}${input(t('Geschäftliche E-Mail', 'Email công việc'), 'email')}${input(t('Passwort (mind. 12 Zeichen)', 'Mật khẩu (tối thiểu 12 ký tự)'), 'password')}${check(t('Ich habe die Datenschutzhinweise gelesen.', 'Tôi đã đọc thông báo quyền riêng tư.'))}${btn(t('Beantragen', 'Gửi yêu cầu'), 'bestaetigen.html')}</form>`,
  },
  {
    file: 'portal-status.html', name: 'Trạng thái yêu cầu (chờ duyệt)', ref: 'Trang 3', portal: true,
    body: (t) => `<h1>Musterfirma GmbH</h1><ol class="flow"><li class="done">${t('E-Mail bestätigt', 'Đã xác nhận email')}</li><li class="now">${t('Prüfung durch BLA', 'Phòng HTQT đang duyệt')}</li><li>${t('Zugang freigegeben', 'Được cấp quyền')}</li></ol>
${panel(`<p>${pill(t('Rückfrage', 'Cần bổ sung'), 'wait')} ${later}</p><p>${t('Bitte senden Sie uns einen Nachweis zum Unternehmen (z. B. Handelsregisterauszug).', 'Vui lòng gửi giấy tờ chứng minh doanh nghiệp (ví dụ trích lục đăng ký kinh doanh).')}</p>${input(t('Dokument hochladen', 'Tải tài liệu'), 'file')}${btn(t('Senden', 'Gửi'), 'portal-projekte.html')}`)}`,
  },
  {
    file: 'portal-projekte.html', name: 'Danh sách dự án của tôi', ref: 'Trang 2', portal: true,
    body: (t) => `<div class="row end"><h1>${t('Meine Projekte', 'Dự án của tôi')}</h1>${btn(t('Projekt anlegen', 'Tạo đơn / dự án'), 'portal-projekt-neu.html')}</div>
${panel(table([t('Projekt', 'Dự án'), t('Ort', 'Nơi làm'), t('Gesucht', 'Cần tuyển'), t('Besetzt', 'Đã tuyển'), t('Offen', 'Còn thiếu'), 'Status'], [
      ['<a href="portal-projekt.html">PRJ-027 · Fachkräfte Technik 2027</a>', 'Frankfurt am Main', '10', '2', '8', pill(t('Freigegeben', 'Đã duyệt'), 'ok')],
      ['PRJ-031 · Pflege 2027', 'Stuttgart', '6', '0', '6', pill(t('Wird geprüft', 'Chờ duyệt'), 'wait')],
    ]))}`,
  },
  {
    file: 'portal-projekt-neu.html', name: 'Tạo đơn / dự án nhiều vị trí', ref: 'Trang 2', portal: true,
    body: (t) => `<h1>${t('Projekt anlegen', 'Tạo đơn / dự án')}</h1><form>${input(t('Projekttitel', 'Tên dự án'))}<div class="two">${input(t('Arbeitsort', 'Nơi làm việc'))}${input(t('Geplanter Start', 'Ngày dự kiến bắt đầu'), 'date')}</div>
${[1, 2].map((n) => `<h3>${t('Position', 'Vị trí')} ${n}</h3><div class="two">${input(t('Bezeichnung', 'Tên vị trí'))}${input(t('Anzahl', 'Số lượng'), 'number', '1')}</div>${area(t('Anforderungen', 'Yêu cầu tuyển'))}`).join('')}
<div class="row end">${btn(t('+ Position hinzufügen', '+ Thêm vị trí'), 'portal-projekt-neu.html', 'line')}${btn(t('Zur Prüfung senden', 'Gửi phòng HTQT duyệt'), 'portal-projekte.html')}</div></form>`,
  },
  {
    file: 'portal-projekt.html', name: 'Chi tiết dự án, hồ sơ và CV', ref: 'Trang 2', portal: true,
    body: (t) => `<div class="row end"><div><h1>Fachkräfte Technik 2027</h1><p>PRJ-027 · Frankfurt am Main · Start 01.08.2027</p></div>${btn(t('Anzeige einreichen', 'Gửi tin tuyển'), 'portal-anzeige.html')}</div>
${kpi([['10', t('Stellen gesamt', 'Tổng chỉ tiêu')], ['18', t('Bewerbungen', 'Hồ sơ đăng ký')], ['3', t('Im Interview', 'Đang phỏng vấn')], ['2', t('Besetzt', 'Đã tuyển')], ['8', t('Noch offen', 'Còn thiếu')]])}
<p class="note">${t('Letzte ERP-Synchronisation: 08.12.2026, 09:15', 'Đồng bộ ERP gần nhất: 08/12/2026, 09:15')} ${later}</p>
${panel(`<h2>${t('Positionen', 'Vị trí')}</h2>${table([t('Code', 'Mã'), t('Position', 'Vị trí'), t('Besetzt', 'Đã tuyển'), 'Status'], [
      ['POS-027-1', 'Mechatroniker', '2 / 6', pill(t('Offen', 'Đang mở'), 'ok')], ['POS-027-2', 'Elektroniker', '0 / 4', pill(t('Offen', 'Đang mở'), 'ok')]])}`)}
${panel(`<div class="row end"><h2>${t('Bewerbungen', 'Hồ sơ ứng tuyển')}</h2><div class="row"><select><option>${t('Alle Positionen', 'Tất cả vị trí')}</option></select><select><option>${t('Alle Status', 'Tất cả trạng thái')}</option></select></div></div>
${table([t('Profil', 'Hồ sơ'), t('Position', 'Vị trí'), 'Deutsch', t('Erfahrung', 'Kinh nghiệm'), t('Fortschritt', 'Tiến độ'), t('Lebenslauf', 'CV')], [
      ['BLA-024', 'Mechatroniker', 'B1', t('2 Jahre', '2 năm'), t('Im Interview', 'Phỏng vấn'), `<a href="#">${t('CV öffnen', 'Mở CV')}</a> <span class="note">${t('bis 22.12.', 'đến 22/12')}</span>`],
      [t('Bewerbung erfasst', 'Đã ghi nhận hồ sơ'), 'Elektroniker', '–', '–', t('Eingegangen', 'Mới nộp'), '–'],
      ['BLA-047', 'Mechatroniker', 'B1', t('1 Jahr', '1 năm'), t('Unterlagen & Visum', 'Hồ sơ & visa'), btn(t('CV anfragen', 'Xin xem CV'), '#', 'line')],
      ['BLA-053', 'Elektroniker', 'B1', t('3 Jahre', '3 năm'), t('Vorauswahl', 'Sơ tuyển'), pill(t('Anfrage in Prüfung', 'Đang chờ BLA duyệt'), 'wait')],
      ['BLA-031', 'Elektroniker', 'B2', t('2 Jahre', '2 năm'), t('Zusage', 'Xác nhận tuyển'), `${pill(t('Freigabe abgelaufen', 'Hết hạn / thu hồi'), 'no')} <a href="#">${t('Erneut anfragen', 'Xin lại')}</a>`],
    ])}<p class="note">${t('Sie sehen nur Profile Ihrer Projekte, die BLA freigegeben hat.', 'Doanh nghiệp chỉ thấy hồ sơ thuộc dự án của mình và đã được BLA cấp quyền.')}</p>`)}
${panel(`<h2>${t('Ablauf', 'Các mốc tiến độ')}</h2><ol class="flow">${[['Registriert', 'Đã đăng ký'], ['Vorauswahl', 'Sơ tuyển'], ['Interview', 'Phỏng vấn'], ['Zusage', 'Xác nhận tuyển'], ['Visum', 'Hồ sơ / visa'], ['Start', 'Đã bắt đầu']].map(([de, vi]) => `<li class="done">${t(de, vi)}</li>`).join('')}</ol>`)}`,
  },
  {
    file: 'portal-anzeige.html', name: 'Doanh nghiệp gửi tin tuyển', ref: 'Trang 4', portal: true,
    body: (t) => `<h1>${t('Anzeige einreichen', 'Gửi tin tuyển')}</h1><div class="cols"><form>${select(t('Position', 'Vị trí'), ['POS-027-1 · Mechatroniker', 'POS-027-2 · Elektroniker'])}${input(t('Titel', 'Tiêu đề'), 'text', 'Mechatroniker (m/w/d)')}${area(t('Beschreibung', 'Nội dung'))}${input(t('Bewerbungsfrist', 'Hạn nhận hồ sơ'), 'date', '2027-06-30')}
<strong>${t('Kanäle', 'Kênh đăng')}</strong>${check('Website', true)}${check('LinkedIn', true)}${check('Facebook')}${btn(t('Zur Prüfung senden', 'Gửi duyệt'), 'portal-projekt.html')}</form>
${panel(`<h2>${t('Versionen', 'Các phiên bản')}</h2>${table(['Version', 'Status'], [['03', pill(t('Wird geprüft', 'Chờ duyệt'), 'wait')], ['02', pill(t('Online', 'Đang đăng'), 'ok')], ['01', pill(t('Zurückgegeben', 'Bị trả lại'), 'no')]])}<p class="note">${t('Jede Änderung und jeder neue Kanal wird erneut geprüft.', 'Mỗi lần sửa hoặc thêm kênh đều được duyệt lại.')}</p>`)}</div>`,
  },
];

/* ---------- Phòng HTQT (tiếng Việt) ---------- */
export const MENU = [
  ['htqt-tong-quan.html', 'Tổng quan'], ['htqt-quyen.html', 'Quyền truy cập', 2], ['htqt-tin.html', 'Tin tuyển', 3], ['htqt-ho-so.html', 'Hồ sơ & CV', 5],
  ['htqt-lich.html', 'Lịch hẹn', 2], ['htqt-bai-viet.html', 'Bài viết'], ['htqt-erp.html', 'Gửi ERP', 4], ['htqt-nhat-ky.html', 'Nhật ký'], ['htqt-tai-khoan.html', 'Tài khoản & phân quyền'],
];

const staff = [
  {
    file: 'htqt-tong-quan.html', name: 'Tổng quan việc chờ duyệt', ref: 'Trang 3, 4',
    body: () => `<h1>Việc đang chờ</h1>${kpi([['2', 'Yêu cầu truy cập'], ['3', 'Tin chờ duyệt'], ['5', 'Hồ sơ và CV'], ['2', 'Lịch hẹn'], ['4', 'Bản ghi chờ gửi ERP']])}
${panel(table(['Mã', 'Loại', 'Doanh nghiệp / khách', 'Chờ từ', ''], [
      ['YC-039', 'Quyền truy cập', 'Musterfirma GmbH', '2 giờ', btn('Mở', 'htqt-quyen.html')],
      ['TIN-184', 'Tin tuyển v03', 'Musterfirma GmbH', '5 giờ', btn('Mở', 'htqt-tin.html')],
      ['BLA-047', 'Xin xem CV', 'Musterfirma GmbH', '1 ngày', btn('Mở', 'htqt-ho-so.html')],
    ]))}
${panel(`<h2>Cảnh báo ${later}</h2><p>${pill('Truy cập bất thường', 'no')} Một tài khoản mở 20 CV trong 10 phút, đã tạm chặn.</p>`)}`,
  },
  {
    file: 'htqt-quyen.html', name: 'Phiếu yêu cầu quyền truy cập', ref: 'Trang 3',
    body: () => `<div class="row end"><h1>Musterfirma GmbH</h1>${pill('YC-039 · Chờ HTQT duyệt', 'wait')}</div><div class="cols"><div>
${panel(kv([['Người yêu cầu', 'Erika Muster · hr@musterfirma.test<br>' + pill('Đã xác minh email công việc', 'ok')], ['Phạm vi dự án', 'PRJ-027 · Fachkräfte Technik 2027'],
      ['Thông tin được xem ' + later, check('Chỉ tiêu và tiến độ', true) + check('Hồ sơ rút gọn', true) + check('Xin xem CV theo từng hồ sơ')],
      ['Hiệu lực đến', '<input type="date" value="2027-08-31">'], ['Cán bộ đầu mối', '<select><option>Cán bộ HTQT phụ trách</option></select>'], ['Lý do / ghi chú', '<textarea rows="2"></textarea>']]) +
      `<div class="row end" style="margin-top:16px"><div class="row">${btn('Yêu cầu bổ sung', '#', 'line')} ${later} ${btn('Từ chối', '#', 'line')}</div>${btn('Xác nhận cấp quyền', 'htqt-tong-quan.html')}</div>`)}</div>
<div>${panel('<h3>Trước khi xác nhận</h3><p>Khách chỉ thấy trạng thái yêu cầu.</p>')}${panel('<h3>Sau khi xác nhận</h3><p>Mở đúng dự án, nhóm dữ liệu và thời hạn đã duyệt.</p>')}${panel('<h3>Hết hạn hoặc thu hồi</h3><p>Máy chủ khóa truy cập ngay, kể cả liên kết cũ.</p>' + btn('Thu hồi quyền', '#', 'line'))}</div></div>`,
  },
  {
    file: 'htqt-tin.html', name: 'Duyệt tin tuyển', ref: 'Trang 4',
    body: () => `<div class="row end"><h1>TIN-184 · Phiên bản 03</h1>${pill('Chờ HTQT duyệt', 'wait')}</div>
<ol class="flow"><li class="done">Khách gửi tin</li><li class="now">Chờ HTQT duyệt</li><li>HTQT xác nhận</li><li>Đăng theo kênh</li></ol>
<div class="cols"><div>${panel(`<h2>Xem trước theo kênh ${later}</h2><div class="row"><span class="pill ok">Website</span><span class="pill">LinkedIn Page</span><span class="pill">Facebook</span></div>
<div class="preview" style="margin-top:12px"><h3>Mechatroniker (m/w/d) · Frankfurt</h3><p>Montage und Wartung von Anlagen im Team. Deutsch B1.</p><p class="note">PRJ-027 · 6 chỉ tiêu · Hạn nhận hồ sơ 30.06.2027</p></div>`)}
${panel(area('Lý do (bắt buộc khi trả lại hoặc từ chối)') + `<div class="row end"><div class="row">${btn('Trả lại chỉnh sửa', '#', 'line')}${btn('Từ chối', '#', 'line')} ${later}</div>${btn('Xác nhận phiên bản 03', 'htqt-tong-quan.html')}</div>`)}</div>
<div>${panel('<h3>HTQT kiểm tra</h3>' + ['Vị trí và số lượng khớp ERP', 'Điều kiện tuyển', 'Kênh đăng và thời hạn', 'Quyền sử dụng ảnh'].map((x) => check(x)).join(''))}
${panel(`<h3>Kết quả từng kênh</h3>${table(['Kênh', 'Trạng thái'], [['Website', pill('Đang đăng v02', 'ok')], ['LinkedIn', input('URL bài đã đăng', 'url')]])}<div class="row" style="margin-top:12px">${btn('Ẩn tin', '#', 'line')}${btn('Đóng vị trí', '#', 'line')} ${later}</div>`)}</div></div>`,
  },
  {
    file: 'htqt-ho-so.html', name: 'Hồ sơ ứng viên và chia sẻ CV', ref: 'Trang 3, 6',
    body: () => `<h1>Hồ sơ và CV</h1>${panel(`<h2>Hồ sơ mới</h2>${table(['Mã', 'Ứng viên', 'Vị trí · nguồn', 'CV gốc', 'Mốc tuyển', 'Cho doanh nghiệp xem'], [
      ['BLA-051', 'Ứng viên mẫu A<br>B1 · 2 năm', 'Mechatroniker · LinkedIn', '<a href="#">Mở</a>', '<select><option>Sơ tuyển</option></select>', check('Hồ sơ rút gọn')],
      ['BLA-052', 'Ứng viên mẫu B<br>B2 · 1 năm', 'Elektroniker · website', '<a href="#">Mở</a>', '<select><option>Mới nộp</option></select>', check('Hồ sơ rút gọn')],
    ])}<div class="row" style="margin-top:12px">${btn('Lưu', '#')}${btn('Xóa hồ sơ theo yêu cầu', '#', 'line')} ${later}</div>`)}
${panel(`<h2>Yêu cầu xem CV · BLA-047 · Musterfirma GmbH</h2><p class="note">Chỉ tải lên bản đã bỏ hộ chiếu, liên hệ, địa chỉ. Doanh nghiệp không xem được CV gốc.</p><div class="two">${input('Bản CV chia sẻ (PDF)', 'file')}${input('Xem được đến', 'date', '2026-12-22')}</div><div class="row">${btn('Chia sẻ', '#')}${btn('Từ chối', '#', 'line')}</div>`)}`,
  },
  {
    file: 'htqt-lich.html', name: 'Lịch hẹn và yêu cầu tuyển dụng', ref: 'Trang 2',
    body: () => `<h1>Lịch hẹn</h1>${panel(`<div class="row end"><div><h2>Google Calendar của phòng HTQT ${later}</h2><p class="note">Lịch đã xác nhận được thêm vào Gmail của phòng. Giờ đang bận trên lịch sẽ không cho khách chọn.</p></div>${btn('Kết nối tài khoản Google', '#', 'line')}</div>`)}${panel(table(['Giờ (Đức)', 'Khách', 'Nội dung', ''], [
      ['14.12.2026 10:00', 'Pflegeheim Beispiel<br>kontakt@beispiel.test', 'Cần 4 học viên điều dưỡng', `${btn('Xác nhận', '#')} ${btn('Từ chối', '#', 'line')}`],
      ['15.12.2026 14:00', 'Bau Beispiel GmbH', 'Học nghề xây dựng', `${btn('Xác nhận', '#')} ${btn('Từ chối', '#', 'line')}`],
    ]))}${panel(`<h2>Yêu cầu từ website</h2>${table(['Ngày', 'Công ty', 'Nhu cầu', 'Nguồn', ''], [['08.12', 'Hotel Beispiel', '2 đầu bếp', 'Google Ads', btn('Đã xử lý', '#', 'line')]])}`)}`,
  },
  {
    file: 'htqt-bai-viet.html', name: 'Bài viết, nhập từ LinkedIn và Facebook', ref: 'Trang 7',
    body: () => `<h1>Bài viết</h1>${panel(table(['Bài', 'Nguồn', 'Trạng thái', ''], [
      ['Eröffnung in Stuttgart', 'website', pill('Đang đăng', 'ok'), btn('Ẩn', '#', 'line')], ['Besuch beim Partner BiW', 'LinkedIn', pill('Chờ duyệt', 'wait'), btn('Duyệt đăng', '#')]]))}
<form>${select('Loại', ['Bài viết', 'Tin tuyển (gắn mã vị trí) · Lần 2'])}${select('Nguồn', ['website', 'LinkedIn', 'Facebook'])}${input('URL bài gốc', 'url')}${input('Tiêu đề')}${area('Nội dung')}<div class="row">${btn('Lưu bản nháp', '#')}${btn('Tự lấy bài từ LinkedIn', '#', 'line')} ${later}</div></form>`,
  },
  {
    file: 'htqt-erp.html', name: 'Duyệt thông tin gửi ERP', ref: 'Trang 5',
    body: () => `<h1>Gửi ERP</h1><p class="note">Không gì được gửi khi chưa bấm. CV và hộ chiếu không bao giờ nằm trong danh sách. Kết nối ERP thật: ${later}</p>
<div class="cols">${panel(`<h2>Hồ sơ BLA-047</h2>${['Mã hồ sơ', 'Mã vị trí', 'Họ tên', 'Email', 'Trình độ tiếng', 'Kinh nghiệm', 'Nguồn nộp'].map((x) => check(x, true)).join('')}<div class="row">${btn('Duyệt gửi', '#')}${btn('Không gửi', '#', 'line')}</div>`)}
${panel(`<h2>Đồng bộ ${later}</h2>${table(['Bản ghi', 'Trạng thái'], [['PRJ-027', pill('Đã gửi · 09:15', 'ok')], ['BLA-024', pill('Lỗi, chờ thử lại', 'no')]])}<div class="row" style="margin-top:12px">${btn('Thử lại', '#', 'line')}</div>`)}</div>`,
  },
  {
    file: 'htqt-nhat-ky.html', name: 'Nhật ký truy cập và quyết định', ref: 'Trang 3, 6',
    body: () => `<h1>Nhật ký</h1>${panel(`<div class="row"><select><option>Tất cả thao tác</option></select><input type="date"><input placeholder="Mã dự án / hồ sơ"></div><br>${table(['Thời điểm', 'Người thực hiện', 'Thao tác', 'Đối tượng', 'Phạm vi · thời hạn ' + later, 'Lý do ' + later], [
      ['08.12 09:20', 'Cán bộ A', 'Cấp quyền', 'YC-039', 'PRJ-027 · đến 31.08.2027', 'Đã xác minh doanh nghiệp'],
      ['08.12 09:41', 'Musterfirma', 'Mở CV chia sẻ', 'BLA-024', '–', '–'],
      ['08.12 10:05', 'Cán bộ B', 'Trả lại tin', 'TIN-181 v01', '–', 'Thiếu hạn nộp'],
    ])}`)}`,
  },
  {
    file: 'htqt-tai-khoan.html', name: 'Tài khoản và phân quyền duyệt', ref: 'Trang 3, 8',
    body: () => `<h1>Tài khoản và phân quyền ${later}</h1>${panel(`<h2>Ai được duyệt bước nào</h2>${table(['Cán bộ', 'Doanh nghiệp', 'Tin tuyển', 'CV', 'ERP', 'Bài viết'], ['Trưởng phòng HTQT', 'Cán bộ HTQT', 'Quản trị kỹ thuật'].map((n, i) => [n, ...[0, 1, 2, 3, 4].map(() => `<input type="checkbox" style="width:auto" aria-label="${n}" ${i === 0 ? 'checked' : ''}>`)]))}<p class="note">Quản trị kỹ thuật cấu hình tài khoản và kết nối, không duyệt nghiệp vụ.</p>`)}
${panel(`<h2>Người dùng của doanh nghiệp</h2>${table(['Người dùng', 'Công ty', 'Trạng thái', ''], [['Erika Muster', 'Musterfirma GmbH', pill('Hoạt động', 'ok'), btn('Khóa', '#', 'line')], ['Max Muster', 'Musterfirma GmbH', pill('Chờ duyệt', 'wait'), btn('Thêm vào công ty', '#')]])}`)}`,
  },
];

export const screens = [
  ...guest.map((s) => ({ ...s, group: s.portal ? 'Doanh nghiệp' : 'Khách và ứng viên', bilingual: true })),
  ...staff.map((s) => ({ ...s, group: 'Phòng HTQT', bilingual: false })),
];

export function renderScreen(screen, lang) {
  const t = (de, vi) => (lang === 'de' ? de : vi);
  const up = screen.bilingual && lang === 'vi' ? '../' : '';
  const htqt = !screen.bilingual;
  const content = screen.body(t);
  const main = htqt
    ? `<div class="shell"><nav class="side" aria-label="Menu HTQT">${MENU.map(([f, label, n]) => `<a href="${f}"${f === screen.file ? ' aria-current="page"' : ''}>${label}${n ? ` <b>${n}</b>` : ''}</a>`).join('')}</nav><main class="main">${content}</main></div>`
    : `<main class="main center">${content}</main>`;
  const role = htqt ? 'Hàng chờ HTQT' : screen.portal ? t('Arbeitgeberportal', 'Cổng doanh nghiệp') : 'BLA Germany';
  return `<!doctype html>
<html lang="${htqt ? 'vi' : lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${screen.name} · BLA Germany</title>
<link rel="stylesheet" href="${up}assets/fonts.css"><link rel="stylesheet" href="${up}assets/site.css"><link rel="stylesheet" href="${up}assets/app.css"></head><body>
<div class="review"><strong>BẢN VẼ GIAO DIỆN · dữ liệu giả</strong><span>${screen.name} (${screen.ref} trong file HTQT)</span>
<a href="${up}xem.html#${screen.file}">Trang xem và góp ý</a>${screen.bilingual ? `<a href="${lang === 'de' ? 'vi/' : '../'}${screen.file}">${lang === 'de' ? 'Xem tiếng Việt' : 'Xem tiếng Đức'}</a>` : ''}<span class="later" style="color:var(--gold);border-color:var(--gold)">Lần 2</span><span>= chức năng làm giai đoạn sau</span></div>
<div class="bar"><a href="index.html"><img src="${up}assets/logo-trang-ngang.png" alt="BLA Education Group" width="120" height="36"></a><strong>${role}</strong><span>${htqt ? 'Cán bộ HTQT' : screen.portal ? 'Musterfirma GmbH' : ''}</span></div>
${main}
</body></html>
`;
}
