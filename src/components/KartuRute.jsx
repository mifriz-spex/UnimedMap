import { useState, useMemo } from 'react'
import { IkonBagikan, IkonGedung, IkonHapus, IkonInfo } from './Ikon'
import { formatJarak, KECEPATAN_JALAN, teksLantai, teksMenit } from '../lib/format'
import { validasiSemuaTempat } from '../lib/routing'
import { namaTitik } from '../lib/places'
import { KELOMPOK } from '../lib/peta'
import { tentukanNavigasiLantai } from '../lib/navigasiLantai'
import { ambilFotoTempat } from '../lib/foto'
import { getFotoRuangan } from '../lib/fotoRuangan'

function Perbandingan({ rute, graphData, indeks, aturan }) {
  const [validasi, setValidasi] = useState(null)
  const p = rute.perbandingan
  return (
    <details
      className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800"
      onToggle={(e) => e.currentTarget.open && !validasi && setValidasi(validasiSemuaTempat(graphData, indeks, aturan))}
    >
      <summary className="min-h-[44px] flex cursor-pointer items-center font-semibold select-none">Untuk laporan: bandingkan algoritma</summary>
      <div className="mt-2 w-full overflow-x-auto">
        <table className="w-full min-w-[280px] text-left text-xs">
          <thead className="text-slate-600">
            <tr>
              <th className="py-1 pr-2 font-semibold">Algoritma</th>
              <th className="py-1 pr-2 font-semibold">Jarak</th>
              <th className="py-1 pr-2 font-semibold">Titik diperiksa</th>
              <th className="py-1 font-semibold">Waktu</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Dijkstra (utama)', p.dijkstra],
              ['A* (pembanding)', p.aStar],
            ].map(([nama, x]) => (
              <tr key={nama} className="border-t border-slate-200">
                <td className="py-1.5 pr-2">{nama}</td>
                <td className="py-1.5 pr-2">{x.distance.toFixed(2)} m</td>
                <td className="py-1.5 pr-2">{x.visitedCount}</td>
                <td className="py-1.5">{x.ms.toFixed(3)} ms</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-700">Selisih jarak kedua algoritma: {p.selisih.toFixed(3)} m.</p>
      {validasi && (
        <p className={`mt-1 text-xs font-semibold ${validasi.valid ? 'text-emerald-800' : 'text-red-700'}`}>
          Validasi Floyd-Warshall pada {validasi.pasangan} pasangan tempat: {validasi.valid ? 'cocok semua' : `ada selisih ${validasi.selisihMaks.toFixed(3)} m`}.
        </p>
      )}
    </details>
  )
}

function KartuRuanganRute({ label, ruangan, namaGedung, fotoUrl, kelasKotak, kelasJudul, kelasSub, kelasGambar }) {
  return (
    <div className={`flex items-center gap-3 rounded-xl border p-3 text-sm ${kelasKotak}`}>
      {fotoUrl && (
        <img
          src={fotoUrl}
          alt={`Foto ruangan ${ruangan.nama}`}
          className={`h-12 w-16 flex-none rounded-lg border object-cover ${kelasGambar}`}
        />
      )}
      <div className="min-w-0 flex-1">
        <p className={`font-semibold ${kelasJudul}`}>{label}: {ruangan.nama}</p>
        <p className={kelasSub}>
          {namaGedung} · {teksLantai(ruangan.lantai)}
          {ruangan.kodeTampil ? ` · kode ${ruangan.kodeTampil}` : ''}
        </p>
      </div>
    </div>
  )
}

export default function KartuRute({ rute, ruteTanpaAturan, aturan, langkah, tujuan, asal, indeks, graphData, onBagikan, pesanBagikan, onBersihkan }) {
  const aturanBerpengaruh = useMemo(() => {
    if (!rute || !rute.found || !ruteTanpaAturan || !ruteTanpaAturan.found || !aturan) return []

    const alasan = []

    for (const p of aturan.pintuTertutup || []) {
      const pId = Number(p.id)
      const targetKenaPintu = ruteTanpaAturan.targetId === pId && rute.targetId !== ruteTanpaAturan.targetId
      const startKenaPintu = ruteTanpaAturan.startId === pId && rute.startId !== ruteTanpaAturan.startId
      if (targetKenaPintu || startKenaPintu) {
        alasan.push(p.alasan)
      }
    }

    const intermediateTanpaAturan = ruteTanpaAturan.path.slice(1, -1)
    for (const u of aturan.titikUjungSaja || []) {
      const uId = Number(u.id)
      if (intermediateTanpaAturan.includes(uId)) {
        alasan.push(u.alasan)
      }
    }

    return [...new Set(alasan)]
  }, [rute, ruteTanpaAturan, aturan])

  if (!rute || !rute.found) {
    if (rute?.alasan === 'titik-tertutup') {
      return (
        <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <p className="font-semibold">Akses ke tempat ini ditutup</p>
          <p className="mt-1">Pintu masuk ke tempat ini sedang tidak dibuka sehingga rute tidak dapat dibuat.</p>
        </div>
      )
    }
    return (
      <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
        <p className="font-semibold">Rute tidak ditemukan</p>
        <p className="mt-1">Kedua tempat ini tidak tersambung pada data jalur. Jika menurutmu keduanya bisa dilalui, laporkan ke admin peta.</p>
      </div>
    )
  }

  const sama = rute.path.length === 1
  const masuk = namaTitik(indeks, rute.targetId)
  const namaTujuan = tujuan.tempat.nama
  const navigasiLantai = tentukanNavigasiLantai(asal, tujuan)
  const fotoTujuan = tujuan?.tempat?.id ? ambilFotoTempat(tujuan.tempat.id) : null
  const fotoRuanganAsal = asal?.ruangan ? getFotoRuangan(asal.ruangan.kode)[0] || null : null
  const fotoRuanganTujuan = tujuan?.ruangan ? getFotoRuangan(tujuan.ruangan.kode)[0] || null : null
  const warnaKelompok = KELOMPOK[tujuan.tempat.kelompok]?.warna || '#047857'
  const labelKelompok = tujuan.tempat.fakultas || KELOMPOK[tujuan.tempat.kelompok]?.nama || 'Gedung Kampus'

  return (
    <section aria-label="Hasil rute" className="space-y-4">
      <div role="status" aria-live="polite" className="rounded-2xl bg-[#064E3B] p-4 text-white shadow-xs">
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-100">
          Menuju {tujuan.ruangan ? `${tujuan.ruangan.nama} (${namaTujuan})` : namaTujuan}
        </p>
        {sama ? (
          <>
            <p className="mt-1 text-lg font-bold">Kamu sudah di {namaTujuan}</p>
            <p className="mt-1 text-sm text-emerald-100">Titik awal dan tujuan berada di gedung yang sama.</p>
          </>
        ) : (
          <>
            <div className="mt-1 flex items-baseline gap-2.5">
              <p className="text-3xl font-bold">{formatJarak(rute.distance)}</p>
              <span className="rounded-full bg-[#047857] px-2.5 py-0.5 text-xs font-semibold text-white">
                {teksMenit(rute.distance)} jalan kaki
              </span>
            </div>
            <p className="mt-2 text-sm text-emerald-50">
              Masuk lewat: <b>{masuk}</b>
            </p>
          </>
        )}
      </div>

      {aturanBerpengaruh.length > 0 && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-[#0F172A]">
          <p className="font-semibold text-[#064E3B]">Penyesuaian Jalur:</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#0F172A]">
            {aturanBerpengaruh.map((teks, idx) => (
              <li key={idx}>{teks}</li>
            ))}
          </ul>
        </div>
      )}

      {asal.ruangan && (
        <KartuRuanganRute
          label="Titik berangkat"
          ruangan={asal.ruangan}
          namaGedung={asal.tempat.nama}
          fotoUrl={fotoRuanganAsal}
          kelasKotak="border-lime-200 bg-lime-50 text-lime-950"
          kelasJudul="text-lime-900"
          kelasSub="text-lime-800"
          kelasGambar="border-lime-200"
        />
      )}

      {tujuan.ruangan && (
        <KartuRuanganRute
          label="Tujuan ruangan"
          ruangan={tujuan.ruangan}
          namaGedung={namaTujuan}
          fotoUrl={fotoRuanganTujuan}
          kelasKotak="border-emerald-200 bg-emerald-50 text-emerald-950"
          kelasJudul="text-emerald-900"
          kelasSub="text-emerald-800"
          kelasGambar="border-emerald-200"
        />
      )}

      {navigasiLantai.langkah.length > 0 && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-[#0F172A]">
          <p className="flex items-center gap-1.5 font-semibold text-[#064E3B]">
            <span className="flex-none">
              <IkonInfo ukuran={16} />
            </span>
            {navigasiLantai.jenis.startsWith('koneksi') ? 'Koneksi Antar Gedung:' : 'Petunjuk Navigasi Lantai:'}
          </p>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 font-medium text-[#0F172A]">
            {navigasiLantai.langkah.map((l, idx) => (
              <li key={idx} className="leading-snug">
                {l}
              </li>
            ))}
          </ol>
        </div>
      )}

      {navigasiLantai.jenis === 'sama-gedung-sama-lantai' && asal.ruangan && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-950">
          <p className="flex gap-1.5 text-emerald-900">
            <span className="mt-0.5 flex-none">
              <IkonInfo ukuran={16} />
            </span>
            Titik awal dan tujuan berada di lantai yang sama ({teksLantai(tujuan.ruangan.lantai)}). Tidak perlu pindah lantai.
          </p>
        </div>
      )}

      {tujuan.ruangan && navigasiLantai.langkah.length === 0 && navigasiLantai.jenis !== 'sama-gedung-sama-lantai' && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-950">
          <p className="flex gap-1.5 text-emerald-900">
            <span className="mt-0.5 flex-none">
              <IkonInfo ukuran={16} />
            </span>
            Rute berakhir di gedung. Setelah masuk, ikuti papan petunjuk lantai menuju ruangan.
          </p>
        </div>
      )}

      {fotoTujuan ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xs">
          <div className="relative aspect-[16/9] w-full max-w-full sm:aspect-[4/3]">
            <img
              src={fotoTujuan}
              alt={`Foto ${namaTujuan}`}
              loading="lazy"
              className="h-full w-full max-w-full object-cover"
            />
          </div>
          <p className="px-3 py-2 text-xs font-medium text-slate-700">
            Tampak {namaTujuan}
            {tujuan.ruangan ? ` · ${tujuan.ruangan.nama} (${teksLantai(tujuan.ruangan.lantai)})` : ''}
          </p>
        </div>
      ) : (
        <div
          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-3"
          role="img"
          aria-label={`Ilustrasi gedung ${namaTujuan}`}
        >
          <span
            className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border"
            style={{
              backgroundColor: `${warnaKelompok}18`,
              borderColor: `${warnaKelompok}45`,
              color: warnaKelompok,
            }}
          >
            <IkonGedung ukuran={22} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900">{namaTujuan}</p>
            <p className="text-xs text-slate-600">
              {labelKelompok} · Foto gedung belum tersedia
            </p>
          </div>
        </div>
      )}

      {!sama && (
        <ol className="space-y-2" aria-label="Langkah rute">
          {langkah.map((l, i) => (
            <li key={`${l.titikId}-${i}`} className="flex gap-3">
              <span
                className={`mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full text-xs font-bold text-white ${
                  l.jenis === 'mulai' ? 'bg-[#047857]' : l.jenis === 'tiba' ? 'bg-red-600' : 'bg-[#0F172A]'
                }`}
              >
                {l.jenis === 'mulai' ? 'A' : l.jenis === 'tiba' ? 'B' : i}
              </span>
              <span className="text-sm text-slate-900">
                {l.teks}
                {l.jarakTeks && <span className="text-slate-600"> · {l.jarakTeks}</span>}
              </span>
            </li>
          ))}
        </ol>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onBagikan}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#047857] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#064E3B] hover:bg-emerald-50 active:bg-emerald-100"
        >
          <IkonBagikan ukuran={18} /> Bagikan rute
        </button>
        {onBersihkan && (
          <button
            type="button"
            onClick={onBersihkan}
            aria-label="Bersihkan rute"
            title="Bersihkan rute"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white p-2.5 text-slate-600 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 active:bg-red-100"
          >
            <IkonHapus ukuran={18} />
          </button>
        )}
        {pesanBagikan && (
          <span role="status" className="text-sm font-medium text-emerald-800">
            {pesanBagikan}
          </span>
        )}
      </div>

      <p className="text-xs text-slate-600">
        Jarak diukur sepanjang jalur yang digambar di peta. Waktu memakai perkiraan {KECEPATAN_JALAN} m/detik dan bisa berbeda di lapangan.
        {asal.jenis === 'gps' ? ' Posisi GPS bisa meleset beberapa meter, terutama di antara gedung.' : ''}
      </p>

      <Perbandingan rute={rute} graphData={graphData} indeks={indeks} aturan={aturan} />
    </section>
  )
}