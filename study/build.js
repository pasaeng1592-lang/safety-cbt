// 상세해설을 회차별 파일로 나눠요. 화면은 첫 화면에서 해설을 받지 않고, 문제를 풀 때 그 회차의 파일만 받아요.
//   node study/build.js          지금 파일들이 원본과 맞는지 확인해요
//   node study/build.js --write  study/<회차>.js를 다시 만들고 review.js와 index.html의 버전을 바꿔요
// 원본은 review-data.js(보기별 해설)와 review-extra.js(확인 문제, 보충, 관련 기출)예요.
// 2015-05-31과 그 전 회차는 review-data-2015-05-31.js에 이어서 쓰고 있어서 나누지 않아요. 그 파일만 고쳤다면 이 명령은 돌리지 않아도 돼요.
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const ROOT = path.join(__dirname, ".."), write = process.argv.includes("--write");
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const run = f => { const window = {}; vm.runInNewContext(read(f), { window }, { filename: f }); return window; };
const ver = text => crypto.createHash("sha1").update(text).digest("hex").slice(0, 10) + "-" + text.length;
const wrong = [], changed = [];

const rows = run("review-data.js").CBT_REASONS, extra = run("review-extra.js").CBT_REVIEW_EXTRA, grown = run("review-data-2015-05-31.js").CBT_REASONS;
let html = read("index.html"), code = read("review.js");
const at = html.indexOf("const ROUNDS = ") + 15, bank = JSON.parse(html.slice(at, html.indexOf("\n", at)).replace(/;\s*$/, ""));
const Review = vm.runInNewContext(code + ";Review", { window: {} }), Q = {};
for (const r of bank) for (const q of r.qs) Q[r.id + ":" + q.n] = q;

/* 원본 살펴보기: 없는 문항, 확인값이 다른 문항, 두 파일에 겹친 문항 */
for (const id of Object.keys(rows)) {
  if (!Q[id]) wrong.push(id + " 문제에 없는 번호예요");
  else if (rows[id][0] !== Review.sign(Q[id])) wrong.push(id + " 해설의 확인값이 지금 문제와 달라요");
  if (grown[id]) wrong.push(id + " 해설이 두 파일에 있어요");
}
for (const kind of ["check", "note", "related"]) for (const id of Object.keys(extra[kind])) if (!rows[id]) wrong.push(`${id} ${kind}만 있고 상세해설이 없어요`);

/* 회차별 파일 만들기 */
const packs = {}, files = {};
for (const r of bank) {
  const ids = r.qs.map(q => r.id + ":" + q.n).filter(id => rows[id]);
  if (!ids.length) continue;
  const more = ids.filter(id => extra.check[id] || extra.note[id] || extra.related[id]);
  const line = (id, x) => JSON.stringify(id) + ":" + JSON.stringify(x);
  files[r.id] = `// ${r.label} 상세해설이에요. node study/build.js --write 가 만든 파일이라 직접 고치지 않아요. 원본은 review-data.js와 review-extra.js예요.\n` +
    "Object.assign(window.CBT_REASONS,{\n" + ids.map(id => line(id, rows[id])).join(",\n") + "\n});\n" +
    "Object.assign(window.CBT_REVIEW_SUPPLEMENT,{\n" + more.map(id => line(id, { sign: rows[id][0], check: extra.check[id], related: extra.related[id], note: extra.note[id] })).join(",\n") + "\n});\n";
  packs[r.id] = ver(files[r.id]);
}
const put = (f, text) => { if (fs.existsSync(path.join(ROOT, f)) && read(f) === text) return; changed.push(f); if (write) fs.writeFileSync(path.join(ROOT, f), text); };
for (const id in files) put(`study/${id}.js`, files[id]);
for (const f of fs.readdirSync(__dirname)) if (/^\d{4}-\d\d-\d\d\.js$/.test(f) && !files[f.slice(0, -3)]) { changed.push("study/" + f + " (지움)"); if (write) fs.unlinkSync(path.join(__dirname, f)); }

/* 버전 적기 */
const swap = (text, find, to, what) => { if (!find.test(text)) throw new Error(what + "을(를) 적을 자리를 찾지 못했어요"); return text.replace(find, () => to); };
const source = ver(read("review-data.js"));
code = swap(code, /(?<=  const packs=\{\n)[\s\S]*?(?=  \};)/, Object.keys(packs).map(id => `    "${id}":"${packs[id]}"`).join(",\n") + "\n", "회차별 버전");
code = swap(code, /(?<=const made=\{"review-data\.js":")[^"]*/, source, "원본 버전");
html = swap(html, /(?<="\.\/review-data\.js\?v=)[^"]*/, source, "원본 버전");
html = swap(html, /(?<="\.\/review\.js\?v=)[^"]*/, ver(code), "review.js 버전");
put("review.js", code);
put("index.html", html);

const n = Object.keys(rows).length, old = Object.keys(grown).length, all = Object.keys(Q).length;
console.log(`회차별로 나눈 해설 ${Object.keys(packs).length}회차 ${n}문항 · review-data-2015-05-31.js ${old}문항 · 남은 문항 ${all - n - old} / 전체 ${all}`);
console.log(wrong.length ? `살펴볼 곳 ${wrong.length}\n` + wrong.slice(0, 30).join("\n") : "살펴볼 곳 없음");
console.log(!changed.length ? "회차별 파일이 원본과 맞아요" : write ? `다시 만든 파일 ${changed.length}: ${changed.join(", ")}` : `원본과 다른 파일 ${changed.length}: ${changed.join(", ")}\nnode study/build.js --write 로 다시 만들어 주세요`);
if (!write && changed.length) process.exitCode = 1;
