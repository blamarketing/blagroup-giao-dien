// Trang xem chung (xem.html) gửi phòng HTQT: chọn màn hình, xem máy tính/điện thoại, sửa chữ, ghi góp ý.
export function viewerPage(pages, screens) {
  const items = [
    ...pages.map((p) => ({ file: p.file, name: p.title[1].split(' | ')[0], group: 'Trang web công khai', bilingual: true })),
    ...screens.map((s) => ({ file: s.file, name: s.name, group: s.group, bilingual: s.bilingual })),
  ];
  const groups = [...new Set(items.map((i) => i.group))];
  const data = JSON.stringify(items).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Duyệt giao diện blagroup.de</title>
<link rel="stylesheet" href="assets/fonts.css"><link rel="stylesheet" href="assets/viewer.css"></head><body>
<header><img src="assets/logo-mau.png" alt="BLA Education Group" width="120" height="46"><h1>Duyệt giao diện blagroup.de</h1><span id="progress"></span>
<button id="export" class="primary">Chép toàn bộ góp ý</button><button id="download">Tải file góp ý</button></header>
<details class="help"><summary>Cách duyệt (bấm để xem)</summary><ol>
<li>Chọn trang trong danh sách. Xem cỡ <b>Máy tính</b> hoặc <b>Điện thoại</b>, tiếng <b>Đức</b> hoặc <b>Việt</b>.</li>
<li>Muốn sửa câu chữ: bấm <b>Sửa chữ</b>, bấm thẳng vào đoạn cần sửa và gõ lại. Đoạn đã sửa được tô vàng.</li>
<li>Góp ý về bố cục, hình ảnh: ghi vào ô <b>Góp ý</b>. Trang đã ổn thì tích <b>Đã chốt</b>.</li>
<li>Xong, bấm <b>Chép toàn bộ góp ý</b> (hoặc tải file) rồi gửi lại cho phòng Marketing.</li></ol>
<p>Góp ý và chữ đã sửa chỉ lưu trên trình duyệt của bạn, chưa gửi đi đâu. Đây là bản vẽ với dữ liệu mẫu.</p></details>
<div class="layout">
<nav id="list" aria-label="Danh sách trang">${groups.map((g) => `<h2>${g}</h2>${items.map((i, n) => (i.group === g ? `<button data-n="${n}"><span>${i.name}</span><em></em></button>` : '')).join('')}`).join('')}</nav>
<select id="pick" aria-label="Chọn trang">${groups.map((g) => `<optgroup label="${g}">${items.map((i, n) => (i.group === g ? `<option value="${n}">${i.name}</option>` : '')).join('')}</optgroup>`).join('')}</select>
<main>
<div class="tools">
<span class="switch"><button data-device="desktop">Máy tính</button><button data-device="mobile">Điện thoại</button></span>
<span class="switch" id="langs"><button data-lang="de">Tiếng Đức</button><button data-lang="vi">Tiếng Việt</button></span>
<button id="edit">Sửa chữ</button><button id="undo">Bỏ chữ đã sửa</button>
<label><input type="checkbox" id="ok"> Đã chốt</label><a id="open" target="_blank" rel="noopener">Mở riêng</a></div>
<textarea id="note" rows="2" placeholder="Góp ý cho trang này (bố cục, hình ảnh, thiếu gì...)"></textarea>
<div class="stage"><iframe id="frame" title="Xem trước"></iframe></div>
</main></div>
<textarea id="out" rows="10" hidden></textarea>
<script type="application/json" id="data">${data}</script>
<script src="assets/viewer.js"></script>
</body></html>
`;
}
