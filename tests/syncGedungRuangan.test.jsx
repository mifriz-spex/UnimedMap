// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { daftarGedung, dataRuangan } from '../src/data/ruangan_unimed.js'
import { ruanganLokal, ruanganMentah, tempat } from '../src/data'
import { normalisasiKodeGedung, petaKodeKeTempat, ringkasanIsi, ruanganPerLantai, ruanganUntukTempat } from '../src/lib/rooms'

vi.mock('../src/lib/supabase', () => ({
  supabaseConfig: null,
  isSupabaseConfigured: () => false,
  getSession: () => null,
  listRooms: vi.fn().mockResolvedValue([]),
  signIn: vi.fn(),
  signOut: vi.fn(),
  insertRoom: vi.fn(),
  updateRoom: vi.fn(),
  deleteRoom: vi.fn(),
  bulkUpsertRooms: vi.fn(),
}))

vi.mock('../src/components/MapView', () => ({
  default: ({ onPilihTempat }) => (
    <div data-testid="peta-sync">
      {[
        'syawal',
        'matematika',
        'kimia',
        'fisika',
        'biologi',
        'lab-biologi',
        'lab-biologi-lama',
        'gedung-seni-fbs',
        'gedung-seni-fbs-1',
        'gedung-utama-fbs',
        'gedung-bahasa-fbs',
        'gedung-kuliah-bersama-haji-anif',
        'gedung-kuliah-bersama-ft',
        'serbaguna-taman',
        'gerbang-2',
      ].map((id) => (
        <button key={id} type="button" onClick={() => onPilihTempat(id)}>
          klik-{id}
        </button>
      ))}
    </div>
  ),
}))

import App from '../src/App'

describe('Sinkronisasi data ruangan_unimed.js dengan tempat peta', () => {
  test('seluruh 1403 ruangan berasal dari ruangan_unimed.js dan 100% terpetakan ke tempat', () => {
    expect(ruanganMentah).toHaveLength(dataRuangan.length)
    expect(ruanganLokal).toHaveLength(dataRuangan.length)
    expect(ruanganLokal.filter((r) => !r.tempatId)).toEqual([])
  })

  test('setiap kode gedung di daftarGedung terpetakan tepat ke satu tempat kanonik dan jumlah ruangannya cocok', () => {
    const peta = petaKodeKeTempat(tempat)
    const semuaKode = tempat.flatMap((t) => (t.gedung || []).map((g) => g.kode))
    expect(new Set(semuaKode).size).toBe(semuaKode.length)

    for (const g of daftarGedung) {
      const kode = normalisasiKodeGedung(g.kodeGedung)
      const tempatId = peta.get(kode)
      expect(tempatId, `kode ${kode} (${g.namaGedung}) tidak terpetakan`).toBeTruthy()
      const target = tempat.find((t) => t.id === tempatId)
      expect(target).toBeTruthy()
      expect(ruanganUntukTempat(ruanganLokal, target)).toHaveLength(g.totalRuangan)
    }
  })

  test('gedung FMIPA bermasalah, Lab. Biologi Lama, FBS, dan H. Anif terpetakan akurat tanpa dibajak gerbang/taman', () => {
    const hitung = (id) => {
      const t = tempat.find((x) => x.id === id)
      return ruanganUntukTempat(ruanganLokal, t).length
    }

    expect(hitung('syawal')).toBe(38)
    expect(hitung('matematika')).toBe(98)
    expect(hitung('kimia')).toBe(113)
    expect(hitung('fisika')).toBe(96)
    expect(hitung('biologi')).toBe(99)
    expect(hitung('bilingual')).toBe(21)
    expect(hitung('lab-kimia')).toBe(34)
    expect(hitung('lab-fisika')).toBe(46)
    expect(hitung('lab-matematika-fmipa')).toBe(25)
    expect(hitung('lab-biologi-lama')).toBe(24)
    expect(hitung('lab-biologi')).toBe(47)
    expect(hitung('belajar-bersama')).toBe(31)

    expect(hitung('gedung-seni-fbs')).toBe(56)
    expect(hitung('gedung-seni-fbs-1')).toBe(56)
    expect(hitung('gedung-utama-fbs')).toBe(21)
    expect(hitung('gedung-bahasa-fbs')).toBe(47)
    expect(hitung('gedung-bahasa-fbs-1')).toBe(47)
    expect(hitung('gedung-kuliah-bersama-haji-anif')).toBe(10)

    // Lokasi tanpa daftar ruangan di ruangan_unimed.js tidak boleh membajak kode gedung lain
    expect(hitung('gerbang-1-pejalan-kaki')).toBe(0)
    expect(hitung('gerbang-1-kendaraan')).toBe(0)
    expect(hitung('gerbang-2')).toBe(0)
    expect(hitung('gerbang-3')).toBe(0)
    expect(hitung('gerbang-4')).toBe(0)
    expect(hitung('serbaguna-taman')).toBe(0)
    expect(hitung('gedung-kuliah-bersama-ft')).toBe(0)
  })

  test('normalisasi kode gedung dan proteksi non-overwrite di petaKodeKeTempat', () => {
    expect(normalisasiKodeGedung('1')).toBe('001')
    expect(normalisasiKodeGedung(' 11 ')).toBe('011')
    expect(normalisasiKodeGedung('010/011?')).toBe('010/011?')

    const peta = petaKodeKeTempat([
      { id: 'gedung-asli', gedung: [{ kode: '001' }] },
      { id: 'gerbang-palsu', gedung: [{ kode: '1' }] },
    ])
    expect(peta.get('001')).toBe('gedung-asli')
  })

  test('ringkasanIsi dan ruanganPerLantai berfungsi untuk tempat induk maupun marker sayap', () => {
    const syawal = tempat.find((t) => t.id === 'syawal')
    expect(ringkasanIsi(ruanganLokal, syawal).total).toBe(38)
    expect(ruanganPerLantai(ruanganLokal, syawal).length).toBeGreaterThanOrEqual(3)

    const seni1 = tempat.find((t) => t.id === 'gedung-seni-fbs-1')
    expect(ringkasanIsi(ruanganLokal, seni1).total).toBe(56)
    expect(ruanganPerLantai(ruanganLokal, seni1)).toHaveLength(3)
  })
})

describe('Integrasi UI CardGedung & DetailTempat setelah sinkronisasi', () => {
  beforeEach(() => {
    window.localStorage.setItem('unimed_panduan_dilihat', '1')
    window.history.replaceState(null, '', '/')
  })

  afterEach(() => {
    cleanup()
  })

  test.each([
    ['syawal', 'Gedung Syawal', 38, 'Ruang Informasi'],
    ['matematika', 'Gedung Matematika', 98, 'Ruang Administrasi Jurusan'],
    ['kimia', 'Gedung Kimia', 113, 'Ruang Administrasi Jurusan'],
    ['fisika', 'Gedung Fisika', 96, 'Ruang Administrasi Jurusan'],
    ['biologi', 'Gedung Biologi', 99, 'Ruang Administrasi Jurusan'],
    ['lab-biologi-lama', 'Lab. Biologi Lama', 24, 'Lab Mikrobiologi'],
    ['lab-biologi', 'Lab. Biologi', 47, 'Lab Genetika'],
    ['gedung-seni-fbs-1', 'Gedung Seni FBS', 56, 'Ruang Kuliah Gambar'],
    ['gedung-kuliah-bersama-haji-anif', 'Gedung Kuliah Bersama Haji Anif', 10, 'Ruang Kuliah'],
  ])(
    'klik marker %s (%s) menampilkan %i ruangan di CardGedung dan daftar ruangan di DetailTempat',
    async (id, nama, jumlah, contohRuangan) => {
      const u = userEvent.setup()
      render(<App />)

      await u.click(screen.getByRole('button', { name: `klik-${id}` }))
      const preview = screen.getByRole('region', { name: `Pratinjau ${nama}` })
      expect(within(preview).getByText(`${jumlah} ruangan terdata di gedung ini`)).toBeTruthy()

      await u.click(within(preview).getByRole('button', { name: 'Detail' }))
      const detail = await screen.findByRole('article', { name: `Rincian ${nama}` })
      expect(within(detail).getByText('Isi gedung per lantai')).toBeTruthy()
      expect(within(detail).queryByText('Belum ada data ruangan untuk tempat ini.')).toBeNull()
      expect(within(detail).getAllByText(new RegExp(contohRuangan, 'i')).length).toBeGreaterThan(0)
    }
  )

  test('klik marker non-ruangan (serbaguna-taman dan gerbang-2) tetap memakai teks fallback', async () => {
    const u = userEvent.setup()
    render(<App />)

    await u.click(screen.getByRole('button', { name: 'klik-serbaguna-taman' }))
    let preview = screen.getByRole('region', { name: 'Pratinjau Ruang Serbaguna Taman Biologi' })
    expect(within(preview).getByText('Fasilitas & area kampus Unimed')).toBeTruthy()

    await u.click(screen.getByRole('button', { name: 'klik-gerbang-2' }))
    preview = screen.getByRole('region', { name: 'Pratinjau Gerbang 2' })
    expect(within(preview).getByText('Fasilitas & area kampus Unimed')).toBeTruthy()
  })
})

