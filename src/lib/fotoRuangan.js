/**
 * Modul auto-discovery foto ruangan Unimed.
 * Memindai otomatis seluruh berkas .webp di dalam folder foto-ruangan setiap fakultas
 * dan memetakannya ke kode ruangan tanpa perlu konfigurasi manual.
 */

import { dataRuangan } from '../data/ruangan_unimed.js'

const fotoRuanganModules = import.meta.glob('../assets/**/foto-ruangan/**/*.webp', {
  eager: true,
  import: 'default',
})

/** Normalisasi kode ruangan maupun nama berkas (spasi tunggal, trim, huruf kecil). */
export function normalisasiKodeFoto(kode) {
  if (typeof kode !== 'string' && typeof kode !== 'number') return ''
  return String(kode)
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
}

const KODE_RUANGAN_DIKETAHUI = new Set(
  dataRuangan
    .map((r) => normalisasiKodeFoto(r.kodeRuangan ?? r.kode ?? ''))
    .filter(Boolean)
)

const POLA_KODE_RUANGAN_UMUM = /^\d{3}\.\d+\.\d+[a-z0-9 -]*$/

function apakahKodeRuanganValid(kodeNormal, kodeDiketahui) {
  return kodeDiketahui.has(kodeNormal) || POLA_KODE_RUANGAN_UMUM.test(kodeNormal)
}

function ekstrakNamaBerkas(path) {
  const segmenAkhir = String(path ?? '').split(/[\\/]/).pop() || ''
  return normalisasiKodeFoto(segmenAkhir.replace(/\.webp$/i, ''))
}

/**
 * Bangun indeks peta `kodeNormal -> string[]` dari objek glob Vite.
 * Dipisah sebagai fungsi murni agar mudah diuji pada berbagai skenario berkas.
 * @param {Record<string, string>} modules
 * @param {Set<string>} [kodeDiketahui]
 * @returns {Map<string, string[]>}
 */
export function bangunIndeksFotoRuangan(
  modules = fotoRuanganModules,
  kodeDiketahui = KODE_RUANGAN_DIKETAHUI
) {
  const kelompok = new Map()

  const tambahEntri = (kunci, item) => {
    if (!kunci || !item.url) return
    if (!kelompok.has(kunci)) kelompok.set(kunci, [])
    kelompok.get(kunci).push(item)
  }

  for (const [path, url] of Object.entries(modules || {})) {
    if (typeof url !== 'string' || !url) continue
    const nama = ekstrakNamaBerkas(path)
    if (!nama) continue

    // 1. Prioritaskan pencocokan eksak terhadap kode ruangan di data master
    //    agar kode sub-ruangan resmi (mis. 005.1.02.1) tidak terserap ke induknya.
    if (kodeDiketahui.has(nama)) {
      tambahEntri(nama, { url, urutan: -1, path })
      continue
    }

    // 2. Cocokkan varian multi-foto dengan akhiran .1, .2, dst. (mis. 009.1.07.1.webp)
    const cocokSub = nama.match(/^(.+)\.(\d+)$/)
    if (cocokSub) {
      const base = normalisasiKodeFoto(cocokSub[1])
      const subIndeks = Number(cocokSub[2])
      if (base && Number.isFinite(subIndeks) && apakahKodeRuanganValid(base, kodeDiketahui)) {
        tambahEntri(base, { url, urutan: subIndeks, path })
        continue
      }
    }

    // 3. Fallback aman untuk kode ruangan 3 segmen standar (mis. ruangan dari Supabase)
    if (POLA_KODE_RUANGAN_UMUM.test(nama)) {
      tambahEntri(nama, { url, urutan: -1, path })
    }
    // Berkas non-ruangan (mis. 002.4.webp, 002.5.webp, atau catatan gedung) diabaikan aman.
  }

  const indeks = new Map()
  for (const [kunci, daftar] of kelompok.entries()) {
    daftar.sort((a, b) => a.urutan - b.urutan || a.path.localeCompare(b.path, 'id', { numeric: true }))
    indeks.set(
      kunci,
      daftar.map((item) => item.url)
    )
  }
  return indeks
}

const INDEKS_FOTO_RUANGAN = bangunIndeksFotoRuangan()

/**
 * Mengembalikan array URL gambar untuk `kodeRuangan` (foto utama diikuti varian `.1`, `.2`, dst.).
 * Mengembalikan array kosong `[]` jika ruangan belum memiliki foto.
 * @param {string} kodeRuangan
 * @returns {string[]}
 */
export function getFotoRuangan(kodeRuangan) {
  const kunci = normalisasiKodeFoto(kodeRuangan)
  if (!kunci) return []
  const daftar = INDEKS_FOTO_RUANGAN.get(kunci)
  return daftar ? [...daftar] : []
}

/**
 * Mengecek apakah ruangan memiliki minimal satu berkas foto.
 * @param {string} kodeRuangan
 * @returns {boolean}
 */
export function hasFotoRuangan(kodeRuangan) {
  return getFotoRuangan(kodeRuangan).length > 0
}

export { INDEKS_FOTO_RUANGAN, KODE_RUANGAN_DIKETAHUI }
