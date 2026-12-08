// Sinh bản thiết kế HTML. Chạy: node build.mjs (trong thư mục này) hoặc node design/build.mjs
import fs from 'node:fs';
import { pages } from './content.mjs';
import { render } from './render.mjs';
import { screens, renderScreen } from './screens.mjs';
import { viewerPage } from './viewer.mjs';

const OUT = new URL('./', import.meta.url);
fs.mkdirSync(new URL('vi/', OUT), { recursive: true });
for (const p of pages) {
  fs.writeFileSync(new URL(p.file, OUT), render(p, 'de'));
  fs.writeFileSync(new URL('vi/' + p.file, OUT), render(p, 'vi'));
}
for (const s of screens) {
  fs.writeFileSync(new URL(s.file, OUT), renderScreen(s, s.bilingual ? 'de' : 'vi'));
  if (s.bilingual) fs.writeFileSync(new URL('vi/' + s.file, OUT), renderScreen(s, 'vi'));
}
fs.writeFileSync(new URL('xem.html', OUT), viewerPage(pages, screens));

// Bảng nội bộ (từ khóa, ngân sách quảng cáo) chỉ có trên máy, không đưa lên GitHub.
if (fs.existsSync(new URL('review.mjs', OUT))) {
  const { reviewPage } = await import('./review.mjs');
  fs.writeFileSync(new URL('duyet.html', OUT), reviewPage(pages, screens));
}
console.log(`Đã sinh ${pages.length} trang công khai, ${screens.length} màn hình hệ thống và xem.html`);
