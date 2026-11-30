import { useEffect, useMemo, useState } from 'react'
import { IkonGedung, IkonKamera, IkonKembali, IkonPanah, IkonPerbesar, IkonTutup } from './Ikon'
import { kapital, teksLantai } from '../lib/format'
import { getFotoRuangan } from '../lib/fotoRuangan'
import { KELOMPOK } from '../lib/peta'

/** Modal pratinjau foto ukuran penuh (lightbox sederhana dengan dukungan keyboard). */
function LightboxFoto({ daftarFoto, indeksAktif, namaRuangan, onPilih, onTutup }) {
  const total = daftarFoto.length
  const fotoAktif = daftarFoto[indeksAktif]

  useEffect(() => {
    const tanganiTombol = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onTutup()
      } else if (total > 1 && e.key === 'ArrowLeft') {
        onPilih((indeksAktif - 1 + total) % total)
      } else if (total > 1 && e.key === 'ArrowRight') {
        onPilih((indeksAktif + 1) % total)
      }
    }
    window.addEventListener('keydown', tanganiTombol)
    return () => window.removeEventListener('keydown', tanganiTombol)
  }, [indeksAktif, total, onPilih, onTutup])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau foto ${namaRuangan}`}
      onClick={onTutup}
      className="fixed inset-0 z-[2000] flex flex-col justify-between bg-slate-950/90 p-3 sm:p-6 backdrop-blur-xs"
    >
      <div className="flex items-center justify-between gap-3 text-white" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold sm:text-base">{namaRuangan}</p>
          {total > 1 && (
            <p className="text-xs text-slate-300">
              Foto {indeksAktif + 1} dari {total}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onTutup}
          aria-label="Tutup pratinjau foto"
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 active:bg-white/30"
        >
          <IkonTutup ukuran={20} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center py-3">
        {total > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onPilih((indeksAktif - 1 + total) % total)
            }}
            aria-label="Foto sebelumnya"
            className="absolute left-1 sm:left-3 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-slate-900/75 text-white transition-colors hover:bg-slate-900"
          >
            <IkonKembali ukuran={20} />
          </button>
        )}

        <img
          src={fotoAktif}
          alt={`Foto ukuran penuh ${namaRuangan}${total > 1 ? ` (${indeksAktif + 1} dari ${total})` : ''}`}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
        />

        {total > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onPilih((indeksAktif + 1) % total)
            }}
            aria-label="Foto berikutnya"
            className="absolute right-1 sm:right-3 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-slate-900/75 text-white transition-colors hover:bg-slate-900"
          >
            <IkonPanah ukuran={20} />
          </button>
        )}
      </div>

      {total > 1 && (
        <div
          className="flex justify-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          onClick={(e) => e.stopPropagation()}
        >
          {daftarFoto.map((url, idx) => (
            <button
              key={url}
              type="button"
              onClick={() => onPilih(idx)}
              aria-label={`Lihat foto ${idx + 1}`}
              aria-pressed={idx === indeksAktif}
              className={`h-12 w-16 flex-none overflow-hidden rounded-lg border-2 transition ${
                idx === indeksAktif ? 'border-emerald-400 opacity-100' : 'border-white/30 opacity-60 hover:opacity-90'
              }`}
            >
              <img src={url} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/**
 * Panel detail ruangan di sidebar kiri: menampilkan foto (multi-foto + lightbox)
 * atau placeholder ringkas, metadata ruangan, serta tombol aksi rute A / B.
 */
export default function DetailRuangan({
  ruangan,
  tempat,
  labelKembali = 'Kembali',
  onKembali,
  onRuteKe,
  onRuteDari,
  onBukaGedung,
}) {
  const kunciRuang = ruangan?.id || ruangan?.kode || ''
  const [prevKunci, setPrevKunci] = useState(kunciRuang)
  const [indeksFoto, setIndeksFoto] = useState(0)
  const [lightboxTerbuka, setLightboxTerbuka] = useState(false)

  if (prevKunci !== kunciRuang) {
    setPrevKunci(kunciRuang)
    setIndeksFoto(0)
    setLightboxTerbuka(false)
  }

  const daftarFoto = useMemo(() => getFotoRuangan(ruangan?.kode), [ruangan?.kode])
  if (!ruangan) return null

  const indeksAman = daftarFoto.length > 0 ? Math.min(indeksFoto, daftarFoto.length - 1) : 0
  const fotoAktif = daftarFoto[indeksAman] || null
  const namaGedung = tempat?.nama || ruangan.namaGedung || 'Gedung belum dipetakan'
  const infoKelompok = tempat ? KELOMPOK[tempat.kelompok] : null
  const lantaiTeks = kapital(teksLantai(ruangan.lantai))
  const bisaRute = Boolean(ruangan.tempatId)

  return (
    <article aria-label={`Detail ruangan ${ruangan.nama}`} className="space-y-4 animasi-tab">
      <button
        type="button"
        onClick={onKembali}
        className="min-h-[44px] inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold text-[#064E3B] hover:text-[#047857]"
      >
        <IkonKembali ukuran={18} /> {labelKembali}
      </button>

      {/* Area Foto Ruangan */}
      {fotoAktif ? (
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setLightboxTerbuka(true)}
            aria-label={`Perbesar foto ${ruangan.nama}`}
            className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-left shadow-xs sm:aspect-[4/3]"
          >
            <img
              src={fotoAktif}
              alt={`Foto ${ruangan.nama}${daftarFoto.length > 1 ? ` (${indeksAman + 1} dari ${daftarFoto.length})` : ''}`}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 to-transparent" />
            <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
              <IkonPerbesar ukuran={13} />
              Perbesar
            </span>
            {daftarFoto.length > 1 && (
              <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                {indeksAman + 1} / {daftarFoto.length}
              </span>
            )}
          </button>

          {daftarFoto.length > 1 && (
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Pilih foto ruangan">
              {daftarFoto.map((url, idx) => {
                const aktif = idx === indeksAman
                return (
                  <button
                    key={url}
                    type="button"
                    onClick={() => setIndeksFoto(idx)}
                    aria-label={`Lihat foto ${idx + 1} dari ${daftarFoto.length}`}
                    aria-pressed={aktif}
                    className={`h-14 w-20 flex-none overflow-hidden rounded-lg border-2 transition ${
                      aktif
                        ? 'border-[#064E3B] ring-2 ring-[#064E3B]/20'
                        : 'border-slate-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={url} alt={`Pratinjau ${idx + 1} ${ruangan.nama}`} className="h-full w-full object-cover" />
                  </button>
                )
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3.5 py-3">
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500">
            <IkonKamera ukuran={20} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-700">Foto ruangan belum tersedia</p>
            <p className="text-xs text-slate-500">Informasi lokasi dan rute ruangan tetap tersedia.</p>
          </div>
        </div>
      )}

      {/* Informasi Ruangan */}
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {ruangan.kategori && (
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#064E3B]">
              {kapital(ruangan.kategori)}
            </span>
          )}
          {ruangan.kode && (
            <span className="inline-flex items-center rounded-full border border-slate-300 bg-slate-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-800">
              {ruangan.kode}
            </span>
          )}
        </div>

        <h2 className="text-xl font-bold leading-snug text-slate-900">{ruangan.nama}</h2>

        <dl className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/70 text-sm">
          <div className="flex items-start justify-between gap-3 px-3 py-2.5">
            <dt className="text-slate-600">Gedung</dt>
            <dd className="text-right font-semibold text-slate-900">
              <span className="inline-flex items-center gap-1.5">
                {infoKelompok && (
                  <span
                    className="inline-block h-2 w-2 flex-none rounded-full"
                    style={{ backgroundColor: infoKelompok.warna }}
                  />
                )}
                {namaGedung}
              </span>
              {tempat?.fakultas && (
                <span className="block text-xs font-normal text-slate-600">{tempat.fakultas}</span>
              )}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 px-3 py-2.5">
            <dt className="text-slate-600">Lantai</dt>
            <dd className="font-semibold text-slate-900">{lantaiTeks}</dd>
          </div>
          {ruangan.kode && (
            <div className="flex items-center justify-between gap-3 px-3 py-2.5">
              <dt className="text-slate-600">Kode ruangan</dt>
              <dd className="font-mono font-semibold text-slate-900">{ruangan.kode}</dd>
            </div>
          )}
        </dl>
      </header>

      {!bisaRute && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          Titik peta gedung untuk ruangan ini belum tersedia.
        </p>
      )}

      {/* Tombol Aksi Rute */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          disabled={!bisaRute}
          onClick={() => onRuteKe(ruangan)}
          className="min-h-[44px] flex items-center justify-center rounded-xl bg-[#064E3B] px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#047857] active:bg-[#064E3B]"
        >
          Rute ke ruangan ini
        </button>
        <button
          type="button"
          disabled={!bisaRute}
          onClick={() => onRuteDari(ruangan)}
          className="min-h-[44px] flex items-center justify-center rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-50 active:bg-slate-100"
        >
          Rute dari ruangan ini
        </button>
      </div>

      {onBukaGedung && bisaRute && (
        <button
          type="button"
          onClick={() => onBukaGedung(ruangan.tempatId)}
          className="min-h-[44px] flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-[#064E3B] transition-colors hover:border-[#047857] hover:bg-emerald-50/70"
        >
          <IkonGedung ukuran={16} />
          Lihat semua ruangan di {namaGedung}
        </button>
      )}

      {lightboxTerbuka && fotoAktif && (
        <LightboxFoto
          daftarFoto={daftarFoto}
          indeksAktif={indeksAman}
          namaRuangan={ruangan.nama}
          onPilih={setIndeksFoto}
          onTutup={() => setLightboxTerbuka(false)}
        />
      )}
    </article>
  )
}

