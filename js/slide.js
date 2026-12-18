// 14 slide, isi dan urutannya sama dengan file PowerPoint. Angka hasil diambil dari data.js.
const pct = (n, t) => (100 * n / t).toFixed(1) + '%'
const kata = (...k) => `<p class="kunci"><b>Keywords:</b> ${k.join(' • ')}</p>`
const daftar = (...b) => `<ul>${b.map((x) => `<li>${x}</li>`).join('')}</ul>`
const kotakAngka = (warna, angka, teks) => `<div class="kartu ${warna}"><b>${angka}</b>${teks}</div>`
const tabel = (kepala, baris) => `<table><thead><tr>${kepala.map((k) => `<th>${k}</th>`).join('')}</tr></thead><tbody>${baris.map((b) => `<tr>${b.map((s) => `<td>${s}</td>`).join('')}</tr>`).join('')}</tbody></table>`
const ab = R.accept, co = R.correct, as = R.abstain, jwb = R.terjawab
const gain = (100 * (R.sistem - R.qwen) / R.total).toFixed(1)

const SLIDE = [
  ['Checking Left–Right Answers of a Vision-Language Model', `<p class="sub">Can object positions from a detector make Qwen2.5-VL answers more accurate?</p>
    <p>Computer Vision Final Project | Dina Al Fatihah Nur Fauziah | NIM 251012000067</p>`, 'plum'],
  ['The problem', kata('VLM', 'spatial relation', 'left / right', 'fact-checking') + `<div class="lebar">${daftar(
    'Vision-Language Models (VLMs) can answer questions about an image.',
    'But their answers about position (left or right) are not always correct.',
    'Position can be measured from the image with an object detector.',
    'Idea: use the detector as a fact-checker for the VLM.')}
    <div>${kotakAngka('oranye', pct(R.qwen, R.total), 'Accuracy of Qwen2.5-VL-3B on 100 left/right questions')}<p class="kecil">Can we do better by checking the answer?</p></div></div>`],
  ['Key terms in simple words', tabel(['Term', 'Simple meaning'], [
    ['VLM', 'AI that reads an image and answers in text'],
    ['GQA', 'Dataset of questions about images, with object boxes'],
    ['Bounding box', 'Rectangle drawn around an object'],
    ['Grounding DINO', 'Detector that finds objects from their names'],
    ['IoU', 'How much two boxes overlap (0 = none, 1 = same)'],
    ['Accuracy', 'Share of answers that are correct'],
    ['Coverage', 'Share of questions the system answers'],
    ['ACCEPT / CORRECT / ABSTAIN', 'Keep the answer / replace it / make no decision']])],
  ['Our idea in 3 steps', kata('Qwen2.5-VL', 'Grounding DINO', 'ACCEPT', 'CORRECT', 'ABSTAIN') + `<ol class="tiga">
    <li><h3>Ask Qwen</h3>Qwen2.5-VL-3B answers the question with one word: left or right.</li>
    <li><h3>Find the objects</h3>Grounding DINO finds both objects. We compare the centers of their boxes.</li>
    <li><h3>Decide</h3>If the two results agree, accept. If not, correct. If unsure, abstain.</li></ol>`],
  ['Data: the GQA dataset', kata('GQA', 'scene graph', 'validation balanced') + `<div class="lebar"><div>${grafikJenis(['Relation', 'Attribute', 'Object', 'Category', 'Global'], 'en-US')}</div>
    <div>${kotakAngka('plumk', '132,062', 'questions')}${kotakAngka('pink', '10,696', 'images')}</div></div>${daftar(
    'We keep only questions like “Is the X to the left or to the right of the Y?”',
    '1,212 questions match. We choose 100: 50 “left” and 50 “right”, one per image.')}`],
  ['Sample questions', kata('bounding box', 'subject', 'object', 'ground truth') + daftar(
    'Red box = subject (X). Blue box = object (Y). The correct answer is shown below each image.',
    'Questions that need extra reasoning (for example “the man wearing trousers”) are not used.')
    + `<div class="galeri empat">${DATA.slice(0, 4).map((d) => `<div>${foto(d, { s: d.sGqa, o: d.oGqa })}<b>Answer: ${d.asli}</b></div>`).join('')}</div>`],
  ['How the system decides', kata('box center', 'IoU', 'threshold', 'evidence') + tabel(['Status', 'What it means', 'Decision'], [
    ['SUPPORTED', 'Object positions agree with Qwen', '<mark class="ACCEPT">ACCEPT</mark>'],
    ['NOT_SUPPORTED', 'Object positions disagree with Qwen', '<mark class="CORRECT">CORRECT</mark>'],
    ['INSUFFICIENT_EVIDENCE', 'Not enough proof', '<mark class="ABSTAIN">ABSTAIN</mark>']])
    + '<h3>Not enough proof when:</h3>' + daftar('an object is not detected,', 'the two boxes are almost the same (IoU above 0.80),', 'the box centers are closer than 2% of the image width.')],
  ['Main result', kata('accuracy', 'coverage', 'baseline') + `<div class="lebar"><div><h3>Accuracy</h3>${[
    ['Qwen only', R.qwen, R.total], ['Qwen, answered only', R.qwenTerjawab, jwb], ['System, answered only', R.sistemTerjawab, jwb, 1], ['System, all data', R.sistem, R.total, 1]]
    .map(([n, a, t, s]) => batang(n, a, t, s, pct(a, t))).join('')}</div>
    <div>${kotakAngka('pink', `+${gain} pts`, `${pct(R.qwen, R.total)} → ${pct(R.sistem, R.total)} (all ${R.total} questions)`)}${kotakAngka('mauve', as, `questions abstained (${Math.round(100 * jwb / R.total)}% coverage)`)}
    <p class="kecil">The gain is only ${R.sistem - R.qwen} questions, too small to prove an improvement.</p></div></div>`],
  ['Charts from the experiment', kata('accuracy', 'decisions', 'comparison') + tumpuk + daftar(
    `Accuracy is close for all methods (${pct(R.qwen, R.total)} to ${pct(R.sistemTerjawab, jwb)}).`,
    `Most decisions are ACCEPT (${ab}). Only ${co} answers were corrected.`)],
  ['What did the check change?', kata('correction', 'net gain', 'abstain') + `<div class="enam">${
    kotakAngka('pink', R.membantu, 'Corrected: wrong → right')}${kotakAngka('oranye', R.merusak, 'Corrected: right → wrong')}${kotakAngka('plumk', ab - R.terimaSalah, 'Accepted and correct')}${
    kotakAngka('oranye', R.terimaSalah, 'Accepted but wrong')}${kotakAngka('mauve', R.abstainBenar, 'Abstained, Qwen was right')}${kotakAngka('mauve', as - R.abstainBenar, 'Abstained, Qwen was wrong')}</div>
    <p>Net gain from correction: ${R.membantu} − ${R.merusak} = ${R.membantu - R.merusak} questions. Most abstained questions were already answered correctly by Qwen.</p>`],
  ['Detector quality decides the result', kata('detection quality', 'IoU ≥ 0.5', 'left bias') + `<div class="dua"><div>${
    kotakAngka('plumk', `${R.kotakTepat} / ${R.kotak}`, `boxes are correct (IoU ≥ 0.5): ${pct(R.kotakTepat, R.kotak)}`)}${
    tabel(['Both boxes correct?', 'System wrong', 'System right'], [['No', R.melesetSalah, R.melesetBenar], ['Yes', R.tepatSalah, R.tepatBenar]])}</div>${daftar(
    `When both boxes are correct, the system is right ${R.tepatBenar} out of ${R.tepatBenar + R.tepatSalah} times.`,
    `All ${R.melesetSalah} mistakes happen when at least one box is wrong.`,
    `Qwen favors “left” (${Math.round(100 * R.arah.left.qwen / R.arah.left.n)}% correct vs ${Math.round(100 * R.arah.right.qwen / R.arah.right.n)}% for “right”). The system balances both at ${Math.round(100 * R.arah.left.sistem / R.arah.left.n)}%.`)}</div>`],
  ['Examples of each decision', kata('ACCEPT', 'CORRECT', 'ABSTAIN') + `<div class="galeri tigak">${[
    [CONTOH.ACCEPT, 'ACCEPT', 'Qwen and the boxes agree, so the answer is kept.'],
    [CONTOH.CORRECT, 'CORRECT', 'Qwen said “left”, the boxes show “right”. The correction was right.'],
    [CONTOH.ABSTAIN, 'ABSTAIN', 'The two boxes almost overlap, so there is no reliable position.']]
    .map(([d, k, t]) => `<div>${foto(d)}<mark class="${k}">${k}</mark><br>${t}</div>`).join('')}</div>`],
  ['Limitations and next steps', kata('limitations', 'better detector', 'more data') + `<div class="dua"><div><h3 class="to">Limitations</h3>${daftar(
    'Only left and right are tested. Relations like “behind” need depth.', 'Results depend on how well Grounding DINO finds objects.', 'Only 100 questions.', 'Thresholds were set once and not tuned.')}</div>
    <div><h3 class="tp">Next steps</h3>${daftar('Use a more accurate detector.', 'Test with more data and other VLMs.', 'Correct only when detection scores are high.', 'Tune thresholds on separate validation data.')}</div></div>`],
  ['Conclusion', `<div class="simpul"><div><h3>${pct(R.qwen, R.total)} → ${pct(R.sistem, R.total)}</h3>Verification gave a small gain of ${R.sistem - R.qwen} points on ${R.total} questions. It is too small to call a real improvement.</div>
    <div><h3>Detector quality matters most</h3>With two correct boxes the system was always right. Mistakes came from wrong boxes.</div>
    <div><h3>Useful, but limited</h3>Box positions can check a VLM, but the benefit depends on the detector.</div></div>
    <p><a class="tombol" href="#demo">Open demo</a></p>`, 'plum'],
]

let no = 0
const dek = $('dek')
function tampilSlide(n) {
  no = Math.max(0, Math.min(SLIDE.length - 1, n))
  const [judul, isi, kelas = ''] = SLIDE[no]
  $('slide').innerHTML = `<h2>${judul}</h2><div>${isi}</div>`
  $('slide').className = kelas
  $('slide').scrollTop = 0
  $('nomor').textContent = `${no + 1} / ${SLIDE.length}`
}
const layarPenuh = () => document.fullscreenElement ? document.exitFullscreen() : dek.requestFullscreen()
$('mulai').onclick = () => { dek.showModal(); tampilSlide(no) }
$('sMaju').onclick = () => tampilSlide(no + 1)
$('sMundur').onclick = () => tampilSlide(no - 1)
$('sPenuh').onclick = layarPenuh
$('sTutup').onclick = () => dek.close()
dek.addEventListener('close', () => { if (document.fullscreenElement) document.exitFullscreen() })
$('slide').addEventListener('click', (e) => { if (e.target.matches('a')) dek.close() })
const TOMBOL = {
  ArrowRight: () => tampilSlide(no + 1), PageDown: () => tampilSlide(no + 1), ' ': () => tampilSlide(no + 1),
  ArrowLeft: () => tampilSlide(no - 1), PageUp: () => tampilSlide(no - 1),
  Home: () => tampilSlide(0), End: () => tampilSlide(SLIDE.length - 1), f: layarPenuh,
}
dek.addEventListener('keydown', (e) => {
  if (!TOMBOL[e.key] || (e.key === ' ' && e.target.closest('button, a'))) return
  e.preventDefault()
  TOMBOL[e.key]()
})
