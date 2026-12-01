// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DetailRuangan from '../src/components/DetailRuangan'
import { indeks, ruanganLokal } from '../src/data'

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
  default: (p) => (
    <div
      data-testid="peta-ruangan"
      data-terpilih={p.terpilih ?? ''}
      data-tujuan={p.tujuan ?? ''}
      data-asal={p.asal?.titikId ?? ''}
    />
  ),
}))

import App from '../src/App'

describe('Komponen DetailRuangan', () => {
  afterEach(cleanup)

  it('menampilkan multi-foto, pemilih thumbnail, lightbox, metadata, dan tombol rute untuk 009.1.07', async () => {
    const u = userEvent.setup()
    const ruang = ruanganLokal.find((r) => r.kode === '009.1.07')
    const tempat = indeks.byId.get(ruang.tempatId)
    const onKembali = vi.fn()
    const onRuteKe = vi.fn()
    const onRuteDari = vi.fn()

    render(
      <DetailRuangan
        ruangan={ruang}
        tempat={tempat}
        labelKembali="Kembali ke daftar ruangan"
        onKembali={onKembali}
        onRuteKe={onRuteKe}
        onRuteDari={onRuteDari}
      />
    )

    expect(screen.getByRole('heading', { name: ruang.nama })).toBeTruthy()
    expect(screen.getAllByText('009.1.07').length).toBeGreaterThan(0)
    expect(screen.getByText('Lantai 1')).toBeTruthy()
    expect(screen.getByText('1 / 3')).toBeTruthy()

    // Ganti thumbnail ke foto ke-2 (.1)
    const thumb2 = screen.getByRole('button', { name: 'Lihat foto 2 dari 3' })
    await u.click(thumb2)
    expect(screen.getByText('2 / 3')).toBeTruthy()
    expect(thumb2.getAttribute('aria-pressed')).toBe('true')

    // Buka lightbox dan tutup lewat tombol tutup / Escape
    await u.click(screen.getByRole('button', { name: `Perbesar foto ${ruang.nama}` }))
    const dialog = screen.getByRole('dialog', { name: `Pratinjau foto ${ruang.nama}` })
    expect(within(dialog).getByText('Foto 2 dari 3')).toBeTruthy()
    await u.click(within(dialog).getByRole('button', { name: 'Foto berikutnya' }))
    expect(within(dialog).getByText('Foto 3 dari 3')).toBeTruthy()
    await u.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()

    // Tombol aksi rute & kembali
    await u.click(screen.getByRole('button', { name: 'Rute ke ruangan ini' }))
    expect(onRuteKe).toHaveBeenCalledWith(ruang)

    await u.click(screen.getByRole('button', { name: 'Rute dari ruangan ini' }))
    expect(onRuteDari).toHaveBeenCalledWith(ruang)

    await u.click(screen.getByRole('button', { name: /Kembali ke daftar ruangan/ }))
    expect(onKembali).toHaveBeenCalledTimes(1)
  })

  it('menampilkan placeholder rapi untuk ruangan yang belum memiliki foto', () => {
    const ruangTanpaFoto = ruanganLokal.find((r) => r.kode === '002.1.01')
    const tempat = indeks.byId.get(ruangTanpaFoto.tempatId)

    render(
      <DetailRuangan
        ruangan={ruangTanpaFoto}
        tempat={tempat}
        onKembali={() => {}}
        onRuteKe={() => {}}
        onRuteDari={() => {}}
      />
    )

    expect(screen.getByText('Foto ruangan belum tersedia')).toBeTruthy()
    expect(screen.getByRole('heading', { name: ruangTanpaFoto.nama })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Rute ke ruangan ini' }).disabled).toBe(false)
    expect(screen.getByRole('button', { name: 'Rute dari ruangan ini' }).disabled).toBe(false)
  })
})

describe('Alur Pratinjau Ruangan di Sidebar App', () => {
  beforeEach(() => {
    window.localStorage.setItem('unimed_panduan_dilihat', '1')
    window.history.replaceState(null, '', '/')
  })

  afterEach(cleanup)

  it('klik ruangan di Lab. Matematika (009) menahan pindah ke tab Rute, menampilkan foto multi-gambar, dan tombol Rute ke ruangan ini mengisi B', async () => {
    const u = userEvent.setup()
    render(<App />)

    await u.click(screen.getByRole('tab', { name: 'Jelajahi gedung' }))
    await u.click(screen.getByRole('button', { name: /Lab\. Matematika FMIPA/ }))
    const detailGedung = await screen.findByRole('article', { name: /Rincian Lab\. Matematika FMIPA/ })

    // Pilih ruangan 009.1.07 (Kamar Mandi dengan 3 foto)
    const tombolRuang = within(detailGedung)
      .getAllByRole('button')
      .find((btn) => btn.textContent.includes('009.1.07'))
    expect(tombolRuang).toBeTruthy()
    await u.click(tombolRuang)

    // Harus tetap di tab Jelajahi gedung dan URL belum berubah
    expect(screen.getByRole('tab', { name: 'Jelajahi gedung', selected: true })).toBeTruthy()
    expect(window.location.search).toBe('')

    const detailRuang = await screen.findByRole('article', { name: 'Detail ruangan Kamar Mandi' })
    expect(within(detailRuang).getByText('1 / 3')).toBeTruthy()

    // Kembali ke daftar ruangan gedung
    await u.click(within(detailRuang).getByRole('button', { name: /Kembali ke daftar ruangan/ }))
    expect(await screen.findByRole('article', { name: /Rincian Lab\. Matematika FMIPA/ })).toBeTruthy()

    // Buka lagi lalu klik "Rute ke ruangan ini"
    const tombolRuangLagi = screen
      .getAllByRole('button')
      .find((btn) => btn.textContent.includes('009.1.07'))
    await u.click(tombolRuangLagi)
    await u.click(await screen.findByRole('button', { name: 'Rute ke ruangan ini' }))

    // Sekarang berpindah ke tab Rute dan B terisi + URL terbarui
    expect(screen.getByRole('tab', { name: 'Rute', selected: true })).toBeTruthy()
    expect(screen.getByText('Dari mana kamu berangkat?')).toBeTruthy()
    expect(screen.getByRole('img', { name: 'Foto ruangan Kamar Mandi' })).toBeTruthy()
    await waitFor(() => {
      expect(window.location.search).toContain('ke=lab-matematika-fmipa')
      expect(window.location.search).toContain('ruang=')
    })
  })

  it('klik ruangan di HasilPencarian membuka pratinjau tanpa langsung menimpa tujuan (B) dan bisa menetapkan titik asal (A)', async () => {
    const u = userEvent.setup()
    render(<App />)

    await u.type(screen.getByRole('searchbox', { name: /tujuan/i }), '009.1.01')
    const daftarRuangan = within(screen.getByRole('region', { name: 'Hasil ruangan' })).getAllByRole('button')
    await u.click(daftarRuangan[0])

    // Tujuan (B) belum tertimpa dan URL masih kosong
    expect(window.location.search).toBe('')
    const detailRuang = await screen.findByRole('article', { name: 'Detail ruangan Lab Jaringan' })
    expect(within(detailRuang).getByRole('img', { name: 'Foto Lab Jaringan' })).toBeTruthy()

    // Kembali ke pencarian mempertahankan kueri
    await u.click(within(detailRuang).getByRole('button', { name: /Kembali ke pencarian/ }))
    expect(screen.getByRole('searchbox', { name: /tujuan/i }).value).toBe('009.1.01')

    // Pilih lagi lalu tetapkan sebagai titik awal (A)
    await u.click(within(screen.getByRole('region', { name: 'Hasil ruangan' })).getAllByRole('button')[0])
    await u.click(await screen.findByRole('button', { name: 'Rute dari ruangan ini' }))

    await waitFor(() => expect(window.location.search).toBe('?dari=lab-matematika-fmipa'))
    expect(screen.getAllByText('Lab Jaringan').length).toBeGreaterThanOrEqual(1)
    expect(screen.getByRole('img', { name: 'Foto ruangan Lab Jaringan' })).toBeTruthy()
  })

  it('klik ruangan di gedung tanpa foto (Gedung Matematika 002) menampilkan placeholder rapi dan tombol rute bekerja normal', async () => {
    const u = userEvent.setup()
    render(<App />)

    await u.click(screen.getByRole('tab', { name: 'Jelajahi gedung' }))
    await u.click(screen.getByRole('button', { name: /^Gedung Matematika/ }))
    const detailGedung = await screen.findByRole('article', { name: /Rincian Gedung Matematika/ })

    const tombolAdm = within(detailGedung)
      .getAllByRole('button')
      .find((btn) => btn.textContent.includes('002.1.01'))
    await u.click(tombolAdm)

    const detailRuang = await screen.findByRole('article', { name: 'Detail ruangan Ruang Administrasi Jurusan' })
    expect(within(detailRuang).getByText('Foto ruangan belum tersedia')).toBeTruthy()

    await u.click(within(detailRuang).getByRole('button', { name: 'Rute ke ruangan ini' }))
    expect(screen.getByRole('tab', { name: 'Rute', selected: true })).toBeTruthy()
    await waitFor(() => expect(window.location.search).toContain('ke=matematika'))
  })

  it('membuka URL langsung dengan parameter ruangan tetap berjalan normal seperti sebelumnya', async () => {
    window.history.replaceState(
      null,
      '',
      '/?dari=matematika&ke=lab-matematika-fmipa&ruang=lab-matematika-fmipa|1|kamar-mandi'
    )
    render(<App />)

    const kartu = await screen.findByRole('region', { name: 'Hasil rute' })
    expect(within(kartu).getByText(/Tujuan ruangan: Kamar Mandi/)).toBeTruthy()
    expect(screen.getAllByRole('img', { name: 'Foto ruangan Kamar Mandi' }).length).toBeGreaterThan(0)
  })
})
