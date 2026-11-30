import { describe, expect, it } from 'vitest'
import {
  bangunIndeksFotoRuangan,
  getFotoRuangan,
  hasFotoRuangan,
  normalisasiKodeFoto,
} from '../src/lib/fotoRuangan'

describe('Auto-discovery foto ruangan (fotoRuangan.js)', () => {
  it('menormalisasi kode ruangan dan nama berkas dengan konsisten', () => {
    expect(normalisasiKodeFoto('  009.1.07  ')).toBe('009.1.07')
    expect(normalisasiKodeFoto('006.1.01   A')).toBe('006.1.01 a')
    expect(normalisasiKodeFoto(null)).toBe('')
    expect(normalisasiKodeFoto(undefined)).toBe('')
  })

  it('memetakan pencocokan eksak dan multi-foto (.1, .2, .10) secara natural', () => {
    const modulTiruan = {
      '../assets/fmipa/foto-ruangan/09-lab-matematika/009.1.07.2.webp': '/img/009.1.07.2.webp',
      '../assets/fmipa/foto-ruangan/09-lab-matematika/009.1.07.10.webp': '/img/009.1.07.10.webp',
      '../assets/fmipa/foto-ruangan/09-lab-matematika/009.1.07.webp': '/img/009.1.07.webp',
      '../assets/fmipa/foto-ruangan/09-lab-matematika/009.1.07.1.webp': '/img/009.1.07.1.webp',
      '../assets/fmipa/foto-ruangan/02-gedung-matematika/002.4.02.webp': '/img/002.4.02.webp',
    }

    const indeks = bangunIndeksFotoRuangan(modulTiruan)
    expect(indeks.get('009.1.07')).toEqual([
      '/img/009.1.07.webp',
      '/img/009.1.07.1.webp',
      '/img/009.1.07.2.webp',
      '/img/009.1.07.10.webp',
    ])
    expect(indeks.get('002.4.02')).toEqual(['/img/002.4.02.webp'])
  })

  it('tetap memetakan varian multi-foto (.1, .2) meskipun berkas induk tidak ada', () => {
    const modulTiruan = {
      '../assets/fmipa/foto-ruangan/02-gedung-matematika/002.4.02.2.webp': '/img/2.webp',
      '../assets/fmipa/foto-ruangan/02-gedung-matematika/002.4.02.1.webp': '/img/1.webp',
    }

    const indeks = bangunIndeksFotoRuangan(modulTiruan)
    expect(indeks.get('002.4.02')).toEqual(['/img/1.webp', '/img/2.webp'])
  })

  it('tidak mencampur kode sub-ruangan resmi (4 segmen) ke ruangan induknya', () => {
    const modulTiruan = {
      '../assets/fmipa/foto-ruangan/05-gedung-biologi/005.1.02.1.webp': '/img/sekjur.webp',
      '../assets/fmipa/foto-ruangan/05-gedung-biologi/005.1.02.webp': '/img/tunggu.webp',
    }

    const indeks = bangunIndeksFotoRuangan(modulTiruan)
    expect(indeks.get('005.1.02')).toEqual(['/img/tunggu.webp'])
    expect(indeks.get('005.1.02.1')).toEqual(['/img/sekjur.webp'])
  })

  it('mengabaikan berkas non-ruangan (seperti kode lantai 002.4.webp atau 002.5.webp) dengan aman', () => {
    const modulTiruan = {
      '../assets/fmipa/foto-ruangan/02-gedung-matematika/002.4.webp': '/img/lantai4.webp',
      '../assets/fmipa/foto-ruangan/02-gedung-matematika/002.5.webp': '/img/lantai5.webp',
      '../assets/fmipa/foto-ruangan/02-gedung-matematika/catatan.webp': '/img/catatan.webp',
      '../assets/fmipa/foto-ruangan/02-gedung-matematika/002.4.02.webp': '/img/002.4.02.webp',
    }

    const indeks = bangunIndeksFotoRuangan(modulTiruan)
    expect(indeks.has('002')).toBe(false)
    expect(indeks.has('002.4')).toBe(false)
    expect(indeks.has('002.5')).toBe(false)
    expect(indeks.has('catatan')).toBe(false)
    expect(indeks.get('002.4.02')).toEqual(['/img/002.4.02.webp'])
  })

  it('membaca berkas nyata di src/assets/fmipa/foto-ruangan/09-lab-matematika secara otomatis', () => {
    expect(hasFotoRuangan('009.1.01')).toBe(true)
    expect(getFotoRuangan('009.1.01')).toHaveLength(1)

    // Ruangan dengan 3 foto: utama + .1 + .2
    const foto009107 = getFotoRuangan('009.1.07')
    expect(foto009107).toHaveLength(3)
    expect(foto009107[0]).toContain('009.1.07.webp')
    expect(foto009107[1]).toContain('009.1.07.1.webp')
    expect(foto009107[2]).toContain('009.1.07.2.webp')

    const foto009308 = getFotoRuangan('009.3.08')
    expect(foto009308).toHaveLength(3)
    expect(foto009308[0]).toContain('009.3.08.webp')
    expect(foto009308[1]).toContain('009.3.08.1.webp')
    expect(foto009308[2]).toContain('009.3.08.2.webp')

    // Ruangan yang belum difoto tetap mengembalikan array kosong tanpa error
    expect(hasFotoRuangan('009.1.02')).toBe(false)
    expect(getFotoRuangan('009.1.02')).toEqual([])
    expect(getFotoRuangan('999.9.99')).toEqual([])
    expect(getFotoRuangan('')).toEqual([])
  })
})

