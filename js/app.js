const $ = (id) => document.getElementById(id)
const persen = (n, t) => (100 * n / t).toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%'
const desimal = (v) => v.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const ARAH = { left: 'kiri', right: 'kanan' }
const MERAH = '#d8342b', BIRU = '#1c55d1'
const R = rekap(DATA)

// ---------- Gambar dengan kotak ----------
function kotakSvg(k, nama, warna, d) {
  if (!k) return ''
  const [x1, y1, x2, y2] = k
  const lebar = Math.min(nama.length * 8 + 12, d.w)
  const x = Math.min(x1, d.w - lebar)
  const y = Math.max(y1 - 20, 0)
  return `<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" fill="none" stroke="${warna}" stroke-width="4"/>
    <rect x="${x}" y="${y}" width="${lebar}" height="20" fill="${warna}"/><text x="${x + 6}" y="${y + 15}">${nama}</text>`
}
function garisTengah(k, warna, d) {
  const x = tengah(k)
  return `<path d="M${x} 0V${d.h}" stroke="#fff" stroke-width="5"/><path d="M${x} 0V${d.h}" stroke="${warna}" stroke-width="2.5"/>
    <circle cx="${x}" cy="${(k[1] + k[3]) / 2}" r="7" fill="${warna}" stroke="#fff" stroke-width="3"/>`
}
function foto(d, { s = d.s, o = d.o, garis = false } = {}) {
  return `<svg class="kotak" viewBox="0 0 ${d.w} ${d.h}" role="img" aria-label="Gambar untuk pertanyaan: ${d.tanya}">
    <image href="img/${d.id}.jpg" width="${d.w}" height="${d.h}"/>
    ${garis && s && o ? garisTengah(s, MERAH, d) + garisTengah(o, BIRU, d) : ''}
    ${kotakSvg(s, d.subjek, MERAH, d)}${kotakSvg(o, d.objek, BIRU, d)}</svg>`
}

// ---------- Hasil uji ----------
const batang = (nama, n, t, sistem, label = persen(n, t)) =>
  `<div class="bar"><span>${nama}</span><i class="${sistem ? 's' : ''}" style="width:${100 * n / t}%"></i><b>${label}</b></div>`
const JENIS = [61634, 42201, 15564, 8616, 4047]
const grafikJenis = (nama, bahasa) => JENIS.map((n, i) => batang(nama[i], n, JENIS[0], true, n.toLocaleString(bahasa))).join('')
const tumpuk = `<div class="tumpuk">${['ACCEPT', 'CORRECT', 'ABSTAIN'].map((k) => {
  const n = R[k.toLowerCase()]
  return `<span class="${k}" style="flex:${n} 1 84px"><b>${n}</b>${k}</span>`
}).join('')}</div>`
const kartuAngka = (warna, angka, teks) => `<div class="kartu ${warna}"><b>${angka}</b>${teks}</div>`
const bulat = (n, t) => Math.round(100 * n / t) + '%'
const selisih = R.sistem - R.qwen

$('angkaQwen').textContent = persen(R.qwen, R.total)
$('jenis').innerHTML = grafikJenis(['Relasi', 'Atribut', 'Objek', 'Kategori', 'Global'], 'id-ID')
$('akurasi').innerHTML = batang('Qwen saja', R.qwen, R.total) + batang('Qwen, data terjawab', R.qwenTerjawab, R.terjawab)
  + batang('Sistem, data terjawab', R.sistemTerjawab, R.terjawab, true) + batang('Sistem, semua data', R.sistem, R.total, true)
$('kartuUtama').innerHTML = kartuAngka('pink', `${selisih >= 0 ? '+' : ''}${(100 * selisih / R.total).toLocaleString('id-ID', { minimumFractionDigits: 1 })} poin`, `${persen(R.qwen, R.total)} → ${persen(R.sistem, R.total)} (semua ${R.total} pertanyaan)`)
  + kartuAngka('mauve', R.abstain, `pertanyaan abstain (cakupan ${bulat(R.terjawab, R.total)})`)
  + `<p class="kecil">Kenaikannya hanya ${selisih} pertanyaan, terlalu kecil untuk membuktikan adanya peningkatan. Pada "semua data", pertanyaan abstain memakai jawaban asli Qwen.</p>`
$('keputusan').innerHTML = tumpuk
$('perubahan').innerHTML = kartuAngka('pink', R.membantu, 'Dikoreksi: salah → benar') + kartuAngka('oranye', R.merusak, 'Dikoreksi: benar → salah')
  + kartuAngka('plumk', R.accept - R.terimaSalah, 'Diterima dan benar') + kartuAngka('oranye', R.terimaSalah, 'Diterima tetapi salah')
  + kartuAngka('mauve', R.abstainBenar, 'Abstain, Qwen benar') + kartuAngka('mauve', R.abstain - R.abstainBenar, 'Abstain, Qwen salah')
$('ketPerubahan').textContent = `Selisih bersih dari koreksi: ${R.membantu} − ${R.merusak} = ${R.membantu - R.merusak} pertanyaan. Sebagian besar pertanyaan yang abstain sebenarnya sudah dijawab benar oleh Qwen.`
$('kartuKotak').innerHTML = `<b>${R.kotakTepat} / ${R.kotak}</b>kotak tepat (IoU ≥ 0,5): ${persen(R.kotakTepat, R.kotak)}`
$('tabelDeteksi').innerHTML = `<table><thead><tr><th>Kedua kotak tepat?</th><th>Sistem salah</th><th>Sistem benar</th></tr></thead><tbody>
  <tr><td>Tidak</td><td>${R.melesetSalah}</td><td>${R.melesetBenar}</td></tr>
  <tr><td>Ya</td><td>${R.tepatSalah}</td><td>${R.tepatBenar}</td></tr></tbody></table>`
$('temuanDeteksi').innerHTML = `<li>Saat kedua kotak tepat, sistem benar ${R.tepatBenar} dari ${R.tepatBenar + R.tepatSalah} kali.</li>
  <li>Dari ${R.tepatSalah + R.melesetSalah} kesalahan, ${R.melesetSalah} terjadi ketika setidaknya satu kotak meleset.</li>
  <li>Qwen cenderung memilih "left": benar ${bulat(R.arah.left.qwen, R.arah.left.n)} pada "left" dan ${bulat(R.arah.right.qwen, R.arah.right.n)} pada "right". Pada sistem, keduanya menjadi ${bulat(R.arah.left.sistem, R.arah.left.n)} dan ${bulat(R.arah.right.sistem, R.arah.right.n)}.</li>`
$('kesimpulan').innerHTML = `<div><h3>${persen(R.qwen, R.total)} → ${persen(R.sistem, R.total)}</h3>Verifikasi hanya menaikkan akurasi ${selisih} poin pada ${R.total} pertanyaan. Ini terlalu kecil untuk disebut peningkatan yang nyata.</div>
  <div><h3>Kualitas detektor paling menentukan</h3>Dengan dua kotak yang tepat, sistem benar ${R.tepatBenar} dari ${R.tepatBenar + R.tepatSalah} kali. Kesalahan berasal dari kotak yang meleset.</div>
  <div><h3>Berguna, tetapi terbatas</h3>Posisi kotak dapat dipakai untuk memeriksa VLM, tetapi manfaatnya bergantung pada detektor.</div>`

// ---------- Galeri ----------
const koreksiSalah = DATA.filter((d) => { const r = periksa(d); return r.keputusan === 'CORRECT' && !r.sistemBenar })
const BUS = DATA.find((d) => d.id === '2355636')
const CONTOH = {
  ACCEPT: DATA.find((d) => { const r = periksa(d); return r.keputusan === 'ACCEPT' && r.sistemBenar && r.kotakTepat }),
  CORRECT: BUS,
  ABSTAIN: DATA.find((d) => d.s && d.o && iou(d.s, d.o) > BATAS.iou),
}
const kartu = (d, svg, teks) => `<button type="button" data-i="${DATA.indexOf(d)}">${svg}${teks}</button>`
$('fotoHero').innerHTML = foto(BUS) + `<figcaption>${BUS.tanya} Qwen menjawab <b>${BUS.qwen}</b>, jawaban yang benar <b>${BUS.asli}</b>.</figcaption>`
$('contohData').innerHTML = DATA.slice(0, 4).map((d) => kartu(d, foto(d, { s: d.sGqa, o: d.oGqa }), `${d.tanya}<br><b>Jawaban: ${d.asli}</b>`)).join('')
$('contohKeputusan').innerHTML = [
  ['ACCEPT', 'Jawaban Qwen dan posisi kotak sama, jadi jawaban dipertahankan.'],
  ['CORRECT', 'Qwen menjawab "left", posisi kotak menunjukkan "right". Koreksinya benar.'],
  ['ABSTAIN', 'Kedua kotak hampir bertumpuk, jadi posisinya tidak bisa dipastikan.'],
].map(([k, t]) => kartu(CONTOH[k], foto(CONTOH[k]), `<mark class="${k}">${k}</mark><br>${t}`)).join('')
$('contohRusak').innerHTML = koreksiSalah.map((d) => kartu(d, foto(d), `${d.tanya}<br><b>Benar: ${d.asli}. Sistem: ${periksa(d).akhir}.</b>`)).join('')

// ---------- Demo ----------
let aktif = DATA.indexOf(BUS), tahap = 0
function langkahDemo(d) {
  const r = periksa(d)
  const hitung = r.jarak === null ? '' : `Titik tengah <span class="L">${d.subjek}</span> ${tengah(d.s).toFixed(0)} px, <span class="B">${d.objek}</span> ${tengah(d.o).toFixed(0)} px. Jarak relatif ${desimal(r.jarak)}, IoU ${desimal(r.iou)}. `
  const ket = {
    ACCEPT: 'Bukti sesuai dengan jawaban Qwen, jadi jawaban diterima.',
    CORRECT: `Bukti berlawanan, jadi jawaban diganti menjadi ${r.akhir}.`,
    ABSTAIN: 'Bukti tidak cukup, jadi sistem tidak mengambil keputusan.',
  }[r.keputusan]
  return [
    ['Jawaban Qwen', `Qwen menjawab "${d.qwen}"${r.qwen ? `, artinya ${d.subjek} di ${ARAH[r.qwen]} ${d.objek}` : ''}.`],
    ['Deteksi objek', d.s && d.o ? `Kotak untuk <span class="L">${d.subjek}</span> dan <span class="B">${d.objek}</span> ditemukan.` : r.alasan],
    ['Bandingkan posisi', hitung + (r.bukti ? `Subjek berada di ${ARAH[r.bukti]}.` : r.alasan)],
    ['Keputusan', `<mark class="${r.keputusan}">${r.keputusan}</mark> ${ket}`],
    ['Jawaban GQA', `Jawaban yang benar: <strong>${d.asli}</strong>. Qwen ${r.qwenBenar ? 'benar' : 'salah'}, ${r.akhir ? `sistem ${r.sistemBenar ? 'benar' : 'salah'}` : 'sistem abstain'}.${r.kotakTepat ? '' : ' Deteksi pada gambar ini tidak sepenuhnya tepat.'}`],
  ]
}
function tampilDemo() {
  const d = DATA[aktif], semua = langkahDemo(d)
  $('foto').innerHTML = foto(d, { s: tahap > 1 ? d.s : null, o: tahap > 1 ? d.o : null, garis: tahap > 2 })
  $('tanya').textContent = d.tanya
  $('langkah').innerHTML = semua.slice(0, tahap).map(([j, t]) => `<li><b>${j}</b>${t}</li>`).join('') || '<li>Coba jawab sendiri dulu, lalu klik Tahap berikutnya.</li>'
  $('mundur').disabled = tahap === 0
  $('maju').disabled = tahap === semua.length
  for (const b of $('pilihan').children) b.setAttribute('aria-pressed', +b.dataset.i === aktif)
}
function tampilPilihan() {
  const keputusan = $('fKeputusan').value, benar = $('fBenar').value
  const cocok = DATA.filter((d) => {
    const r = periksa(d)
    return (!keputusan || r.keputusan === keputusan) && (!benar || r.sistemBenar === (benar === '1'))
  })
  $('jumlah').textContent = `${cocok.length} gambar`
  $('pilihan').innerHTML = cocok.map((d) => `<button type="button" class="${periksa(d).keputusan}" data-i="${DATA.indexOf(d)}"><img src="img/${d.id}.jpg" alt="" loading="lazy"><span>${d.subjek} / ${d.objek}</span></button>`).join('')
  tampilDemo()
}
$('maju').onclick = () => { tahap++; tampilDemo() }
$('mundur').onclick = () => { tahap--; tampilDemo() }
$('fKeputusan').onchange = $('fBenar').onchange = tampilPilihan
document.querySelector('main').addEventListener('click', (e) => {
  const b = e.target.closest('[data-i]')
  if (!b) return
  aktif = +b.dataset.i
  tahap = b.closest('#demo') ? 0 : 5
  tampilDemo()
  if (location.hash === '#demo') $('demo').scrollIntoView()
  else location.hash = '#demo'
})

function tampilBatas() {
  const b = { jarak: +$('bJarak').value, iou: +$('bIou').value }, r = rekap(DATA, b)
  $('oJarak').textContent = desimal(b.jarak)
  $('oIou').textContent = desimal(b.iou)
  $('hasilBatas').innerHTML = `Akurasi semua data <b>${persen(r.sistem, r.total)}</b>. ACCEPT ${r.accept}, CORRECT ${r.correct} (${r.membantu} membantu, ${r.merusak} merusak), ABSTAIN ${r.abstain}.`
}
function resetBatas() { $('bJarak').value = BATAS.jarak; $('bIou').value = BATAS.iou; tampilBatas() }
$('bJarak').oninput = $('bIou').oninput = tampilBatas
$('reset').onclick = resetBatas

// ---------- Menu ----------
const HALAMAN = [...document.querySelectorAll('main > section')]
function buka() {
  const id = HALAMAN.some((s) => '#' + s.id === location.hash) ? location.hash : '#home'
  for (const s of HALAMAN) s.hidden = '#' + s.id !== id
  for (const a of document.querySelectorAll('nav a')) a.toggleAttribute('aria-current', a.getAttribute('href') === id)
  scrollTo(0, 0)
}
addEventListener('hashchange', buka)

resetBatas()
tampilPilihan()
buka()
