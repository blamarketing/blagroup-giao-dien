// Mọi góp ý chỉ nằm trong localStorage của người duyệt.
const items = JSON.parse(document.getElementById('data').textContent);
const $ = (id) => document.getElementById(id);
const frame = $('frame');
const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem('bla:' + k)) ?? fallback; } catch { return fallback; } };
const write = (k, v) => { try { localStorage.setItem('bla:' + k, JSON.stringify(v)); } catch { /* trình duyệt chặn lưu */ } };

let current = 0, lang = 'de', editing = false, originals = new Map();
const item = () => items[current];
const shownLang = () => (item().bilingual ? lang : 'vi');
const src = () => (item().bilingual && lang === 'vi' ? 'vi/' : '') + item().file;
const editKey = () => `edit:${item().file}:${shownLang()}`;

function refresh() {
  let done = 0;
  items.forEach((it, n) => {
    const ok = read('ok:' + it.file, false);
    done += ok ? 1 : 0;
    const noted = read('note:' + it.file, '') || ['de', 'vi'].some((l) => Object.keys(read(`edit:${it.file}:${l}`, {})).length);
    const b = document.querySelector(`#list button[data-n="${n}"]`);
    b.querySelector('em').textContent = (noted ? '✎ ' : '') + (ok ? '✔' : '');
    b.classList.toggle('on', n === current);
  });
  $('progress').textContent = `Đã chốt ${done}/${items.length}`;
  $('pick').value = current;
  $('ok').checked = read('ok:' + item().file, false);
  $('note').value = read('note:' + item().file, '');
  $('langs').hidden = !item().bilingual;
  document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  $('open').href = src();
  $('edit').classList.toggle('on', editing);
  $('edit').textContent = editing ? 'Xong sửa chữ' : 'Sửa chữ';
  document.querySelector('.stage').classList.toggle('editing', editing);
}

function show(n) {
  current = n;
  refresh();
  frame.src = src();
  history.replaceState(null, '', '#' + item().file);
}

const mark = (node, on) => { if (node.parentElement) node.parentElement.style.background = on ? '#fff0a8' : ''; };

frame.addEventListener('load', () => {
  const doc = frame.contentDocument;
  if (!doc) return;
  // Người duyệt bấm liên kết ngay trong khung: đồng bộ lại danh sách.
  const path = frame.contentWindow.location.pathname;
  const n = items.findIndex((i) => path.endsWith('/' + i.file));
  if (n >= 0 && n !== current) { current = n; history.replaceState(null, '', '#' + item().file); }
  if (items[n]?.bilingual) lang = path.endsWith('/vi/' + items[n].file) ? 'vi' : 'de';
  refresh();

  const style = doc.createElement('style');
  style.textContent = '.review,.consent{display:none!important}';
  doc.head.append(style);

  // Nhớ chữ gốc, rồi đắp lại những chỗ đã sửa lần trước.
  originals = new Map();
  const saved = read(editKey(), {});
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.nodeValue.trim();
    if (!text || node.parentElement.closest('script,style,.review')) continue;
    originals.set(node, node.nodeValue);
    if (saved[text] !== undefined) { node.nodeValue = saved[text]; mark(node, true); }
  }
  doc.addEventListener('input', () => {
    const edits = read(editKey(), {});
    for (const [node, before] of originals) {
      const changed = node.nodeValue !== before;
      if (changed) { edits[before.trim()] = node.isConnected ? node.nodeValue : ''; mark(node, true); }
      else if (edits[before.trim()] !== undefined) { delete edits[before.trim()]; mark(node, false); }
    }
    write(editKey(), edits);
    refresh();
  });
  doc.addEventListener('click', (e) => { if (editing) { e.preventDefault(); e.stopPropagation(); } }, true);
  doc.designMode = editing ? 'on' : 'off';
});

$('list').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(Number(b.dataset.n)); });
$('pick').addEventListener('change', (e) => show(Number(e.target.value)));
document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => { lang = b.dataset.lang; show(current); }));
document.querySelectorAll('[data-device]').forEach((b) => b.addEventListener('click', () => {
  document.querySelector('.stage').classList.toggle('mobile', b.dataset.device === 'mobile');
  document.querySelectorAll('[data-device]').forEach((x) => x.classList.toggle('on', x === b));
}));
$('edit').addEventListener('click', () => {
  editing = !editing;
  if (frame.contentDocument) frame.contentDocument.designMode = editing ? 'on' : 'off';
  refresh();
});
$('undo').addEventListener('click', () => {
  if (!confirm('Bỏ toàn bộ chữ đã sửa trên trang này?')) return;
  write(editKey(), {});
  show(current);
});
$('ok').addEventListener('change', (e) => { write('ok:' + item().file, e.target.checked); refresh(); });
$('note').addEventListener('input', (e) => { write('note:' + item().file, e.target.value); refresh(); });

function report() {
  const parts = items.map((it) => {
    const lines = [];
    const note = read('note:' + it.file, '').trim();
    if (note) lines.push('Góp ý: ' + note);
    for (const l of ['de', 'vi']) {
      for (const [before, after] of Object.entries(read(`edit:${it.file}:${l}`, {}))) {
        lines.push(`Sửa chữ (${l === 'de' ? 'Đức' : 'Việt'}): "${before}" → "${after.trim()}"`);
      }
    }
    if (read('ok:' + it.file, false)) lines.unshift('ĐÃ CHỐT');
    return lines.length ? `## ${it.name} (${it.file})\n${lines.join('\n')}` : '';
  }).filter(Boolean);
  return parts.length ? `GÓP Ý GIAO DIỆN blagroup.de\n\n${parts.join('\n\n')}` : 'Chưa có góp ý nào.';
}
$('export').addEventListener('click', () => {
  const out = $('out');
  out.hidden = false;
  out.value = report();
  out.select();
  navigator.clipboard?.writeText(out.value).then(() => { $('export').textContent = 'Đã chép ✔'; }).catch(() => {});
});
$('download').addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([report()], { type: 'text/plain;charset=utf-8' }));
  a.download = 'gop-y-blagroup.txt';
  a.click();
  URL.revokeObjectURL(a.href);
});

document.querySelector('[data-device="desktop"]').classList.add('on');
show(Math.max(0, items.findIndex((i) => '#' + i.file === location.hash)));
