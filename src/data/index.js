import koordinatRaw from './koordinat_fmipa.geojson?raw'
import edgesRaw from './edges_fmipa.geojson?raw'
import poligonRaw from './gedung_fmipa.geojson?raw'
import tempatMentah from './tempat.json'
import { daftarGedung, dataRuangan } from './ruangan_unimed.js'
import { buildGraph } from '../lib/graph'
import { bangunIndeksTempat } from '../lib/places'
import { bentukPoligon, batasPeta } from '../lib/peta'
import { normalisasiKodeGedung, normalisasiSemua } from '../lib/rooms'

export const koordinat = JSON.parse(koordinatRaw)
export const edges = JSON.parse(edgesRaw)
export const poligon = JSON.parse(poligonRaw)

/**
 * Pemetaan eksplisit kodeGedung (ruangan_unimed.js) -> ID tempat kanonik (tempat.json).
 * Menjamin gedung yang namanya berbeda dengan marker peta (mis. 021 FBS Gedung S2 -> gedung-utama-fbs,
 * 190 Gedung Kuliah Bersama H. Anif -> gedung-kuliah-bersama-haji-anif) tetap tersinkronisasi presisi
 * tanpa tertimpa pencocokan heuristik.
 */
export const ALIAS_GEDUNG_KE_TEMPAT = {
  '001': 'syawal',
  '002': 'matematika',
  '003': 'kimia',
  '004': 'fisika',
  '005': 'biologi',
  '006': 'bilingual',
  '007': 'lab-kimia',
  '008': 'lab-fisika',
  '009': 'lab-matematika-fmipa',
  '010': 'lab-biologi-lama',
  '011': 'lab-biologi',
  '012': 'belajar-bersama',
  '017': 'gedung-praktek-teknik-gizi-ft',
  '019': 'gedung-pendidikan-teknik-bangunan-teknik',
  '020': 'gedung-seni-fbs',
  '021': 'gedung-utama-fbs',
  '022': 'gedung-bahasa-fbs',
  '026': 'gedung-26-fis',
  '027': 'gedung-27-fis',
  '028': 'gedung-28-fis',
  '031': 'gedung-31-fik',
  '032': 'gedung-32-fik',
  '033': 'gedung-33-fik',
  '035': 'gedung-feb-35',
  '036': 'gedung-feb-36',
  '037': 'gedung-fip-37',
  '038': 'gedung-fip-38',
  '039': 'gedung-fip-39',
  '076': 'gedung-praktikum-teknik-mesin-ft',
  '077': 'gedung-elektro-ft',
  '190': 'gedung-kuliah-bersama-haji-anif',
}

/**
 * Marker sayap/duplikat gedung yang berbagi data ruangan dari tempat induknya
 * pada tampilan pratinjau & detail tanpa menggandakan data ruangan di pencarian.
 */
export const TEMPAT_INDUK = {
  'gedung-seni-fbs-1': 'gedung-seni-fbs',
  'gedung-bahasa-fbs-1': 'gedung-bahasa-fbs',
}

// Helper: normalisasi nama fakultas (mis. "FIK" <-> "FIKK", "FE" <-> "FEB")
function normFakultas(fak) {
  const f = String(fak || '').toUpperCase().trim()
  if (f === 'FIK') return 'FIKK'
  if (f === 'FE') return 'FEB'
  return f
}

// Helper: ambil fakultas dari objek gedung ruangan_unimed.js (mendukung field fakultas maupun sheetName)
function ekstrakFakultasGedung(g) {
  if (g.fakultas) return normFakultas(g.fakultas)
  const sheet = String(g.sheetName || '').trim()
  if (/^\d{3}\b/.test(sheet)) return 'FMIPA'
  return normFakultas(sheet)
}

// Helper: ekstrak angka gedung dari nama tempat (mis. "Gedung FEB 36" -> "036", "Gedung 33 FIK" -> "033")
function ekstrakKodeAngka(nama) {
  const match = String(nama || '').match(/\b(\d{1,3})\b/)
  return match ? match[1].padStart(3, '0') : null
}

function bersihkanNamaGedung(nama) {
  return String(nama || '')
    .toLowerCase()
    .replace(/\./g, ' ')
    .replace(/\b(gedung|fmipa|ft|fik|fikk|fbs|fis|fe|feb|fip|fk|unimed)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function hitungTotalLantai(g) {
  const daftar = Array.isArray(g.daftarLantai) ? g.daftarLantai.map(Number).filter(Number.isFinite) : []
  return Math.max(Number(g.totalLantai) || 1, ...daftar, 1)
}

// Kumpulkan kode gedung yang sudah diklaim secara eksplisit agar tidak dibajak pencocokan heuristik
const kodeSudahDipakai = new Set(Object.keys(ALIAS_GEDUNG_KE_TEMPAT))
for (const t of tempatMentah) {
  for (const g of t.gedung || []) {
    const kode = normalisasiKodeGedung(g.kode)
    if (kode) kodeSudahDipakai.add(kode)
  }
}

const tempatByAliasGedung = new Map()
for (const g of daftarGedung) {
  const kodeG = normalisasiKodeGedung(g.kodeGedung ?? g.kode ?? '')
  const targetId = ALIAS_GEDUNG_KE_TEMPAT[kodeG]
  if (!targetId) continue
  if (!tempatByAliasGedung.has(targetId)) tempatByAliasGedung.set(targetId, [])
  tempatByAliasGedung.get(targetId).push({
    kode: kodeG,
    lantai: hitungTotalLantai(g),
  })
}

// Sambungkan gedung dari ruangan_unimed.js ke titik lokasi di tempat.json (tanpa perlu poligon)
const tempat = tempatMentah.map((t) => {
  const tempatInduk = TEMPAT_INDUK[t.id] || undefined
  const tambahanInduk = tempatInduk ? { tempatInduk } : {}

  if (Array.isArray(t.gedung) && t.gedung.length > 0) {
    return { ...t, ...tambahanInduk }
  }

  const dariAlias = tempatByAliasGedung.get(t.id)
  if (dariAlias && dariAlias.length > 0) {
    return { ...t, ...tambahanInduk, gedung: dariAlias }
  }

  // Jangan pernah cocokkan fasilitas umum / taman / gerbang secara heuristik ke gedung berkode
  const fakTarget = normFakultas(t.fakultas)
  if (!fakTarget || fakTarget === 'FASILITAS UMUM' || fakTarget === 'REKTORAT' || t.kelompok === 'umum' || t.kelompok === 'taman') {
    return { ...t, ...tambahanInduk }
  }

  const bersihTarget = bersihkanNamaGedung(t.nama)
  const kodeDariNama = ekstrakKodeAngka(t.nama)

  const cocok = daftarGedung.filter((g) => {
    const kodeG = normalisasiKodeGedung(g.kodeGedung ?? g.kode ?? '')
    if (!kodeG || kodeSudahDipakai.has(kodeG)) return false

    const fakG = ekstrakFakultasGedung(g)
    if (!fakG || fakTarget !== fakG) return false

    // 1. Cocokkan lewat angka gedung + fakultas yang sama (mis. "Gedung 33 FIK" -> kode "033" FIKK)
    if (kodeDariNama && kodeG === kodeDariNama) {
      return true
    }

    // 2. Cocokkan lewat kesamaan nama gedung yang sudah dibersihkan
    const bersihG = bersihkanNamaGedung(g.namaGedung ?? g.nama ?? '')
    return bersihTarget.length >= 4 && bersihG === bersihTarget
  })

  return {
    ...t,
    ...tambahanInduk,
    gedung: cocok.map((g) => ({
      kode: normalisasiKodeGedung(g.kodeGedung ?? g.kode),
      lantai: hitungTotalLantai(g),
    })),
  }
})

const fakultasByKodeGedung = new Map()
for (const t of tempat) {
  for (const g of t.gedung || []) {
    const kode = normalisasiKodeGedung(g.kode)
    if (kode && t.fakultas && !fakultasByKodeGedung.has(kode)) {
      fakultasByKodeGedung.set(kode, t.fakultas)
    }
  }
}
for (const g of daftarGedung) {
  const kode = normalisasiKodeGedung(g.kodeGedung ?? g.kode ?? '')
  const fak = ekstrakFakultasGedung(g)
  if (kode && fak && !fakultasByKodeGedung.has(kode)) {
    fakultasByKodeGedung.set(kode, fak)
  }
}

// Petakan field ruangan_unimed.js ke skema yang dibaca normalisasiRuangan() di rooms.js
const ruanganMentah = dataRuangan.map((r) => {
  const kodeGedung = normalisasiKodeGedung(r.kodeGedung ?? r.gedung_id ?? '')
  const fakultas = r.fakultas || fakultasByKodeGedung.get(kodeGedung) || ''
  return {
    ...r,
    kodeGedung,
    fakultas,
    kode: r.kodeRuangan ?? r.kode ?? '',
    nama: r.namaRuangan ?? r.nama ?? '',
    nomor: r.ruangan ?? r.nomor ?? '',
    alias: r.alias ?? [r.namaGedung, fakultas].filter(Boolean).join(' '),
    status: 'resmi',
  }
})

export const graphData = buildGraph(koordinat, edges)
export const indeks = bangunIndeksTempat(tempat, graphData.pointsById)
export const bentuk = bentukPoligon(poligon, tempat)
export const batas = batasPeta(bentuk, graphData.pointsById)
export const ruanganLokal = normalisasiSemua(ruanganMentah, tempat)

export { tempat, ruanganMentah }