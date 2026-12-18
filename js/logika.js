// Aturan verifikasi, sama dengan bagian 6 di notebook.
const BATAS = { jarak: 0.02, iou: 0.8 }

function iou(a, b) {
  const lebar = Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0]))
  const tinggi = Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]))
  const luas = (k) => (k[2] - k[0]) * (k[3] - k[1])
  return (lebar * tinggi) / (luas(a) + luas(b) - lebar * tinggi)
}

const tengah = (k) => (k[0] + k[2]) / 2

function bacaJawaban(teks) {
  const arah = new Set(teks.toLowerCase().match(/left|right/g))
  return arah.size === 1 ? [...arah][0] : null
}

function periksa(d, batas = BATAS) {
  const qwen = bacaJawaban(d.qwen)
  const r = { qwen, bukti: null, jarak: null, iou: null, alasan: '' }
  if (!d.s || !d.o) r.alasan = `Objek "${!d.s ? d.subjek : d.objek}" tidak terdeteksi.`
  else {
    r.iou = iou(d.s, d.o)
    r.jarak = (tengah(d.s) - tengah(d.o)) / d.w
    if (r.iou > batas.iou) r.alasan = 'Kedua kotak hampir sama, kemungkinan menunjuk objek yang sama.'
    else if (Math.abs(r.jarak) < batas.jarak) r.alasan = 'Titik tengah kedua objek terlalu berdekatan.'
    else r.bukti = r.jarak < 0 ? 'left' : 'right'
  }
  r.keputusan = !qwen || !r.bukti ? 'ABSTAIN' : qwen === r.bukti ? 'ACCEPT' : 'CORRECT'
  r.akhir = r.keputusan === 'ABSTAIN' ? null : r.bukti
  r.qwenBenar = qwen === d.asli
  // Saat ABSTAIN, sistem memakai jawaban asli Qwen.
  r.sistemBenar = (r.akhir ?? qwen) === d.asli
  r.kotakTepat = !!d.s && !!d.o && iou(d.s, d.sGqa) >= 0.5 && iou(d.o, d.oGqa) >= 0.5
  return r
}

function rekap(data, batas = BATAS) {
  const h = data.map((d) => periksa(d, batas))
  const n = (f) => h.filter(f).length
  const jawab = (r) => r.keputusan !== 'ABSTAIN'
  const kotak = data.flatMap((d) => [[d.s, d.sGqa], [d.o, d.oGqa]]).filter(([k]) => k)
  return {
    total: h.length,
    qwen: n((r) => r.qwenBenar),
    sistem: n((r) => r.sistemBenar),
    terjawab: n(jawab),
    qwenTerjawab: n((r) => jawab(r) && r.qwenBenar),
    sistemTerjawab: n((r) => jawab(r) && r.sistemBenar),
    accept: n((r) => r.keputusan === 'ACCEPT'),
    correct: n((r) => r.keputusan === 'CORRECT'),
    abstain: n((r) => r.keputusan === 'ABSTAIN'),
    membantu: n((r) => r.keputusan === 'CORRECT' && r.sistemBenar),
    merusak: n((r) => r.keputusan === 'CORRECT' && !r.sistemBenar),
    terimaSalah: n((r) => r.keputusan === 'ACCEPT' && !r.sistemBenar),
    abstainBenar: n((r) => r.keputusan === 'ABSTAIN' && r.qwenBenar),
    tepatBenar: n((r) => jawab(r) && r.kotakTepat && r.sistemBenar),
    tepatSalah: n((r) => jawab(r) && r.kotakTepat && !r.sistemBenar),
    melesetBenar: n((r) => jawab(r) && !r.kotakTepat && r.sistemBenar),
    melesetSalah: n((r) => jawab(r) && !r.kotakTepat && !r.sistemBenar),
    arah: Object.fromEntries(['left', 'right'].map((a) => {
      const r = h.filter((_, i) => data[i].asli === a)
      return [a, { n: r.length, qwen: r.filter((x) => x.qwenBenar).length, sistem: r.filter((x) => x.sistemBenar).length }]
    })),
    kotak: kotak.length,
    kotakTepat: kotak.filter(([k, g]) => iou(k, g) >= 0.5).length,
  }
}
