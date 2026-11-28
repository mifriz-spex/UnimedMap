/**
 * ============================================================================
 * DATA RUANGAN GEDUNG UNIMED (FMIPA & PTB)
 * File Sumber: DATA RUANGAN GEDUNG FMIPA (Copy).xlsx & Ruangan Unimed - Updated PTB (1).xlsx
 * ============================================================================
 * Ringkasan Data:
 * - Total Gedung : 31 Gedung
 * - Total Ruangan: 1403 Ruangan / Fasilitas
 *
 * Daftar 31 Gedung:
 * 1   [001] Gedung Syawal (4 Lantai, 38 Ruangan)
 * 2   [002] Gedung Matematika (8 Lantai, 98 Ruangan)
 * 3   [003] Gedung Kimia (10 Lantai, 113 Ruangan)
 * 4   [004] Gedung Fisika (8 Lantai, 96 Ruangan)
 * 5   [005] Gedung Biologi (10 Lantai, 99 Ruangan)
 * 6   [006] Gedung Bilingual (2 Lantai, 21 Ruangan)
 * 7   [007] Gedung Lab Kimia (3 Lantai, 34 Ruangan)
 * 8   [008] Gedung Lab Fisika (4 Lantai, 46 Ruangan)
 * 9   [009] Gedung Lab Komputer (3 Lantai, 25 Ruangan)
 * 10  [010] Gedung Lab Biologi (3 Lantai, 24 Ruangan)
 * 11  [011] Gedung Lab Bio (4 Lantai, 47 Ruangan)
 * 12  [012] Gedung Bersama 12 (2 Lantai, 31 Ruangan)
 * 13  [017] Gedung Gizi (2 Lantai, 20 Ruangan)
 * 14  [019] Gedung Pendidikan Teknik Bangunan (5 Lantai, 66 Ruangan)
 * 15  [020] FBS Bagian Seni (3 Lantai, 56 Ruangan)
 * 16  [021] FBS Gedung S2 (3 Lantai, 21 Ruangan)
 * 17  [022] FBS Bagian Bahasa (3 Lantai, 47 Ruangan)
 * 18  [026] Gedung PPKn, Sejarah, Antropologi dan Geo (3 Lantai, 45 Ruangan)
 * 19  [027] Gedung FIS (027) (2 Lantai, 27 Ruangan)
 * 20  [028] Gedung FIS (028) (2 Lantai, 25 Ruangan)
 * 21  [031] Kantor Dekan dan Tata Usaha (3 Lantai, 49 Ruangan)
 * 22  [032] Laboratorium (3 Lantai, 39 Ruangan)
 * 23  [033] Gedung 33 (1 Lantai, 24 Ruangan)
 * 24  [035] Gedung 35 (3 Lantai, 54 Ruangan)
 * 25  [036] Gedung 36 (3 Lantai, 78 Ruangan)
 * 26  [037] Gedung 37 (3 Lantai, 28 Ruangan)
 * 27  [038] Gedung 38 (3 Lantai, 51 Ruangan)
 * 28  [039] Gedung 39 (3 Lantai, 37 Ruangan)
 * 29  [076] Praktikum Teknik Mesin (1 Lantai, 14 Ruangan)
 * 30  [077] Gedung Elektro (3 Lantai, 40 Ruangan)
 * 31  [190] Gedung Kuliah Bersama H. Anif (1 Lantai, 10 Ruangan)
 *
 * Panduan Penggunaan di Web Peta:
 * 1. Menggunakan ES Module (Vite / Webpack / React / Vue / script type="module"):
 *    import dataRuangan, { daftarGedung, dataGedung, cariRuangan } from './dataruangan.js';
 *
 * 2. Menggunakan Tag Script HTML Biasa:
 *    <script type="module" src="dataruangan.js"></script>
 *    // Nilai otomatis terpasang di window.dataRuangan, window.daftarGedung, window.dataGedung
 *
 * 3. Menggunakan Node.js / CommonJS:
 *    const { dataRuangan, daftarGedung } = require('./dataruangan.js');
 * ============================================================================
 */

/**
 * Metadata 31 Gedung UNIMED
 */
export const daftarGedung = [
  {
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "namaSingkat": "Syawal",
    "sheetName": "001 Syawal",
    "totalLantai": 4,
    "daftarLantai": [
      1,
      2,
      3,
      4
    ],
    "totalRuangan": 38,
    "koordinat": null
  },
  {
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "namaSingkat": "Matematika",
    "sheetName": "002 Matematika",
    "totalLantai": 8,
    "daftarLantai": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8
    ],
    "totalRuangan": 98,
    "koordinat": null
  },
  {
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "namaSingkat": "Kimia",
    "sheetName": "003 Kimia",
    "totalLantai": 10,
    "daftarLantai": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "totalRuangan": 113,
    "koordinat": null
  },
  {
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "namaSingkat": "Fisika",
    "sheetName": "004 Fisika",
    "totalLantai": 8,
    "daftarLantai": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8
    ],
    "totalRuangan": 96,
    "koordinat": null
  },
  {
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "namaSingkat": "Biologi",
    "sheetName": "005 Biologi",
    "totalLantai": 10,
    "daftarLantai": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "totalRuangan": 99,
    "koordinat": null
  },
  {
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "namaSingkat": "Bilingual",
    "sheetName": "006 Bilingual",
    "totalLantai": 2,
    "daftarLantai": [
      1,
      2
    ],
    "totalRuangan": 21,
    "koordinat": null
  },
  {
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "namaSingkat": "Lab Kimia",
    "sheetName": "007 Lab Kimia",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 34,
    "koordinat": null
  },
  {
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "namaSingkat": "Lab Fisika",
    "sheetName": "008 Lab Fisika",
    "totalLantai": 4,
    "daftarLantai": [
      1,
      2,
      3,
      4
    ],
    "totalRuangan": 46,
    "koordinat": null
  },
  {
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "namaSingkat": "Lab Komputer",
    "sheetName": "009 Lab Komputer",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 25,
    "koordinat": null
  },
  {
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "namaSingkat": "Lab Biologi",
    "sheetName": "010 Lab Biologi",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 24,
    "koordinat": null
  },
  {
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "namaSingkat": "Lab Bio",
    "sheetName": "011 Lab Bio",
    "totalLantai": 4,
    "daftarLantai": [
      1,
      2,
      3,
      4
    ],
    "totalRuangan": 47,
    "koordinat": null
  },
  {
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "namaSingkat": "Bersama 12",
    "sheetName": "012 Bersama 12",
    "totalLantai": 2,
    "daftarLantai": [
      1,
      2
    ],
    "totalRuangan": 31,
    "koordinat": null
  },
  {
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "namaSingkat": "Gizi",
    "sheetName": "FT",
    "totalLantai": 2,
    "daftarLantai": [
      1,
      2
    ],
    "totalRuangan": 20,
    "koordinat": null
  },
  {
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "namaSingkat": "Pendidikan Teknik Bangunan",
    "sheetName": "FT",
    "totalLantai": 5,
    "daftarLantai": [
      1,
      2,
      3,
      4,
      5
    ],
    "totalRuangan": 66,
    "koordinat": null
  },
  {
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "namaSingkat": "FBS Bagian Seni",
    "sheetName": "FBS",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 56,
    "koordinat": null
  },
  {
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "namaSingkat": "FBS Gedung S2",
    "sheetName": "FBS",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 21,
    "koordinat": null
  },
  {
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "namaSingkat": "FBS Bagian Bahasa",
    "sheetName": "FBS",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 47,
    "koordinat": null
  },
  {
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "namaSingkat": "PPKn, Sejarah, Antropologi dan Geo",
    "sheetName": "FIS",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 45,
    "koordinat": null
  },
  {
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "namaSingkat": "FIS (027)",
    "sheetName": "FIS",
    "totalLantai": 2,
    "daftarLantai": [
      1,
      2
    ],
    "totalRuangan": 27,
    "koordinat": null
  },
  {
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "namaSingkat": "FIS (028)",
    "sheetName": "FIS",
    "totalLantai": 2,
    "daftarLantai": [
      1,
      2
    ],
    "totalRuangan": 25,
    "koordinat": null
  },
  {
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "namaSingkat": "Kantor Dekan dan Tata Usaha",
    "sheetName": "FIKK",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 49,
    "koordinat": null
  },
  {
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "namaSingkat": "Laboratorium",
    "sheetName": "FIKK",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 39,
    "koordinat": null
  },
  {
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "namaSingkat": "Gedung 33",
    "sheetName": "FIKK",
    "totalLantai": 1,
    "daftarLantai": [
      3
    ],
    "totalRuangan": 24,
    "koordinat": null
  },
  {
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "namaSingkat": "Gedung 35",
    "sheetName": "FEB",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 54,
    "koordinat": null
  },
  {
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "namaSingkat": "Gedung 36",
    "sheetName": "FEB",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 78,
    "koordinat": null
  },
  {
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "namaSingkat": "Gedung 37",
    "sheetName": "FIP",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 28,
    "koordinat": null
  },
  {
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "namaSingkat": "Gedung 38",
    "sheetName": "FIP",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 51,
    "koordinat": null
  },
  {
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "namaSingkat": "Gedung 39",
    "sheetName": "FIP",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 37,
    "koordinat": null
  },
  {
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "namaSingkat": "Praktikum Teknik Mesin",
    "sheetName": "FT",
    "totalLantai": 1,
    "daftarLantai": [
      1
    ],
    "totalRuangan": 14,
    "koordinat": null
  },
  {
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "namaSingkat": "Elektro",
    "sheetName": "FT",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 40,
    "koordinat": null
  },
  {
    "kodeGedung": "190",
    "namaGedung": "Gedung Kuliah Bersama H. Anif",
    "namaSingkat": "Kuliah Bersama H. Anif",
    "sheetName": "FIP",
    "totalLantai": 1,
    "daftarLantai": [
      1
    ],
    "totalRuangan": 10,
    "koordinat": null
  }
];

/**
 * Data Lengkap Ruangan (1403 Ruangan)
 */
export const dataRuangan = [
  {
    "id": 1,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "001.1.01",
    "namaRuangan": "Ruang Informasi",
    "koordinat": null
  },
  {
    "id": 2,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "001.1.03",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 3,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "001.1.04",
    "namaRuangan": "Toilet Disabilitas",
    "koordinat": null
  },
  {
    "id": 4,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "001.1.05",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 5,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "001.1.06",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 6,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "001.1.07",
    "namaRuangan": "Gudang Inventaris",
    "koordinat": null
  },
  {
    "id": 7,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "001.1.10",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 8,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "001.1.11",
    "namaRuangan": "Ruang Pelayanan BMN",
    "koordinat": null
  },
  {
    "id": 9,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 1,
    "ruangan": "xx",
    "kodeRuangan": "001.1.xx",
    "namaRuangan": "Ruang Arsip",
    "koordinat": null
  },
  {
    "id": 10,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 1,
    "ruangan": "xx",
    "kodeRuangan": "001.1.xx",
    "namaRuangan": "Pintu Khusus Pegawai/Dosen",
    "koordinat": null
  },
  {
    "id": 11,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 1,
    "ruangan": null,
    "kodeRuangan": "001.1",
    "namaRuangan": "Lift Sebelah Utara",
    "koordinat": null
  },
  {
    "id": 12,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "001.2.02",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 13,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "001.2.03",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 14,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "001.2.04",
    "namaRuangan": "Toilet Disabilitas",
    "koordinat": null
  },
  {
    "id": 15,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "001.2.05",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 16,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "001.2.06",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 17,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "001.2.08",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 18,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "001.2.09",
    "namaRuangan": "Ruang Wudhu Pria",
    "koordinat": null
  },
  {
    "id": 19,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "001.2.10",
    "namaRuangan": "Ruang Wudhu Wanita",
    "koordinat": null
  },
  {
    "id": 20,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "001.2.12",
    "namaRuangan": "Ruang Guru Besar",
    "koordinat": null
  },
  {
    "id": 21,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 2,
    "ruangan": "xx",
    "kodeRuangan": "001.2.xx",
    "namaRuangan": "Ruang BKD",
    "koordinat": null
  },
  {
    "id": 22,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 2,
    "ruangan": "xx",
    "kodeRuangan": "001.2.xx",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 23,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 2,
    "ruangan": null,
    "kodeRuangan": "001.2",
    "namaRuangan": "Lift Sebelah Utara",
    "koordinat": null
  },
  {
    "id": 24,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "001.3.01",
    "namaRuangan": "Ruang Aula A",
    "koordinat": null
  },
  {
    "id": 25,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "001.3.03",
    "namaRuangan": "Panel",
    "koordinat": null
  },
  {
    "id": 26,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "001.3.04",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 27,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "001.3.05",
    "namaRuangan": "Toilet Disabilitas",
    "koordinat": null
  },
  {
    "id": 28,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "001.3.06",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 29,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "001.3.07",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 30,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "001.3.10",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 31,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "001.3.12",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 32,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": 13,
    "kodeRuangan": "001.3.13",
    "namaRuangan": "Ruang Aula D",
    "koordinat": null
  },
  {
    "id": 33,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": "xx",
    "kodeRuangan": "001.3.xx",
    "namaRuangan": "Aula B",
    "koordinat": null
  },
  {
    "id": 34,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": "xx",
    "kodeRuangan": "001.3.xx",
    "namaRuangan": "Aula C",
    "koordinat": null
  },
  {
    "id": 35,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": "xx",
    "kodeRuangan": "001.3.xx",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 36,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "001.3",
    "namaRuangan": "Hall",
    "koordinat": null
  },
  {
    "id": 37,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "001.3",
    "namaRuangan": "Lift Sebelah Selatan",
    "koordinat": null
  },
  {
    "id": 38,
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "lantai": 4,
    "ruangan": null,
    "kodeRuangan": "001.4",
    "namaRuangan": "Roof Top",
    "koordinat": null
  },
  {
    "id": 39,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "002.1.01",
    "namaRuangan": "Ruang Administrasi Jurusan",
    "koordinat": null
  },
  {
    "id": 40,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "002.1.02",
    "namaRuangan": "Ruang Tunggu",
    "koordinat": null
  },
  {
    "id": 41,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "002.1.03",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 42,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "002.1.04",
    "namaRuangan": "Kamar Mandi Perempuan",
    "koordinat": null
  },
  {
    "id": 43,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "002.1.05",
    "namaRuangan": "Kamar Mandi Laki-laki",
    "koordinat": null
  },
  {
    "id": 44,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "002.1.06",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 45,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "002.1.07",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 46,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "002.1.08",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 47,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "002.1.09",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 48,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "002.1.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 49,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "002.1.11",
    "namaRuangan": "Ruang Ketua Kaprodi Matematika",
    "koordinat": null
  },
  {
    "id": 50,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "002.1.12",
    "namaRuangan": "Ruang Ketua Pendidikan Matematika",
    "koordinat": null
  },
  {
    "id": 51,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "002.1.13",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 52,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "002.1.14",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 53,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "002.2.01",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 54,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "002.2.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 55,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "002.2.03",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 56,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "002.2.04",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 57,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "002.2.05",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 58,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "002.2.06",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 59,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "002.2.07",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 60,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "002.2.08",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 61,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "002.2.09",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 62,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "002.2.10",
    "namaRuangan": "Ruang Akreditasi",
    "koordinat": null
  },
  {
    "id": 63,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "002.3.01",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 64,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "002.3.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 65,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "002.3.03",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 66,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "002.3.04",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 67,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "002.3.05",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 68,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "002.3.06",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 69,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "002.3.07",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 70,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "002.3.08",
    "namaRuangan": "Panel",
    "koordinat": null
  },
  {
    "id": 71,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "002.3.09",
    "namaRuangan": "Ruang Tempat Wudhu",
    "koordinat": null
  },
  {
    "id": 72,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "002.3.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 73,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "002.3.11",
    "namaRuangan": "Ruang Ujian",
    "koordinat": null
  },
  {
    "id": 74,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "002.3.12",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 75,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 3,
    "ruangan": 13,
    "kodeRuangan": "002.3.13",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 76,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 1,
    "kodeRuangan": "002.4.01",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 77,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 2,
    "kodeRuangan": "002.4.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 78,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 3,
    "kodeRuangan": "002.4.03",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 79,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 4,
    "kodeRuangan": "002.4.04",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 80,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 5,
    "kodeRuangan": "002.4.05",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 81,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 6,
    "kodeRuangan": "002.4.06",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 82,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 7,
    "kodeRuangan": "002.4.07",
    "namaRuangan": "Tempat Wudhu",
    "koordinat": null
  },
  {
    "id": 83,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 8,
    "kodeRuangan": "002.4.08",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 84,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 9,
    "kodeRuangan": "002.4.09",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 85,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 10,
    "kodeRuangan": "002.4.10",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 86,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 11,
    "kodeRuangan": "002.4.11",
    "namaRuangan": "Ruang Penguji",
    "koordinat": null
  },
  {
    "id": 87,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 12,
    "kodeRuangan": "002.4.12",
    "namaRuangan": "Ruang Mikroteaching",
    "koordinat": null
  },
  {
    "id": 88,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 13,
    "kodeRuangan": "002.4.13",
    "namaRuangan": "Ruang Microteaching",
    "koordinat": null
  },
  {
    "id": 89,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 14,
    "kodeRuangan": "002.4.14",
    "namaRuangan": "Ruang Penguji",
    "koordinat": null
  },
  {
    "id": 90,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 15,
    "kodeRuangan": "002.4.15",
    "namaRuangan": "Ruang Penguji",
    "koordinat": null
  },
  {
    "id": 91,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 16,
    "kodeRuangan": "002.4.16",
    "namaRuangan": "Ruang Microteaching",
    "koordinat": null
  },
  {
    "id": 92,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 17,
    "kodeRuangan": "002.4.17",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 93,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 4,
    "ruangan": 18,
    "kodeRuangan": "002.4.18",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 94,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 1,
    "kodeRuangan": "002.5.01",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 95,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 2,
    "kodeRuangan": "002.5.02",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 96,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 3,
    "kodeRuangan": "002.5.03",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 97,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 4,
    "kodeRuangan": "002.5.04",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 98,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 5,
    "kodeRuangan": "002.5.05",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 99,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 6,
    "kodeRuangan": "002.5.06",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 100,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 7,
    "kodeRuangan": "002.5.07",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 101,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 8,
    "kodeRuangan": "002.5.08",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 102,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 9,
    "kodeRuangan": "002.5.09",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 103,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 10,
    "kodeRuangan": "002.5.10",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 104,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 11,
    "kodeRuangan": "002.5.11",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 105,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 12,
    "kodeRuangan": "002.5.12",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 106,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 5,
    "ruangan": 13,
    "kodeRuangan": "002.5.13",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 107,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 1,
    "kodeRuangan": "002.6.01",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 108,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 2,
    "kodeRuangan": "002.6.02",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 109,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 3,
    "kodeRuangan": "002.6.03",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 110,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 4,
    "kodeRuangan": "002.6.04",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 111,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 5,
    "kodeRuangan": "002.6.05",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 112,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 6,
    "kodeRuangan": "002.6.06",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 113,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 7,
    "kodeRuangan": "002.6.07",
    "namaRuangan": "Tempat Wudhu",
    "koordinat": null
  },
  {
    "id": 114,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 8,
    "kodeRuangan": "002.6.08",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 115,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 9,
    "kodeRuangan": "002.6.09",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 116,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 10,
    "kodeRuangan": "002.6.10",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 117,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 11,
    "kodeRuangan": "002.6.11",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 118,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 12,
    "kodeRuangan": "002.6.12",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 119,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 13,
    "kodeRuangan": "002.6.13",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 120,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 6,
    "ruangan": 14,
    "kodeRuangan": "002.6.14",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 121,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 7,
    "ruangan": 1,
    "kodeRuangan": "002.7.01",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 122,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 7,
    "ruangan": 2,
    "kodeRuangan": "002.7.02",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 123,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 7,
    "ruangan": 3,
    "kodeRuangan": "002.7.03",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 124,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 7,
    "ruangan": 4,
    "kodeRuangan": "002.7.04",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 125,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 7,
    "ruangan": 5,
    "kodeRuangan": "002.7.05",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 126,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 7,
    "ruangan": 6,
    "kodeRuangan": "002.7.06",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 127,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 7,
    "ruangan": 7,
    "kodeRuangan": "002.7.07",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 128,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 7,
    "ruangan": 8,
    "kodeRuangan": "002.7.08",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 129,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 7,
    "ruangan": 9,
    "kodeRuangan": "002.7.09",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 130,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 7,
    "ruangan": 10,
    "kodeRuangan": "002.7.10",
    "namaRuangan": "Ruang Baca",
    "koordinat": null
  },
  {
    "id": 131,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 7,
    "ruangan": 11,
    "kodeRuangan": "002.7.11",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 132,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 7,
    "ruangan": 12,
    "kodeRuangan": "002.7.12",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 133,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 8,
    "ruangan": 1,
    "kodeRuangan": "002.8.01",
    "namaRuangan": "Ruang Himpunan Mahasiswa Jurusan",
    "koordinat": null
  },
  {
    "id": 134,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 8,
    "ruangan": 2,
    "kodeRuangan": "002.8.02",
    "namaRuangan": "Koridor (ditutup)",
    "koordinat": null
  },
  {
    "id": 135,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 8,
    "ruangan": 14,
    "kodeRuangan": "002.8.14",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 136,
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "lantai": 8,
    "ruangan": 15,
    "kodeRuangan": "002.8.15",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 137,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "003.1.01",
    "namaRuangan": "Ruang Administrasi Jurusan",
    "koordinat": null
  },
  {
    "id": 138,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "003.1.02",
    "namaRuangan": "Ruang Tunggu",
    "koordinat": null
  },
  {
    "id": 139,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "003.1.03",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 140,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "003.1.04",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 141,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "003.1.05",
    "namaRuangan": "Toilet Dosen A",
    "koordinat": null
  },
  {
    "id": 142,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "003.1.06",
    "namaRuangan": "Toilet Dosen B",
    "koordinat": null
  },
  {
    "id": 143,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "003.1.07",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 144,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "003.1.08",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 145,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "003.1.09",
    "namaRuangan": "Ruang Control",
    "koordinat": null
  },
  {
    "id": 146,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "003.1.10",
    "namaRuangan": "Ruang Kepala Lab Kimia",
    "koordinat": null
  },
  {
    "id": 147,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "003.1.11",
    "namaRuangan": "Ruang Ketua Prodi Kimia",
    "koordinat": null
  },
  {
    "id": 148,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "003.1.12",
    "namaRuangan": "Ruang Ketua Prodi Pendidikan Kimia",
    "koordinat": null
  },
  {
    "id": 149,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "003.1.13",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 150,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "003.1.14",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 151,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": 15,
    "kodeRuangan": "003.1.15",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 152,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 1,
    "ruangan": null,
    "kodeRuangan": "003.1",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 153,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "003.2.01",
    "namaRuangan": "Ruang Penguji A",
    "koordinat": null
  },
  {
    "id": 154,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "003.2.02",
    "namaRuangan": "Ruang Micro Teaching A",
    "koordinat": null
  },
  {
    "id": 155,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "003.2.03",
    "namaRuangan": "Ruang Mikroteaching B",
    "koordinat": null
  },
  {
    "id": 156,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "003.2.04",
    "namaRuangan": "Ruang Penguji B",
    "koordinat": null
  },
  {
    "id": 157,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "003.2.05",
    "namaRuangan": "Ruang Penguji C",
    "koordinat": null
  },
  {
    "id": 158,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "003.2.06",
    "namaRuangan": "Ruang Microteaching C",
    "koordinat": null
  },
  {
    "id": 159,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "003.2.07",
    "namaRuangan": "Ruang Ketua Prodi S2 Kimia",
    "koordinat": null
  },
  {
    "id": 160,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "003.2.08",
    "namaRuangan": "Ruang Ketua Prodi S2 Pendidikan Kimia",
    "koordinat": null
  },
  {
    "id": 161,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "003.2.09",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 162,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "003.2.10",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 163,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "003.2.11",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 164,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "003.2.12",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 165,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 13,
    "kodeRuangan": "003.2.13",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 166,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 14,
    "kodeRuangan": "003.2.14",
    "namaRuangan": "Ruang Rapat Jurusan",
    "koordinat": null
  },
  {
    "id": 167,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 15,
    "kodeRuangan": "003.2.15",
    "namaRuangan": "Ruang Penguji D",
    "koordinat": null
  },
  {
    "id": 168,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 16,
    "kodeRuangan": "003.2.16",
    "namaRuangan": "Ruang Microteaching D",
    "koordinat": null
  },
  {
    "id": 169,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 17,
    "kodeRuangan": "003.2.17",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 170,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 18,
    "kodeRuangan": "003.2.18",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 171,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": 19,
    "kodeRuangan": "003.2.19",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 172,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 2,
    "ruangan": null,
    "kodeRuangan": "003.2",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 173,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "003.3.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 174,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "003.3.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 175,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "003.3.03",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 176,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "003.3.04",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 177,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "003.3.05",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 178,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "003.3.07",
    "namaRuangan": "Toilet Difabel",
    "koordinat": null
  },
  {
    "id": 179,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "003.3.08",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 180,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "003.3.09",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 181,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "003.3.10",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 182,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "003.3.11",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 183,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "003.3",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 184,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 4,
    "ruangan": 1,
    "kodeRuangan": "003.4.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 185,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 4,
    "ruangan": 2,
    "kodeRuangan": "003.4.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 186,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 4,
    "ruangan": 3,
    "kodeRuangan": "003.4.03",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 187,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 4,
    "ruangan": 4,
    "kodeRuangan": "003.4.04",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 188,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 4,
    "ruangan": 5,
    "kodeRuangan": "003.4.05",
    "namaRuangan": "Tempat Wudhu",
    "koordinat": null
  },
  {
    "id": 189,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 4,
    "ruangan": 6,
    "kodeRuangan": "003.4.06",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 190,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 4,
    "ruangan": 7,
    "kodeRuangan": "003.4.07",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 191,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 4,
    "ruangan": 8,
    "kodeRuangan": "003.4.08",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 192,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 4,
    "ruangan": 9,
    "kodeRuangan": "003.4.09",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 193,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 4,
    "ruangan": 10,
    "kodeRuangan": "003.4.10",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 194,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 4,
    "ruangan": null,
    "kodeRuangan": "003.4",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 195,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 4,
    "ruangan": null,
    "kodeRuangan": "003.4",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 196,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 5,
    "ruangan": 1,
    "kodeRuangan": "003.5.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 197,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 5,
    "ruangan": 2,
    "kodeRuangan": "003.5.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 198,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 5,
    "ruangan": 3,
    "kodeRuangan": "003.5.03",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 199,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 5,
    "ruangan": 4,
    "kodeRuangan": "003.5.04",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 200,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 5,
    "ruangan": 5,
    "kodeRuangan": "003.5.05",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 201,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 5,
    "ruangan": 6,
    "kodeRuangan": "003.5.06",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 202,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 5,
    "ruangan": 7,
    "kodeRuangan": "003.5.07",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 203,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 5,
    "ruangan": 8,
    "kodeRuangan": "003.5.08",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 204,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 5,
    "ruangan": 9,
    "kodeRuangan": "003.5.09",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 205,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 5,
    "ruangan": 10,
    "kodeRuangan": "003.5.10",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 206,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 5,
    "ruangan": 11,
    "kodeRuangan": "003.5.11",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 207,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 5,
    "ruangan": null,
    "kodeRuangan": "003.5",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 208,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 6,
    "ruangan": 1,
    "kodeRuangan": "003.6.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 209,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 6,
    "ruangan": 2,
    "kodeRuangan": "003.6.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 210,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 6,
    "ruangan": 3,
    "kodeRuangan": "003.6.03",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 211,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 6,
    "ruangan": 4,
    "kodeRuangan": "003.6.04",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 212,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 6,
    "ruangan": 5,
    "kodeRuangan": "003.6.05",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 213,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 6,
    "ruangan": 6,
    "kodeRuangan": "003.6.06",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 214,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 6,
    "ruangan": 7,
    "kodeRuangan": "003.6.07",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 215,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 6,
    "ruangan": 8,
    "kodeRuangan": "003.6.08",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 216,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 6,
    "ruangan": 9,
    "kodeRuangan": "003.6.09",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 217,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 6,
    "ruangan": 10,
    "kodeRuangan": "003.6.10",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 218,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 6,
    "ruangan": null,
    "kodeRuangan": "003.6",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 219,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 7,
    "ruangan": 1,
    "kodeRuangan": "003.7.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 220,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 7,
    "ruangan": 2,
    "kodeRuangan": "003.7.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 221,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 7,
    "ruangan": 3,
    "kodeRuangan": "003.7.03",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 222,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 7,
    "ruangan": 4,
    "kodeRuangan": "003.7.04",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 223,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 7,
    "ruangan": 5,
    "kodeRuangan": "003.7.05",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 224,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 7,
    "ruangan": 6,
    "kodeRuangan": "003.7.06",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 225,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 7,
    "ruangan": 7,
    "kodeRuangan": "003.7.07",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 226,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 7,
    "ruangan": 8,
    "kodeRuangan": "003.7.08",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 227,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 7,
    "ruangan": 9,
    "kodeRuangan": "003.7.09",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 228,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 7,
    "ruangan": 10,
    "kodeRuangan": "003.7.10",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 229,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 7,
    "ruangan": "xx",
    "kodeRuangan": "003.7.xx",
    "namaRuangan": "Ruang Janitor",
    "koordinat": null
  },
  {
    "id": 230,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 7,
    "ruangan": null,
    "kodeRuangan": "003.7",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 231,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 8,
    "ruangan": 1,
    "kodeRuangan": "003.8.01",
    "namaRuangan": "Ruang Diskusi",
    "koordinat": null
  },
  {
    "id": 232,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 8,
    "ruangan": 2,
    "kodeRuangan": "003.8.02",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 233,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 8,
    "ruangan": 3,
    "kodeRuangan": "003.8.03",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 234,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 8,
    "ruangan": 4,
    "kodeRuangan": "003.8.04",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 235,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 8,
    "ruangan": 5,
    "kodeRuangan": "003.8.05",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 236,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 8,
    "ruangan": null,
    "kodeRuangan": "003.8",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 237,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 9,
    "ruangan": 1,
    "kodeRuangan": "003.9.01",
    "namaRuangan": "Ruang Diskusi",
    "koordinat": null
  },
  {
    "id": 238,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 9,
    "ruangan": 2,
    "kodeRuangan": "003.9.02",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 239,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 9,
    "ruangan": 3,
    "kodeRuangan": "003.9.03",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 240,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 9,
    "ruangan": 4,
    "kodeRuangan": "003.9.04",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 241,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 9,
    "ruangan": 5,
    "kodeRuangan": "003.9.05",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 242,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 9,
    "ruangan": null,
    "kodeRuangan": "003.9",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 243,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 10,
    "ruangan": 1,
    "kodeRuangan": "003.10.01",
    "namaRuangan": "Ruang Komunitas Mahasiswa",
    "koordinat": null
  },
  {
    "id": 244,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 10,
    "ruangan": 2,
    "kodeRuangan": "003.10.02",
    "namaRuangan": "Ruang Pre Function",
    "koordinat": null
  },
  {
    "id": 245,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 10,
    "ruangan": 3,
    "kodeRuangan": "003.10.03",
    "namaRuangan": "Ruang Serbaguna",
    "koordinat": null
  },
  {
    "id": 246,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 10,
    "ruangan": 4,
    "kodeRuangan": "003.10.04",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 247,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 10,
    "ruangan": 5,
    "kodeRuangan": "003.10.05",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 248,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 10,
    "ruangan": 6,
    "kodeRuangan": "003.10.06",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 249,
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "lantai": 10,
    "ruangan": null,
    "kodeRuangan": "003.10",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 250,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "004.1.01",
    "namaRuangan": "Ruang Administrasi Jurusan",
    "koordinat": null
  },
  {
    "id": 251,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "004.1.02",
    "namaRuangan": "Ruang Tunggu",
    "koordinat": null
  },
  {
    "id": 252,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "004.1.03",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 253,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "004.1.04",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 254,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "004.1.05",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 255,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "004.1.06",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 256,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "004.1.07",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 257,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "004.1.08",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 258,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "004.1.09",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 259,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "004.1.10",
    "namaRuangan": "Ruang Rapat Jurusan",
    "koordinat": null
  },
  {
    "id": 260,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "004.1.11",
    "namaRuangan": "Ruang Kepala Prodi Pendidikan Fisika",
    "koordinat": null
  },
  {
    "id": 261,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "004.1.12",
    "namaRuangan": "Ruang Kepala Prodi Fisika",
    "koordinat": null
  },
  {
    "id": 262,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "004.1.13",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 263,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "004.1.14",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 264,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "004.2.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 265,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "004.2.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 266,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "004.2.03",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 267,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "004.2.04",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 268,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "004.2.05",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 269,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "004.2.06",
    "namaRuangan": "Toilet Difable",
    "koordinat": null
  },
  {
    "id": 270,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "004.2.07",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 271,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "004.2.08",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 272,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "004.2.09",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 273,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "004.2.10",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 274,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "004.2.11",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 275,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "004.3.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 276,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "004.3.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 277,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "004.3.03",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 278,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "004.3.04",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 279,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "004.3.05",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 280,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "004.3.06",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 281,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "004.3.07",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 282,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "004.3.08",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 283,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "004.3.09",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 284,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "004.3.10",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 285,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "004.3.11",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 286,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "004.3.12",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 287,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 1,
    "kodeRuangan": "004.4.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 288,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 2,
    "kodeRuangan": "004.4.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 289,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 4,
    "kodeRuangan": "004.4.04",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 290,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 5,
    "kodeRuangan": "004.4.05",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 291,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 6,
    "kodeRuangan": "004.4.06",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 292,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 7,
    "kodeRuangan": "004.4.07",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 293,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 8,
    "kodeRuangan": "004.4.08",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 294,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 9,
    "kodeRuangan": "004.4.09",
    "namaRuangan": "Ruang Penguji A",
    "koordinat": null
  },
  {
    "id": 295,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 10,
    "kodeRuangan": "004.4.10",
    "namaRuangan": "Ruang Micro Teaching A",
    "koordinat": null
  },
  {
    "id": 296,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 11,
    "kodeRuangan": "004.4.11",
    "namaRuangan": "Ruang Micro Teaching B",
    "koordinat": null
  },
  {
    "id": 297,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 12,
    "kodeRuangan": "004.4.12",
    "namaRuangan": "Ruang Penguji B",
    "koordinat": null
  },
  {
    "id": 298,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 13,
    "kodeRuangan": "004.4.13",
    "namaRuangan": "Ruang Penguji C",
    "koordinat": null
  },
  {
    "id": 299,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 14,
    "kodeRuangan": "004.4.14",
    "namaRuangan": "Ruang Microteaching C",
    "koordinat": null
  },
  {
    "id": 300,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 15,
    "kodeRuangan": "004.4.15",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 301,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 4,
    "ruangan": 16,
    "kodeRuangan": "004.4.16",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 302,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 5,
    "ruangan": 1,
    "kodeRuangan": "004.5.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 303,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 5,
    "ruangan": 2,
    "kodeRuangan": "004.5.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 304,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 5,
    "ruangan": 3,
    "kodeRuangan": "004.5.03",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 305,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 5,
    "ruangan": 4,
    "kodeRuangan": "004.5.04",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 306,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 5,
    "ruangan": 5,
    "kodeRuangan": "004.5.05",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 307,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 5,
    "ruangan": 6,
    "kodeRuangan": "004.5.06",
    "namaRuangan": "Ruang Control",
    "koordinat": null
  },
  {
    "id": 308,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 5,
    "ruangan": 7,
    "kodeRuangan": "004.5.07",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 309,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 5,
    "ruangan": 8,
    "kodeRuangan": "004.5.08",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 310,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 5,
    "ruangan": 9,
    "kodeRuangan": "004.5.09",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 311,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 5,
    "ruangan": 10,
    "kodeRuangan": "004.5.10",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 312,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 5,
    "ruangan": 11,
    "kodeRuangan": "004.5.11",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 313,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 5,
    "ruangan": 12,
    "kodeRuangan": "004.5.12",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 314,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 1,
    "kodeRuangan": "004.6.01",
    "namaRuangan": "Ruang Dosen A",
    "koordinat": null
  },
  {
    "id": 315,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 2,
    "kodeRuangan": "004.6.02",
    "namaRuangan": "Ruang Dosen B",
    "koordinat": null
  },
  {
    "id": 316,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 3,
    "kodeRuangan": "004.6.03",
    "namaRuangan": "Ruang Dosen C",
    "koordinat": null
  },
  {
    "id": 317,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 4,
    "kodeRuangan": "004.6.04",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 318,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 5,
    "kodeRuangan": "004.6.05",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 319,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 6,
    "kodeRuangan": "004.6.06",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 320,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 7,
    "kodeRuangan": "004.6.07",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 321,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 8,
    "kodeRuangan": "004.6.08",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 322,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 9,
    "kodeRuangan": "004.6.09",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 323,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 10,
    "kodeRuangan": "004.6.10",
    "namaRuangan": "Ruang Dosen D",
    "koordinat": null
  },
  {
    "id": 324,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 11,
    "kodeRuangan": "004.6.11",
    "namaRuangan": "Ruang Dosen E",
    "koordinat": null
  },
  {
    "id": 325,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 12,
    "kodeRuangan": "004.6.12",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 326,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 6,
    "ruangan": 13,
    "kodeRuangan": "004.6.13",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 327,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 1,
    "kodeRuangan": "004.7.01",
    "namaRuangan": "Ruang Dosen A",
    "koordinat": null
  },
  {
    "id": 328,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 2,
    "kodeRuangan": "004.7.02",
    "namaRuangan": "Ruang Dosen B",
    "koordinat": null
  },
  {
    "id": 329,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 3,
    "kodeRuangan": "004.7.03",
    "namaRuangan": "Ruang Dosen C",
    "koordinat": null
  },
  {
    "id": 330,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 4,
    "kodeRuangan": "004.7.04",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 331,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 5,
    "kodeRuangan": "004.7.05",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 332,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 6,
    "kodeRuangan": "004.7.06",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 333,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 7,
    "kodeRuangan": "004.7.07",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 334,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 8,
    "kodeRuangan": "004.7.08",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 335,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 9,
    "kodeRuangan": "004.7.09",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 336,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 10,
    "kodeRuangan": "004.7.10",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 337,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 11,
    "kodeRuangan": "004.7.11",
    "namaRuangan": "Ruang Dosen D",
    "koordinat": null
  },
  {
    "id": 338,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 12,
    "kodeRuangan": "004.7.12",
    "namaRuangan": "Ruang Dosen E",
    "koordinat": null
  },
  {
    "id": 339,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 13,
    "kodeRuangan": "004.7.13",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 340,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 7,
    "ruangan": 14,
    "kodeRuangan": "004.7.14",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 341,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 8,
    "ruangan": 1,
    "kodeRuangan": "004.8.01",
    "namaRuangan": "Ruang Komunitas",
    "koordinat": null
  },
  {
    "id": 342,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 8,
    "ruangan": 2,
    "kodeRuangan": "004.8.02",
    "namaRuangan": "Ruang Pre Function",
    "koordinat": null
  },
  {
    "id": 343,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 8,
    "ruangan": 3,
    "kodeRuangan": "004.8.03",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 344,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 8,
    "ruangan": 4,
    "kodeRuangan": "004.8.04",
    "namaRuangan": "Ruang Serbaguna",
    "koordinat": null
  },
  {
    "id": 345,
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "lantai": 8,
    "ruangan": 5,
    "kodeRuangan": "004.8.05",
    "namaRuangan": "Lift",
    "koordinat": null
  },
  {
    "id": 346,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "005.1.01",
    "namaRuangan": "Ruang Administrasi Jurusan",
    "koordinat": null
  },
  {
    "id": 347,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "005.1.02",
    "namaRuangan": "Ruang Tunggu",
    "koordinat": null
  },
  {
    "id": 348,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": "02.1",
    "kodeRuangan": "005.1.02.1",
    "namaRuangan": "Ruang Sekretaris Jurusan",
    "koordinat": null
  },
  {
    "id": 349,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": "02.2",
    "kodeRuangan": "005.1.02.2",
    "namaRuangan": "Ruang Ketua Jurusan",
    "koordinat": null
  },
  {
    "id": 350,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": "02.3",
    "kodeRuangan": "005.1.02.3",
    "namaRuangan": "Ruang Rapat Fungsionaris",
    "koordinat": null
  },
  {
    "id": 351,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "005.1.03",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 352,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "005.1.04",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 353,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "005.1.05",
    "namaRuangan": "Toilet Dosen A",
    "koordinat": null
  },
  {
    "id": 354,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "005.1.06",
    "namaRuangan": "Toilet Dosen B",
    "koordinat": null
  },
  {
    "id": 355,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "005.1.07",
    "namaRuangan": "Panel",
    "koordinat": null
  },
  {
    "id": 356,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "005.1.08",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 357,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "005.1.09",
    "namaRuangan": "Ruang Control",
    "koordinat": null
  },
  {
    "id": 358,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "005.1.10",
    "namaRuangan": "Ruang Kaprodi Pendidikan Biologi",
    "koordinat": null
  },
  {
    "id": 359,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "005.1.11",
    "namaRuangan": "Ruang Kaprodi Pendidikan IPA",
    "koordinat": null
  },
  {
    "id": 360,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "005.1.12",
    "namaRuangan": "Ruang Kaprodi Biologi",
    "koordinat": null
  },
  {
    "id": 361,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "005.1.13",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 362,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "005.1.14",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 363,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 1,
    "ruangan": 15,
    "kodeRuangan": "005.1.15",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 364,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "005.2.01",
    "namaRuangan": "Ruang Penguji A",
    "koordinat": null
  },
  {
    "id": 365,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "005.2.02",
    "namaRuangan": "Ruang Mikroteaching A",
    "koordinat": null
  },
  {
    "id": 366,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "005.2.03",
    "namaRuangan": "Ruang Mikroteaching B",
    "koordinat": null
  },
  {
    "id": 367,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "005.2.04",
    "namaRuangan": "Ruang Penguji B",
    "koordinat": null
  },
  {
    "id": 368,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "005.2.05",
    "namaRuangan": "Ruang Penguji C",
    "koordinat": null
  },
  {
    "id": 369,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "005.2.06",
    "namaRuangan": "Mikroteaching C",
    "koordinat": null
  },
  {
    "id": 370,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "005.2.07",
    "namaRuangan": "Ruang Kaprodi S2 Pendidikan Biologi",
    "koordinat": null
  },
  {
    "id": 371,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "005.2.08",
    "namaRuangan": "Ruang Baca",
    "koordinat": null
  },
  {
    "id": 372,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "005.2.09",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 373,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "005.2.10",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 374,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "005.2.11",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 375,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "005.2.12",
    "namaRuangan": "Tempat Wudhu",
    "koordinat": null
  },
  {
    "id": 376,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 14,
    "kodeRuangan": "005.2.14",
    "namaRuangan": "Ruang Rapat Jurusan",
    "koordinat": null
  },
  {
    "id": 377,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 15,
    "kodeRuangan": "005.2.15",
    "namaRuangan": "Ruang Penguji D",
    "koordinat": null
  },
  {
    "id": 378,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 16,
    "kodeRuangan": "005.2.16",
    "namaRuangan": "Ruang Mikroteaching D",
    "koordinat": null
  },
  {
    "id": 379,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 17,
    "kodeRuangan": "005.2.17",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 380,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 18,
    "kodeRuangan": "005.2.18",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 381,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 2,
    "ruangan": 19,
    "kodeRuangan": "005.2.19",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 382,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "005.3.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 383,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "005.3.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 384,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "005.3.03",
    "namaRuangan": "Toilet Cewek",
    "koordinat": null
  },
  {
    "id": 385,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "005.3.04",
    "namaRuangan": "Toilet Cowok",
    "koordinat": null
  },
  {
    "id": 386,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "005.3.05",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 387,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "005.3.07",
    "namaRuangan": "Toilet Difabel",
    "koordinat": null
  },
  {
    "id": 388,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "005.3.08",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 389,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "005.3.09",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 390,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "005.3.10",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 391,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "005.3.11",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 392,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 4,
    "ruangan": 1,
    "kodeRuangan": "005.4.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 393,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 4,
    "ruangan": 2,
    "kodeRuangan": "005.4.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 394,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 4,
    "ruangan": 3,
    "kodeRuangan": "005.4.03",
    "namaRuangan": "Toilet Cewek",
    "koordinat": null
  },
  {
    "id": 395,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 4,
    "ruangan": 4,
    "kodeRuangan": "005.4.04",
    "namaRuangan": "Toilet Cowok",
    "koordinat": null
  },
  {
    "id": 396,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 4,
    "ruangan": 5,
    "kodeRuangan": "005.4.05",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 397,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 4,
    "ruangan": 6,
    "kodeRuangan": "005.4.06",
    "namaRuangan": "Tempat Wudhu",
    "koordinat": null
  },
  {
    "id": 398,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 4,
    "ruangan": 7,
    "kodeRuangan": "005.4.07",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 399,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 4,
    "ruangan": 8,
    "kodeRuangan": "005.4.08",
    "namaRuangan": "Tangga Darurat",
    "koordinat": null
  },
  {
    "id": 400,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 4,
    "ruangan": 9,
    "kodeRuangan": "005.4.09",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 401,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 4,
    "ruangan": 10,
    "kodeRuangan": "005.4.10",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 402,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 5,
    "ruangan": 1,
    "kodeRuangan": "005.5.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 403,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 5,
    "ruangan": 2,
    "kodeRuangan": "005.5.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 404,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 5,
    "ruangan": 3,
    "kodeRuangan": "005.5.03",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 405,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 5,
    "ruangan": 4,
    "kodeRuangan": "005.5.04",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 406,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 5,
    "ruangan": 5,
    "kodeRuangan": "005.5.05",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 407,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 5,
    "ruangan": 8,
    "kodeRuangan": "005.5.08",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 408,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 5,
    "ruangan": 9,
    "kodeRuangan": "005.5.09",
    "namaRuangan": "Tangga",
    "koordinat": null
  },
  {
    "id": 409,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 5,
    "ruangan": 10,
    "kodeRuangan": "005.5.10",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 410,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 5,
    "ruangan": 11,
    "kodeRuangan": "005.5.11",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 411,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 6,
    "ruangan": 1,
    "kodeRuangan": "005.6.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 412,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 6,
    "ruangan": 2,
    "kodeRuangan": "005.6.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 413,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 6,
    "ruangan": 3,
    "kodeRuangan": "005.6.03",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 414,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 6,
    "ruangan": 4,
    "kodeRuangan": "005.6.04",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 415,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 6,
    "ruangan": 6,
    "kodeRuangan": "005.6.06",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 416,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 6,
    "ruangan": 7,
    "kodeRuangan": "005.6.07",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 417,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 6,
    "ruangan": 8,
    "kodeRuangan": "005.6.08",
    "namaRuangan": "Tangga",
    "koordinat": null
  },
  {
    "id": 418,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 6,
    "ruangan": 9,
    "kodeRuangan": "005.6.09",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 419,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 6,
    "ruangan": 10,
    "kodeRuangan": "005.6.10",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 420,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 7,
    "ruangan": 1,
    "kodeRuangan": "005.7.01",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 421,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 7,
    "ruangan": 2,
    "kodeRuangan": "005.7.02",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 422,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 7,
    "ruangan": 3,
    "kodeRuangan": "005.7.03",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 423,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 7,
    "ruangan": 4,
    "kodeRuangan": "005.7.04",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 424,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 7,
    "ruangan": 5,
    "kodeRuangan": "005.7.05",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 425,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 7,
    "ruangan": 7,
    "kodeRuangan": "005.7.07",
    "namaRuangan": "Ruang Kelas",
    "koordinat": null
  },
  {
    "id": 426,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 7,
    "ruangan": 8,
    "kodeRuangan": "005.7.08",
    "namaRuangan": "Tangga",
    "koordinat": null
  },
  {
    "id": 427,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 7,
    "ruangan": 9,
    "kodeRuangan": "005.7.09",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 428,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 7,
    "ruangan": 10,
    "kodeRuangan": "005.7.10",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 429,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 8,
    "ruangan": 1,
    "kodeRuangan": "005.8.01",
    "namaRuangan": "Ruang Diskusi",
    "koordinat": null
  },
  {
    "id": 430,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 8,
    "ruangan": 2,
    "kodeRuangan": "005.8.02",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 431,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 8,
    "ruangan": 3,
    "kodeRuangan": "005.8.03",
    "namaRuangan": "Tangga",
    "koordinat": null
  },
  {
    "id": 432,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 8,
    "ruangan": 4,
    "kodeRuangan": "005.8.04",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 433,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 8,
    "ruangan": 5,
    "kodeRuangan": "005.8.05",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 434,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 9,
    "ruangan": 1,
    "kodeRuangan": "005.9.01",
    "namaRuangan": "Ruang Diskusi",
    "koordinat": null
  },
  {
    "id": 435,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 9,
    "ruangan": 2,
    "kodeRuangan": "005.9.02",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 436,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 9,
    "ruangan": 3,
    "kodeRuangan": "005.9.03",
    "namaRuangan": "Tangga",
    "koordinat": null
  },
  {
    "id": 437,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 9,
    "ruangan": 4,
    "kodeRuangan": "005.9.04",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 438,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 9,
    "ruangan": 5,
    "kodeRuangan": "005.9.05",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 439,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 10,
    "ruangan": 1,
    "kodeRuangan": "005.10.01",
    "namaRuangan": "Ruang Komunitas Mahasiswa",
    "koordinat": null
  },
  {
    "id": 440,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 10,
    "ruangan": 2,
    "kodeRuangan": "005.10.02",
    "namaRuangan": "Ruang Pre Function",
    "koordinat": null
  },
  {
    "id": 441,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 10,
    "ruangan": 3,
    "kodeRuangan": "005.10.03",
    "namaRuangan": "Ruang Serbaguna",
    "koordinat": null
  },
  {
    "id": 442,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 10,
    "ruangan": 4,
    "kodeRuangan": "005.10.04",
    "namaRuangan": "Tangga",
    "koordinat": null
  },
  {
    "id": 443,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 10,
    "ruangan": 5,
    "kodeRuangan": "005.10.05",
    "namaRuangan": "Lift Mahasiswa",
    "koordinat": null
  },
  {
    "id": 444,
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "lantai": 10,
    "ruangan": 6,
    "kodeRuangan": "005.10.06",
    "namaRuangan": "Lift Dosen",
    "koordinat": null
  },
  {
    "id": 445,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "006.1.01 A",
    "namaRuangan": "Ruang",
    "koordinat": null
  },
  {
    "id": 446,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "006.1.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 447,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "006.1.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 448,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "006.1.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 449,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "006.1.05",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 450,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "006.1.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 451,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "006.1.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 452,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "006.1.08",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 453,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "006.1.09",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 454,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "006.1.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 455,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "006.2.01 A",
    "namaRuangan": "Billing Office",
    "koordinat": null
  },
  {
    "id": 456,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "006.2.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 457,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "006.2.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 458,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "006.2.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 459,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "006.2.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 460,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "006.2.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 461,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "006.2.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 462,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "006.2.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 463,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "006.2.08",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 464,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "006.2.09",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 465,
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "006.2.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 466,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "007.1.01",
    "namaRuangan": "Ruang Penelitian Kimia Fisika dan Anorganik",
    "koordinat": null
  },
  {
    "id": 467,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "007.1.02",
    "namaRuangan": "Ruang Praktikum Kimia Umum",
    "koordinat": null
  },
  {
    "id": 468,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "007.1.03",
    "namaRuangan": "Ruang",
    "koordinat": null
  },
  {
    "id": 469,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "007.1.06",
    "namaRuangan": "Ruang Persiapan Lt. 1 dan Dapur",
    "koordinat": null
  },
  {
    "id": 470,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "007.1.08",
    "namaRuangan": "Ruang Praktikum Kimia Umum",
    "koordinat": null
  },
  {
    "id": 471,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "007.1.11",
    "namaRuangan": "Ruang Seminar Lab Kimia",
    "koordinat": null
  },
  {
    "id": 472,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "007.1.14",
    "namaRuangan": "Ruang Penelitian",
    "koordinat": null
  },
  {
    "id": 473,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 1,
    "ruangan": 15,
    "kodeRuangan": "007.1.15",
    "namaRuangan": "Ruang Instrumen AAS",
    "koordinat": null
  },
  {
    "id": 474,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 1,
    "ruangan": 16,
    "kodeRuangan": "007.1.16",
    "namaRuangan": "Ruang Asisten Praktikum Kimia Umum",
    "koordinat": null
  },
  {
    "id": 475,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 1,
    "ruangan": "xx",
    "kodeRuangan": "007.1.xx",
    "namaRuangan": "Ruang",
    "koordinat": null
  },
  {
    "id": 476,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 1,
    "ruangan": null,
    "kodeRuangan": "007.1",
    "namaRuangan": "Hall",
    "koordinat": null
  },
  {
    "id": 477,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "007.2.01",
    "namaRuangan": "Ruang Praktikum Kimia Fisika",
    "koordinat": null
  },
  {
    "id": 478,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "007.2.02",
    "namaRuangan": "Ruang Penelitian Kimia Komputasi",
    "koordinat": null
  },
  {
    "id": 479,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "007.2.03",
    "namaRuangan": "Ruang Praktikum Komputer",
    "koordinat": null
  },
  {
    "id": 480,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "007.2.07",
    "namaRuangan": "Ruang Persiapan Lt. 2",
    "koordinat": null
  },
  {
    "id": 481,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "007.2.10",
    "namaRuangan": "Ruang Praktikum Biokimia",
    "koordinat": null
  },
  {
    "id": 482,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "007.2.11",
    "namaRuangan": "Ruang Kepala Laboratorium",
    "koordinat": null
  },
  {
    "id": 483,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "007.2.12",
    "namaRuangan": "Ruang Praktikum Kimia Anorganik",
    "koordinat": null
  },
  {
    "id": 484,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 2,
    "ruangan": 14,
    "kodeRuangan": "007.2.14",
    "namaRuangan": "Ruang Instrumen GC dan HAL",
    "koordinat": null
  },
  {
    "id": 485,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 2,
    "ruangan": 15,
    "kodeRuangan": "007.2.15",
    "namaRuangan": "Ruang Asisten Praktikum Kimia Fisika dan Anorganik",
    "koordinat": null
  },
  {
    "id": 486,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 2,
    "ruangan": 16,
    "kodeRuangan": "007.2.16",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 487,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 2,
    "ruangan": "xx",
    "kodeRuangan": "007.2.xx",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 488,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 2,
    "ruangan": null,
    "kodeRuangan": "007.2",
    "namaRuangan": "Hall",
    "koordinat": null
  },
  {
    "id": 489,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "007.3.01",
    "namaRuangan": "Ruang Praktikum Kimia Analitik",
    "koordinat": null
  },
  {
    "id": 490,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "007.3.02",
    "namaRuangan": "Ruang Penelitian Kimia Organik Bahan Alam",
    "koordinat": null
  },
  {
    "id": 491,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "007.3.03",
    "namaRuangan": "Ruang Penelitian Biokimia Kimia Organik dan Kimia",
    "koordinat": null
  },
  {
    "id": 492,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "007.3.06",
    "namaRuangan": "Ruang Asisten Praktikum Kimia Organik Biokimia dan Kimia Analitik",
    "koordinat": null
  },
  {
    "id": 493,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "007.3.07",
    "namaRuangan": "Ruang Instrumen UV-Vis Spektrofotometer",
    "koordinat": null
  },
  {
    "id": 494,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "007.3.09",
    "namaRuangan": "Ruang Instrumen",
    "koordinat": null
  },
  {
    "id": 495,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "007.3.11",
    "namaRuangan": "Ruang Praktikum Kimia Organik",
    "koordinat": null
  },
  {
    "id": 496,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 3,
    "ruangan": 14,
    "kodeRuangan": "007.3.14",
    "namaRuangan": "Ruang Persiapan Lt. 3",
    "koordinat": null
  },
  {
    "id": 497,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 3,
    "ruangan": 15,
    "kodeRuangan": "007.3.15",
    "namaRuangan": "Ruang Persiapan Mikrobiologi",
    "koordinat": null
  },
  {
    "id": 498,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 3,
    "ruangan": "xx",
    "kodeRuangan": "007.3.xx",
    "namaRuangan": "Ruang Admin Laboran",
    "koordinat": null
  },
  {
    "id": 499,
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "007.3",
    "namaRuangan": "Hall",
    "koordinat": null
  },
  {
    "id": 500,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "008.1.01",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 501,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "008.1.02",
    "namaRuangan": "Ruang Rapat",
    "koordinat": null
  },
  {
    "id": 502,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "008.1.03",
    "namaRuangan": "Ruang Penelitian SEM",
    "koordinat": null
  },
  {
    "id": 503,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "008.1.04",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 504,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "008.1.05",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 505,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "008.1.06",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 506,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "008.1.07",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 507,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "008.1.09",
    "namaRuangan": "Ruang Baca",
    "koordinat": null
  },
  {
    "id": 508,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "008.1.10",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 509,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 1,
    "ruangan": null,
    "kodeRuangan": "008.1",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 510,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "008.2.01",
    "namaRuangan": "Laboratorium Listrik",
    "koordinat": null
  },
  {
    "id": 511,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "008.2.03",
    "namaRuangan": "Laboratorium Media Pembelajaran",
    "koordinat": null
  },
  {
    "id": 512,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "008.2.03",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 513,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "008.2.04",
    "namaRuangan": "Laboratorium Komputer",
    "koordinat": null
  },
  {
    "id": 514,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "008.2.05",
    "namaRuangan": "Laboratorium Fisika Bumi",
    "koordinat": null
  },
  {
    "id": 515,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "008.2.06",
    "namaRuangan": "Laboratorium Instrumentasi",
    "koordinat": null
  },
  {
    "id": 516,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "008.2.07",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 517,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "008.2.08",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 518,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "008.2.09",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 519,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "008.2.10",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 520,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "008.2.11",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 521,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "008.2.12",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 522,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": 13,
    "kodeRuangan": "008.2.13",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 523,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 2,
    "ruangan": null,
    "kodeRuangan": "008.2",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 524,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "008.3.01",
    "namaRuangan": "Ruang Laboratorium Optik",
    "koordinat": null
  },
  {
    "id": 525,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "008.3.02",
    "namaRuangan": "Ruang Asisten Lab",
    "koordinat": null
  },
  {
    "id": 526,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "008.3.03",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 527,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "008.3.04",
    "namaRuangan": "Laboratorium Fisika Umum",
    "koordinat": null
  },
  {
    "id": 528,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "008.3.05",
    "namaRuangan": "Gudang Bahan Habis Pakai",
    "koordinat": null
  },
  {
    "id": 529,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "008.3.06",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 530,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "008.3.07",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 531,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "008.3.08",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 532,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "008.3.09",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 533,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "008.3.11",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 534,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "008.3.12",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 535,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": "xx",
    "kodeRuangan": "008.3.xx",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 536,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "008.3",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 537,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 4,
    "ruangan": 1,
    "kodeRuangan": "008.4.01",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 538,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 4,
    "ruangan": 2,
    "kodeRuangan": "008.4.02",
    "namaRuangan": "Ground Tank",
    "koordinat": null
  },
  {
    "id": 539,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 4,
    "ruangan": 3,
    "kodeRuangan": "008.4.03",
    "namaRuangan": "Ruang Observasi Bintang",
    "koordinat": null
  },
  {
    "id": 540,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 4,
    "ruangan": 4,
    "kodeRuangan": "008.4.04",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 541,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 4,
    "ruangan": 5,
    "kodeRuangan": "008.4.05",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 542,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 4,
    "ruangan": 6,
    "kodeRuangan": "008.4.06",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 543,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 4,
    "ruangan": 7,
    "kodeRuangan": "008.4.07",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 544,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 4,
    "ruangan": 8,
    "kodeRuangan": "008.4.08",
    "namaRuangan": "Hall Luar",
    "koordinat": null
  },
  {
    "id": 545,
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "lantai": 4,
    "ruangan": null,
    "kodeRuangan": "008.4",
    "namaRuangan": "Koridor",
    "koordinat": null
  },
  {
    "id": 546,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "009.1.01",
    "namaRuangan": "Lab Jaringan",
    "koordinat": null
  },
  {
    "id": 547,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "009.1.02",
    "namaRuangan": "Ruang HMJ",
    "koordinat": null
  },
  {
    "id": 548,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "009.1.03",
    "namaRuangan": "Ruang Pusat Bisnis",
    "koordinat": null
  },
  {
    "id": 549,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "009.1.04",
    "namaRuangan": "Ruang Riset dan Pengabdian Masyarakat",
    "koordinat": null
  },
  {
    "id": 550,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "009.1.05",
    "namaRuangan": "Ruang Prodi Ilkom",
    "koordinat": null
  },
  {
    "id": 551,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "009.1.06",
    "namaRuangan": "Ruang Pusat Kreativitas",
    "koordinat": null
  },
  {
    "id": 552,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "009.1.07",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 553,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "009.1.08",
    "namaRuangan": "Lab Multimedia",
    "koordinat": null
  },
  {
    "id": 554,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "009.2.01",
    "namaRuangan": "Lab Komputasi dan AI",
    "koordinat": null
  },
  {
    "id": 555,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "009.2.02",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 556,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "009.2.03",
    "namaRuangan": "Ruang Kepala Lab",
    "koordinat": null
  },
  {
    "id": 557,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "009.2.04",
    "namaRuangan": "Ruang Penelitian",
    "koordinat": null
  },
  {
    "id": 558,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "009.2.05",
    "namaRuangan": "Ruang Administrasi",
    "koordinat": null
  },
  {
    "id": 559,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "009.2.06",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 560,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "009.2.07",
    "namaRuangan": "Lab Pemrograman dan Komputasi",
    "koordinat": null
  },
  {
    "id": 561,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "009.2.08",
    "namaRuangan": "Lab R.Listrik & Fisika Modern",
    "koordinat": null
  },
  {
    "id": 562,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "009.3.01",
    "namaRuangan": "Lab Jaringan Komputer dan Rekayasa Lunak",
    "koordinat": null
  },
  {
    "id": 563,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "009.3.02",
    "namaRuangan": "Lab Matematika",
    "koordinat": null
  },
  {
    "id": 564,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "009.3.03",
    "namaRuangan": "Gudang Inventaris",
    "koordinat": null
  },
  {
    "id": 565,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "009.3.04",
    "namaRuangan": "Kamar Perpustakaan",
    "koordinat": null
  },
  {
    "id": 566,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "009.3.05",
    "namaRuangan": "Mushalla",
    "koordinat": null
  },
  {
    "id": 567,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "009.3.06",
    "namaRuangan": "Gudang Bahan 1",
    "koordinat": null
  },
  {
    "id": 568,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "009.3.07",
    "namaRuangan": "Gudang Bahan 2",
    "koordinat": null
  },
  {
    "id": 569,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "009.3.08",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 570,
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "009.3.09",
    "namaRuangan": "Ruang Multimedia dan Game Development",
    "koordinat": null
  },
  {
    "id": 571,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "010.1.01",
    "namaRuangan": "Lab Mikrobiologi",
    "koordinat": null
  },
  {
    "id": 572,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "010.1.03",
    "namaRuangan": "Ruang Furnace",
    "koordinat": null
  },
  {
    "id": 573,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "010.1.04",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 574,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "010.1.05",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 575,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "010.1.06",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 576,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "010.1.07",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 577,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "010.1.08",
    "namaRuangan": "Lab Biokimia",
    "koordinat": null
  },
  {
    "id": 578,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 1,
    "ruangan": null,
    "kodeRuangan": "010.1",
    "namaRuangan": "Koridor",
    "koordinat": null
  },
  {
    "id": 579,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "010.2.01",
    "namaRuangan": "Lab Mikroteknik",
    "koordinat": null
  },
  {
    "id": 580,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "010.2.02",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 581,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "010.2.03",
    "namaRuangan": "Gudang Bahan",
    "koordinat": null
  },
  {
    "id": 582,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "010.2.04",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 583,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "010.2.05",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 584,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "010.2.06",
    "namaRuangan": "Gudang Bahan",
    "koordinat": null
  },
  {
    "id": 585,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "010.2.07",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 586,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "010.2.08",
    "namaRuangan": "Lab Struktur dan Perkembangan",
    "koordinat": null
  },
  {
    "id": 587,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 2,
    "ruangan": null,
    "kodeRuangan": "010.2",
    "namaRuangan": "Koridor",
    "koordinat": null
  },
  {
    "id": 588,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "010.3.01",
    "namaRuangan": "Lab Penelitian GCMS",
    "koordinat": null
  },
  {
    "id": 589,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "010.3.02",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 590,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "010.3.04",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 591,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "010.3.05",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 592,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "010.3.06",
    "namaRuangan": "R. Perpustakaan Biologi",
    "koordinat": null
  },
  {
    "id": 593,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "010.3.07",
    "namaRuangan": "Lab Komputer",
    "koordinat": null
  },
  {
    "id": 594,
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "010.3",
    "namaRuangan": "Koridor",
    "koordinat": null
  },
  {
    "id": 595,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "011.1.01",
    "namaRuangan": "Ruang Klinik",
    "koordinat": null
  },
  {
    "id": 596,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "011.1.02",
    "namaRuangan": "Lab Genetika",
    "koordinat": null
  },
  {
    "id": 597,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "011.1.03",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 598,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "011.1.04",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 599,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "011.1.05",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 600,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "011.1.06",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 601,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "011.1.06",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 602,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "011.1.07",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 603,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "011.1.08",
    "namaRuangan": "Kamar Mandi Difabel",
    "koordinat": null
  },
  {
    "id": 604,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "011.1.09",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 605,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "011.1.10",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 606,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "011.1.11",
    "namaRuangan": "Lab Fisiologi",
    "koordinat": null
  },
  {
    "id": 607,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 1,
    "ruangan": null,
    "kodeRuangan": "011.1",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 608,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "011.2.01",
    "namaRuangan": "Ruang Kepala Lab",
    "koordinat": null
  },
  {
    "id": 609,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "011.2.02",
    "namaRuangan": "Lab Biosistematik",
    "koordinat": null
  },
  {
    "id": 610,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "011.2.03",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 611,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "011.2.04",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 612,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "011.2.05",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 613,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "011.2.06",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 614,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "011.2.06",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 615,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "011.2.07",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 616,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "011.2.09",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 617,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "011.2.10",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 618,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "011.2.11",
    "namaRuangan": "Lab Taksonomi Hewan Vertebrata",
    "koordinat": null
  },
  {
    "id": 619,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 2,
    "ruangan": null,
    "kodeRuangan": "011.2",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 620,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "011.3.01",
    "namaRuangan": "Ruang Mikrofotografi",
    "koordinat": null
  },
  {
    "id": 621,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "011.3.02",
    "namaRuangan": "Lab Kultur Jaringan",
    "koordinat": null
  },
  {
    "id": 622,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "011.3.03",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 623,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "011.3.04",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 624,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "011.3.05",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 625,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "011.3.06",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 626,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "011.3.06",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 627,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "011.3.07",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 628,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "011.3.09",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 629,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "011.3.10",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 630,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "011.3.11",
    "namaRuangan": "Lab Biologi Sel dan Molekuler",
    "koordinat": null
  },
  {
    "id": 631,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "011.3",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 632,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 4,
    "ruangan": 1,
    "kodeRuangan": "011.4.01",
    "namaRuangan": "Ruang Rapat Dosen",
    "koordinat": null
  },
  {
    "id": 633,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 4,
    "ruangan": 2,
    "kodeRuangan": "011.4.02",
    "namaRuangan": "Ruang Laboran",
    "koordinat": null
  },
  {
    "id": 634,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 4,
    "ruangan": 3,
    "kodeRuangan": "011.4.03",
    "namaRuangan": "Lab Biologi Umum",
    "koordinat": null
  },
  {
    "id": 635,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 4,
    "ruangan": 4,
    "kodeRuangan": "011.4.04",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 636,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 4,
    "ruangan": 5,
    "kodeRuangan": "011.4.05",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 637,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 4,
    "ruangan": 6,
    "kodeRuangan": "011.4.06",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 638,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 4,
    "ruangan": 6,
    "kodeRuangan": "011.4.06",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 639,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 4,
    "ruangan": 9,
    "kodeRuangan": "011.4.09",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 640,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 4,
    "ruangan": 9,
    "kodeRuangan": "011.4.09",
    "namaRuangan": "Lab IPA Terpadu",
    "koordinat": null
  },
  {
    "id": 641,
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "lantai": 4,
    "ruangan": null,
    "kodeRuangan": "011.4",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 642,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "012.1.01",
    "namaRuangan": "Ruang Tanpa Nama",
    "koordinat": null
  },
  {
    "id": 643,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "012.1.02",
    "namaRuangan": "Perpustakaan FMIPA",
    "koordinat": null
  },
  {
    "id": 644,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "012.1.07",
    "namaRuangan": "Kantor Dekan",
    "koordinat": null
  },
  {
    "id": 645,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "012.1.09",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 646,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "012.1.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 647,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "012.1.11",
    "namaRuangan": "Perpustakaan FT",
    "koordinat": null
  },
  {
    "id": 648,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "012.1.13",
    "namaRuangan": "Kantor Jurusan PKK",
    "koordinat": null
  },
  {
    "id": 649,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "012.1.14",
    "namaRuangan": "Kantor Jurusan Mesin",
    "koordinat": null
  },
  {
    "id": 650,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": 15,
    "kodeRuangan": "012.1.15",
    "namaRuangan": "Kantor Wakil Dekan FT",
    "koordinat": null
  },
  {
    "id": 651,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": 16,
    "kodeRuangan": "012.1.16",
    "namaRuangan": "Kantor Tata Usaha",
    "koordinat": null
  },
  {
    "id": 652,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": "xx",
    "kodeRuangan": "012.1.xx",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 653,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": "xx",
    "kodeRuangan": "012.1.xx",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 654,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": "xx",
    "kodeRuangan": "012.1.xx",
    "namaRuangan": "Kamar Mandi Dekan",
    "koordinat": null
  },
  {
    "id": 655,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": "xx",
    "kodeRuangan": "012.1.xx",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 656,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": "xx",
    "kodeRuangan": "012.1.xx",
    "namaRuangan": "Toilet Khusus Wakil Dekan & Tenaga Kependidikan",
    "koordinat": null
  },
  {
    "id": 657,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 1,
    "ruangan": "xx",
    "kodeRuangan": "012.1.xx",
    "namaRuangan": "Kantin",
    "koordinat": null
  },
  {
    "id": 658,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "012.2.01",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 659,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "012.2.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 660,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "012.2.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 661,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "012.2.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 662,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "012.2.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 663,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "012.2.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 664,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "012.2.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 665,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "012.2.08",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 666,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "012.2.09",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 667,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "012.2.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 668,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "012.2.11",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 669,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "012.2.12",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 670,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 13,
    "kodeRuangan": "012.2.13",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 671,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 14,
    "kodeRuangan": "012.2.14",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 672,
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "lantai": 2,
    "ruangan": 15,
    "kodeRuangan": "012.2.15",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 673,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "017.1.05",
    "namaRuangan": "Ruang Dosen Gizi",
    "koordinat": null
  },
  {
    "id": 674,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "017.1.06",
    "namaRuangan": "Ruang Lab. AZG",
    "koordinat": null
  },
  {
    "id": 675,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "017.1.07",
    "namaRuangan": "Ruang Lab. Pengolahan",
    "koordinat": null
  },
  {
    "id": 676,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "017.1.09",
    "namaRuangan": "Ruang Dosen Teknik Mesin",
    "koordinat": null
  },
  {
    "id": 677,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "017.1.10",
    "namaRuangan": "Ruang Dosen Gizi",
    "koordinat": null
  },
  {
    "id": 678,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "017.1.11",
    "namaRuangan": "Ruang Lab. PSG",
    "koordinat": null
  },
  {
    "id": 679,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "017.1.12",
    "namaRuangan": "Ruang Lab. Kulineri",
    "koordinat": null
  },
  {
    "id": 680,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 1,
    "ruangan": 19,
    "kodeRuangan": "017.1.19",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 681,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 1,
    "ruangan": 20,
    "kodeRuangan": "017.1.20",
    "namaRuangan": "Kamar Mandi Mahasiswa",
    "koordinat": null
  },
  {
    "id": 682,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "017.2.01",
    "namaRuangan": "Ruang Kepala Lab. Desain",
    "koordinat": null
  },
  {
    "id": 683,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "017.2.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 684,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "017.2.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 685,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "017.2.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 686,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "017.2.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 687,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "017.2.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 688,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "017.2.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 689,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "017.2.08",
    "namaRuangan": "Ruang Lab. Desain Busana",
    "koordinat": null
  },
  {
    "id": 690,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "017.2.09",
    "namaRuangan": "Ruang Lab. Desain Busana 2",
    "koordinat": null
  },
  {
    "id": 691,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "017.2.10",
    "namaRuangan": "Kamar Mandi Mahasiswa",
    "koordinat": null
  },
  {
    "id": 692,
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "017.2.11",
    "namaRuangan": "Kamar Mandi Dosen",
    "koordinat": null
  },
  {
    "id": 693,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "019.1.01",
    "namaRuangan": "Ruang Utama Lobby",
    "koordinat": null
  },
  {
    "id": 694,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "019.1.03",
    "namaRuangan": "Ruang Rapat",
    "koordinat": null
  },
  {
    "id": 695,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "019.1.12",
    "namaRuangan": "Selasar Darurat",
    "koordinat": null
  },
  {
    "id": 696,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "019.1.04",
    "namaRuangan": "Ruang Penanggung Jawab Gedung",
    "koordinat": null
  },
  {
    "id": 697,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "019.1.05",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 698,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "019.1.08",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 699,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "019.1.07",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 700,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "019.1.09",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 701,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "019.1.06",
    "namaRuangan": "Toilet Difabel",
    "koordinat": null
  },
  {
    "id": 702,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "019.1.10",
    "namaRuangan": "Laktasi",
    "koordinat": null
  },
  {
    "id": 703,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "019.1.11",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 704,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 13,
    "kodeRuangan": "019.2.13",
    "namaRuangan": "Ruang Server",
    "koordinat": null
  },
  {
    "id": 705,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "019.2.01",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 706,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 16,
    "kodeRuangan": "019.2.16",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 707,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "019.2.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 708,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "019.2.12",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 709,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "019.2.10",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 710,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "019.2.09",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 711,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "019.2.11",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 712,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "019.2.08",
    "namaRuangan": "Toilet Difabel",
    "koordinat": null
  },
  {
    "id": 713,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "019.2.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 714,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "019.2.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 715,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "019.2.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 716,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "019.2.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 717,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "019.2.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 718,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "019.3.01",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 719,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "019.3.11",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 720,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "019.3.10",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 721,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "019.3.09",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 722,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "019.3.08",
    "namaRuangan": "Toilet Difabel",
    "koordinat": null
  },
  {
    "id": 723,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "019.3.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 724,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "019.3.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 725,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "019.3.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 726,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "019.3.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 727,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "019.3.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 728,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "019.3.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 729,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 1,
    "kodeRuangan": "019.4.01",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 730,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 2,
    "kodeRuangan": "019.4.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 731,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 13,
    "kodeRuangan": "019.4.13",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 732,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 3,
    "kodeRuangan": "019.4.03",
    "namaRuangan": "Ruang Lab Komputer 2",
    "koordinat": null
  },
  {
    "id": 733,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 2,
    "kodeRuangan": "019.4.02",
    "namaRuangan": "Ruang Lab Komputer 1",
    "koordinat": null
  },
  {
    "id": 734,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 8,
    "kodeRuangan": "019.4.08",
    "namaRuangan": "Toilet Difabel",
    "koordinat": null
  },
  {
    "id": 735,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 12,
    "kodeRuangan": "019.4.12",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 736,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 9,
    "kodeRuangan": "019.4.09",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 737,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 11,
    "kodeRuangan": "019.4.11",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 738,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 4,
    "kodeRuangan": "019.4.04",
    "namaRuangan": "Ruang Studio Digital Arsitektur",
    "koordinat": null
  },
  {
    "id": 739,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 16,
    "kodeRuangan": "019.4.16",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 740,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 14,
    "kodeRuangan": "019.4.14",
    "namaRuangan": "Wudhu Pria",
    "koordinat": null
  },
  {
    "id": 741,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 15,
    "kodeRuangan": "019.4.15",
    "namaRuangan": "Wudhu Wanita",
    "koordinat": null
  },
  {
    "id": 742,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 5,
    "kodeRuangan": "019.4.05",
    "namaRuangan": "Ruang Lab Komputer 4",
    "koordinat": null
  },
  {
    "id": 743,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 6,
    "kodeRuangan": "019.4.06",
    "namaRuangan": "Ruang Lab Studio Gambar 1",
    "koordinat": null
  },
  {
    "id": 744,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 4,
    "ruangan": 7,
    "kodeRuangan": "019.4.07",
    "namaRuangan": "Ruang Lab Studio Gambar 2",
    "koordinat": null
  },
  {
    "id": 745,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 1,
    "kodeRuangan": "019.5.01",
    "namaRuangan": "Lobby",
    "koordinat": null
  },
  {
    "id": 746,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 2,
    "kodeRuangan": "019.5.02",
    "namaRuangan": "Lab Micro Teaching 1",
    "koordinat": null
  },
  {
    "id": 747,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 3,
    "kodeRuangan": "019.5.03",
    "namaRuangan": "Lab Micro Teaching 2",
    "koordinat": null
  },
  {
    "id": 748,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 4,
    "kodeRuangan": "019.5.04",
    "namaRuangan": "Ruang Multimedia 1",
    "koordinat": null
  },
  {
    "id": 749,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 13,
    "kodeRuangan": "019.5.13",
    "namaRuangan": "Ruang Panel",
    "koordinat": null
  },
  {
    "id": 750,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 8,
    "kodeRuangan": "019.5.08",
    "namaRuangan": "Toilet Difabel",
    "koordinat": null
  },
  {
    "id": 751,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 9,
    "kodeRuangan": "019.5.09",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 752,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 12,
    "kodeRuangan": "019.5.12",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 753,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 11,
    "kodeRuangan": "019.5.11",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 754,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 10,
    "kodeRuangan": "019.5.10",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 755,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 14,
    "kodeRuangan": "019.5.14",
    "namaRuangan": "Area Tunggu",
    "koordinat": null
  },
  {
    "id": 756,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 5,
    "kodeRuangan": "019.5.05",
    "namaRuangan": "Ruang Multimedia 2",
    "koordinat": null
  },
  {
    "id": 757,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 6,
    "kodeRuangan": "019.5.06",
    "namaRuangan": "Ruang Auditorium",
    "koordinat": null
  },
  {
    "id": 758,
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "lantai": 5,
    "ruangan": 7,
    "kodeRuangan": "019.5.07",
    "namaRuangan": "Ruang Sidang",
    "koordinat": null
  },
  {
    "id": 759,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "020.1.01",
    "namaRuangan": "Ruang Kuliah Gambar",
    "koordinat": null
  },
  {
    "id": 760,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "020.1.02",
    "namaRuangan": "Ruang Tata Usaha Administrasi Jurusan",
    "koordinat": null
  },
  {
    "id": 761,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "020.1.03",
    "namaRuangan": "Ruang Kepala Jurusan",
    "koordinat": null
  },
  {
    "id": 762,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "020.1.04",
    "namaRuangan": "Ruang Kuliah Gambar",
    "koordinat": null
  },
  {
    "id": 763,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "020.1.05",
    "namaRuangan": "Ruang IT",
    "koordinat": null
  },
  {
    "id": 764,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "020.1.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 765,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "020.1.07",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 766,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "020.1.08",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 767,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "020.1.09",
    "namaRuangan": "Toilet Mahasiswa Wanita",
    "koordinat": null
  },
  {
    "id": 768,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "020.1.10",
    "namaRuangan": "Toilet Mahasiswa Pria",
    "koordinat": null
  },
  {
    "id": 769,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "020.1.11",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 770,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "020.1.12",
    "namaRuangan": "Ruang Cleaning Service",
    "koordinat": null
  },
  {
    "id": 771,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "020.1.13",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 772,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "020.1.14",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 773,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 15,
    "kodeRuangan": "020.1.15",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 774,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 16,
    "kodeRuangan": "020.1.16",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 775,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 17,
    "kodeRuangan": "020.1.17",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 776,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 18,
    "kodeRuangan": "020.1.18",
    "namaRuangan": "Photo Copy",
    "koordinat": null
  },
  {
    "id": 777,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 1,
    "ruangan": 19,
    "kodeRuangan": "020.1.19",
    "namaRuangan": "Hall",
    "koordinat": null
  },
  {
    "id": 778,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "020.2.01",
    "namaRuangan": "Ruang Kuliah Praktek Tari",
    "koordinat": null
  },
  {
    "id": 779,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "020.2.02",
    "namaRuangan": "Ruang Kaprodi Seni Pertunjukan",
    "koordinat": null
  },
  {
    "id": 780,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "020.2.03",
    "namaRuangan": "Ruang Ketua Jurusan Sendratasik",
    "koordinat": null
  },
  {
    "id": 781,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "020.2.04",
    "namaRuangan": "Ruang Kaprodi Seni Musik",
    "koordinat": null
  },
  {
    "id": 782,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "020.2.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 783,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "020.2.06",
    "namaRuangan": "Ruang Kaprodi Seni Tari",
    "koordinat": null
  },
  {
    "id": 784,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "020.2.07",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 785,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "020.2.08",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 786,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "020.2.09",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 787,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "020.2.10",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 788,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "020.2.11",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 789,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "020.2.12",
    "namaRuangan": "Ruang TU Administrasi Jurusan",
    "koordinat": null
  },
  {
    "id": 790,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 13,
    "kodeRuangan": "020.2.13",
    "namaRuangan": "Ruang Dosen Tari",
    "koordinat": null
  },
  {
    "id": 791,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 14,
    "kodeRuangan": "020.2.14",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 792,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 15,
    "kodeRuangan": "020.2.15",
    "namaRuangan": "Ruang Ka. Lab. Tari & Ruang Ka. Lab. Seniper",
    "koordinat": null
  },
  {
    "id": 793,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 16,
    "kodeRuangan": "020.2.16",
    "namaRuangan": "Ruang Kuliah Praktek Tari",
    "koordinat": null
  },
  {
    "id": 794,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 2,
    "ruangan": 17,
    "kodeRuangan": "020.2.17",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 795,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "020.3.01",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 796,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "020.3.02",
    "namaRuangan": "Ruang Alat Piano",
    "koordinat": null
  },
  {
    "id": 797,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "020.3.03",
    "namaRuangan": "Ruang Alat Gitar",
    "koordinat": null
  },
  {
    "id": 798,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "020.3.04",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 799,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "020.3.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 800,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "020.3.06",
    "namaRuangan": "Ruang Perkusi",
    "koordinat": null
  },
  {
    "id": 801,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "020.3.07",
    "namaRuangan": "Ruang Studio Musik",
    "koordinat": null
  },
  {
    "id": 802,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "020.3.08",
    "namaRuangan": "Ruang Ka. Lab. Musik",
    "koordinat": null
  },
  {
    "id": 803,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "020.3.09",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 804,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "020.3.10",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 805,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "020.3.11",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 806,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "020.3.12",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 807,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 13,
    "kodeRuangan": "020.3.13",
    "namaRuangan": "Gudang Peralatan Musik",
    "koordinat": null
  },
  {
    "id": 808,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 14,
    "kodeRuangan": "020.3.14",
    "namaRuangan": "Gudang Peralatan Musik",
    "koordinat": null
  },
  {
    "id": 809,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 15,
    "kodeRuangan": "020.3.15",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 810,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 16,
    "kodeRuangan": "020.3.16",
    "namaRuangan": "Ruang Seminar",
    "koordinat": null
  },
  {
    "id": 811,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 17,
    "kodeRuangan": "020.3.17",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 812,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 18,
    "kodeRuangan": "020.3.18",
    "namaRuangan": "Ruang Alat Piano",
    "koordinat": null
  },
  {
    "id": 813,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 19,
    "kodeRuangan": "020.3.19",
    "namaRuangan": "Ruang Alat Piano",
    "koordinat": null
  },
  {
    "id": 814,
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "lantai": 3,
    "ruangan": 20,
    "kodeRuangan": "020.3.20",
    "namaRuangan": "Ruang Alat Piano",
    "koordinat": null
  },
  {
    "id": 815,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "021.1.01",
    "namaRuangan": "Ruang Perpustakaan",
    "koordinat": null
  },
  {
    "id": 816,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "021.1.02",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 817,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "021.1.03",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 818,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "021.1.04",
    "namaRuangan": "Ruang Kaprodi LTBI S2",
    "koordinat": null
  },
  {
    "id": 819,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "021.1.05",
    "namaRuangan": "Ruang Kaprodi LTBI S3",
    "koordinat": null
  },
  {
    "id": 820,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "021.1.06",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 821,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "021.1.07",
    "namaRuangan": "Ruang Kuliah S2/S3",
    "koordinat": null
  },
  {
    "id": 822,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "021.1.08",
    "namaRuangan": "Ruang Kuliah S2/S3",
    "koordinat": null
  },
  {
    "id": 823,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "021.1.09",
    "namaRuangan": "Ruang Kaprodi S2 Bahasa Prancis",
    "koordinat": null
  },
  {
    "id": 824,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "021.1.10",
    "namaRuangan": "Ruang Kaprodi S2 Bahasa Indonesia",
    "koordinat": null
  },
  {
    "id": 825,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "021.1.11",
    "namaRuangan": "ATK",
    "koordinat": null
  },
  {
    "id": 826,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "021.1.12",
    "namaRuangan": "Kantin",
    "koordinat": null
  },
  {
    "id": 827,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "021.2.03",
    "namaRuangan": "Ruang Tata Usaha",
    "koordinat": null
  },
  {
    "id": 828,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "021.2.12",
    "namaRuangan": "Ruang Tata Usaha Keuangan",
    "koordinat": null
  },
  {
    "id": 829,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 2,
    "ruangan": 18,
    "kodeRuangan": "021.2.18",
    "namaRuangan": "Ruang Staf Dekanat",
    "koordinat": null
  },
  {
    "id": 830,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "021.3.01",
    "namaRuangan": "Ruang Aula",
    "koordinat": null
  },
  {
    "id": 831,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "021.3.02",
    "namaRuangan": "Ruang Micro Teaching",
    "koordinat": null
  },
  {
    "id": 832,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "021.3.03",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 833,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "021.3.04",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 834,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "021.3.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 835,
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "021.3.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 836,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "022.1.01",
    "namaRuangan": "Ruang Ketua Jurusan Bahasa Inggris",
    "koordinat": null
  },
  {
    "id": 837,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "022.1.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 838,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "022.1.03",
    "namaRuangan": "Ruang TU Administrasi",
    "koordinat": null
  },
  {
    "id": 839,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "022.1.04",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 840,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "022.1.05",
    "namaRuangan": "Ruang Kaprodi",
    "koordinat": null
  },
  {
    "id": 841,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "022.1.06",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 842,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "022.1.07",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 843,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "022.1.08",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 844,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "022.1.09",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 845,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "022.1.10",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 846,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "022.1.11",
    "namaRuangan": "Ruang HMJ English",
    "koordinat": null
  },
  {
    "id": 847,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "022.1.12",
    "namaRuangan": "Laboratorium Bahasa Inggris",
    "koordinat": null
  },
  {
    "id": 848,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "022.2.01",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 849,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "022.2.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 850,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "022.2.03",
    "namaRuangan": "Ruang Kaprodi Sastra Indonesia",
    "koordinat": null
  },
  {
    "id": 851,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "022.2.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 852,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "022.2.05",
    "namaRuangan": "Ruang Kaprodi Jurusan Bahasa Indonesia",
    "koordinat": null
  },
  {
    "id": 853,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "022.2.06",
    "namaRuangan": "Ruang HMJ",
    "koordinat": null
  },
  {
    "id": 854,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "022.2.07",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 855,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "022.2.08",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 856,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "022.2.09",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 857,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "022.2.10",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 858,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "022.2.11",
    "namaRuangan": "Ruang Kaprodi Pendidikan Bahasa Indonesia",
    "koordinat": null
  },
  {
    "id": 859,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "022.2.12",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 860,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 13,
    "kodeRuangan": "022.2.13",
    "namaRuangan": "Ruang TU Administrasi",
    "koordinat": null
  },
  {
    "id": 861,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 14,
    "kodeRuangan": "022.2.14",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 862,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 15,
    "kodeRuangan": "022.2.15",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 863,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 16,
    "kodeRuangan": "022.2.16",
    "namaRuangan": "Ruang Kepala Sanggar",
    "koordinat": null
  },
  {
    "id": 864,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 2,
    "ruangan": 17,
    "kodeRuangan": "022.2.17",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 865,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "022.3.01",
    "namaRuangan": "Ruang TU Administrasi",
    "koordinat": null
  },
  {
    "id": 866,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "022.3.02",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 867,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "022.3.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 868,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "022.3.04",
    "namaRuangan": "Ruang Kaprodi Jerman",
    "koordinat": null
  },
  {
    "id": 869,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "022.3.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 870,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "022.3.06",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 871,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "022.3.07",
    "namaRuangan": "Ruang HMJ",
    "koordinat": null
  },
  {
    "id": 872,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "022.3.08",
    "namaRuangan": "Toilet Dosen",
    "koordinat": null
  },
  {
    "id": 873,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "022.3.09",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 874,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "022.3.10",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 875,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "022.3.11",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 876,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "022.3.12",
    "namaRuangan": "Ruang Ketua Jurusan/Sekjur",
    "koordinat": null
  },
  {
    "id": 877,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 13,
    "kodeRuangan": "022.3.13",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 878,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 14,
    "kodeRuangan": "022.3.14",
    "namaRuangan": "Ruang Kaprodi Prancis",
    "koordinat": null
  },
  {
    "id": 879,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 15,
    "kodeRuangan": "022.3.15",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 880,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 16,
    "kodeRuangan": "022.3.16",
    "namaRuangan": "Ruang Lab. Komputer",
    "koordinat": null
  },
  {
    "id": 881,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 17,
    "kodeRuangan": "022.3.17",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 882,
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "lantai": 3,
    "ruangan": 18,
    "kodeRuangan": "022.3.18",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 883,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": null,
    "kodeRuangan": "026.1",
    "namaRuangan": "Tangga",
    "koordinat": null
  },
  {
    "id": 884,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "026.1.01",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 885,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "026.1.02",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 886,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "026.1.03",
    "namaRuangan": "Ruang Ka. Jurusan",
    "koordinat": null
  },
  {
    "id": 887,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "026.1.04",
    "namaRuangan": "Ruang Sek. Jurusan",
    "koordinat": null
  },
  {
    "id": 888,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "026.1.05",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 889,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "026.1.05",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 890,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "026.1.06",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 891,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "026.1.07",
    "namaRuangan": "Ruang Laboratorium MT PPKn",
    "koordinat": null
  },
  {
    "id": 892,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "026.1.08",
    "namaRuangan": "Ruang Prodi Hukum Bisnis",
    "koordinat": null
  },
  {
    "id": 893,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "026.1.09",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 894,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "026.1.10",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 895,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "026.1.11",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 896,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "026.1.12",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 897,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "026.1.13",
    "namaRuangan": "Ruang Baca",
    "koordinat": null
  },
  {
    "id": 898,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "026.1.14",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 899,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 16,
    "kodeRuangan": "026.1.16",
    "namaRuangan": "Ruang Laboratorium PPKn",
    "koordinat": null
  },
  {
    "id": 900,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 17,
    "kodeRuangan": "026.1.17",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 901,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 18,
    "kodeRuangan": "026.1.18",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 902,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 1,
    "ruangan": 19,
    "kodeRuangan": "026.1.19",
    "namaRuangan": "Kamar Mandi (Perempuan)",
    "koordinat": null
  },
  {
    "id": 903,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "026.2.01",
    "namaRuangan": "Ruang Baca Sejarah",
    "koordinat": null
  },
  {
    "id": 904,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "026.2.02",
    "namaRuangan": "Ruang Dosen Sejarah",
    "koordinat": null
  },
  {
    "id": 905,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "026.2.03",
    "namaRuangan": "Ruang Jurusan Sejarah",
    "koordinat": null
  },
  {
    "id": 906,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "026.2.04",
    "namaRuangan": "Ruang Jurnal Sejarah",
    "koordinat": null
  },
  {
    "id": 907,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "026.2.05",
    "namaRuangan": "Ruang Guru Besar",
    "koordinat": null
  },
  {
    "id": 908,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "026.2.06",
    "namaRuangan": "Ruang Seminar",
    "koordinat": null
  },
  {
    "id": 909,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "026.2.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 910,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "026.2.08",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 911,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "026.2.09",
    "namaRuangan": "Ruang Laboratorium Sejarah",
    "koordinat": null
  },
  {
    "id": 912,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "026.2.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 913,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "026.2.11",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 914,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 13,
    "kodeRuangan": "026.2.13",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 915,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 2,
    "ruangan": 14,
    "kodeRuangan": "026.2.14",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 916,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "026.3.01",
    "namaRuangan": "Ruang Kuliah Antropologi",
    "koordinat": null
  },
  {
    "id": 917,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "026.3.02",
    "namaRuangan": "Ruang Kuliah Antropologi",
    "koordinat": null
  },
  {
    "id": 918,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "026.3.03",
    "namaRuangan": "Ruang Taskfoce Sejarah",
    "koordinat": null
  },
  {
    "id": 919,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "026.3.04",
    "namaRuangan": "Ruang HMJ Sejarah",
    "koordinat": null
  },
  {
    "id": 920,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "026.3.05",
    "namaRuangan": "Ruang HMJ Geografi",
    "koordinat": null
  },
  {
    "id": 921,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "026.3.06",
    "namaRuangan": "Ruang Komputer Geografi",
    "koordinat": null
  },
  {
    "id": 922,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "026.3.07",
    "namaRuangan": "Ruang IMAHAGI",
    "koordinat": null
  },
  {
    "id": 923,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "026.3.08",
    "namaRuangan": "Ruang HMJ Antropologi",
    "koordinat": null
  },
  {
    "id": 924,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "026.3.09",
    "namaRuangan": "Ruang Kuliah Antropologi",
    "koordinat": null
  },
  {
    "id": 925,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "026.3.10",
    "namaRuangan": "Ruang Musholla",
    "koordinat": null
  },
  {
    "id": 926,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "026.3.11",
    "namaRuangan": "Ruang Kuliah Geografi",
    "koordinat": null
  },
  {
    "id": 927,
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "026.3.12",
    "namaRuangan": "Ruang Kuliah Geografi",
    "koordinat": null
  },
  {
    "id": 928,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 1,
    "ruangan": null,
    "kodeRuangan": "027.1",
    "namaRuangan": "Teras",
    "koordinat": null
  },
  {
    "id": 929,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "027.1.01",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 930,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "027.1.02",
    "namaRuangan": "Ruang Guru Besar",
    "koordinat": null
  },
  {
    "id": 931,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 1,
    "ruangan": "02.1",
    "kodeRuangan": "027.1.02.1",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 932,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "027.1.03",
    "namaRuangan": "Ruang Kajur Georgafi",
    "koordinat": null
  },
  {
    "id": 933,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 1,
    "ruangan": "03.1",
    "kodeRuangan": "027.1.03.1",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 934,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "027.1.04",
    "namaRuangan": "Ruang Kajur/Sekjur",
    "koordinat": null
  },
  {
    "id": 935,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "027.1.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 936,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "027.1.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 937,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "027.1.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 938,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "027.1.08",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 939,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "027.1.10",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 940,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "027.2.01",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 941,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "027.2.02",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 942,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "027.2.03",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 943,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "027.2.04",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 944,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "027.2.05",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 945,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "027.2.06",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 946,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "027.2.07",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 947,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "027.2.08",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 948,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "027.2.09",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 949,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "027.2.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 950,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "027.2.11",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 951,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "027.2.12",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 952,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 13,
    "kodeRuangan": "027.2.13",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 953,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 14,
    "kodeRuangan": "027.2.14",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 954,
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "lantai": 2,
    "ruangan": 15,
    "kodeRuangan": "027.2.15",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 955,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "028.1.02",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 956,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "028.1.03",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 957,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "028.1.04",
    "namaRuangan": "Ruang Prodi",
    "koordinat": null
  },
  {
    "id": 958,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "028.1.05",
    "namaRuangan": "Ruang Photo Copy",
    "koordinat": null
  },
  {
    "id": 959,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "028.1.06",
    "namaRuangan": "Ruang Kantin",
    "koordinat": null
  },
  {
    "id": 960,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "028.1.07",
    "namaRuangan": "Ruang Kaprodi Geografi",
    "koordinat": null
  },
  {
    "id": 961,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "028.1.08",
    "namaRuangan": "Gudang ATK",
    "koordinat": null
  },
  {
    "id": 962,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "028.1.09",
    "namaRuangan": "Ruang Prodi S2",
    "koordinat": null
  },
  {
    "id": 963,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "028.1.10",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 964,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "028.1.11",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 965,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "028.1.12",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 966,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "028.1.13",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 967,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "028.1.14",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 968,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 15,
    "kodeRuangan": "028.1.15",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 969,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 1,
    "ruangan": 16,
    "kodeRuangan": "028.1.16",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 970,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "028.2.01",
    "namaRuangan": "Ruang Dosen Pria",
    "koordinat": null
  },
  {
    "id": 971,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "028.2.02",
    "namaRuangan": "Ruang Dosen Wanita",
    "koordinat": null
  },
  {
    "id": 972,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "028.2.03",
    "namaRuangan": "Ruang Prodi Antropologi",
    "koordinat": null
  },
  {
    "id": 973,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "028.2.04",
    "namaRuangan": "Ruang Seminar",
    "koordinat": null
  },
  {
    "id": 974,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "028.2.05",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 975,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "028.2.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 976,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "028.2.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 977,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "028.2.08",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 978,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "028.2.09",
    "namaRuangan": "Ruang Baca",
    "koordinat": null
  },
  {
    "id": 979,
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "028.2.10",
    "namaRuangan": "Ruang Micro Teaching",
    "koordinat": null
  },
  {
    "id": 980,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "031.1.01",
    "namaRuangan": "Kantor Kabag/Kordinator",
    "koordinat": null
  },
  {
    "id": 981,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "031.1.02",
    "namaRuangan": "Ruang Tata Usaha",
    "koordinat": null
  },
  {
    "id": 982,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "031.1.03",
    "namaRuangan": "Ruang Broadcasting/Multifungsi",
    "koordinat": null
  },
  {
    "id": 983,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "031.1.04",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 984,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "031.1.05",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 985,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": "05.1",
    "kodeRuangan": "031.1.05.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 986,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "031.1.06",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 987,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": "06.1",
    "kodeRuangan": "031.1.06.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 988,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": "06.2",
    "kodeRuangan": "031.1.06.2",
    "namaRuangan": "Toilt",
    "koordinat": null
  },
  {
    "id": 989,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "031.1.07",
    "namaRuangan": "Ruang ATK",
    "koordinat": null
  },
  {
    "id": 990,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "031.1.08",
    "namaRuangan": "Sport Smart",
    "koordinat": null
  },
  {
    "id": 991,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "031.1.09",
    "namaRuangan": "PUM",
    "koordinat": null
  },
  {
    "id": 992,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": "09.1",
    "kodeRuangan": "031.1.09.1",
    "namaRuangan": "PUM Barang",
    "koordinat": null
  },
  {
    "id": 993,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": "09.2",
    "kodeRuangan": "031.1.09.2",
    "namaRuangan": "PUM Keuangan",
    "koordinat": null
  },
  {
    "id": 994,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "031.1.10",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 995,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": "10.1",
    "kodeRuangan": "031.1.10.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 996,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "031.1.11",
    "namaRuangan": "Ruang Informasi",
    "koordinat": null
  },
  {
    "id": 997,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "031.2.01",
    "namaRuangan": "Ruang Rapat WD III",
    "koordinat": null
  },
  {
    "id": 998,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "031.2.02",
    "namaRuangan": "Kantor WD III",
    "koordinat": null
  },
  {
    "id": 999,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": "02.1",
    "kodeRuangan": "031.2.02.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1000,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "031.2.03",
    "namaRuangan": "Ruang Sidang",
    "koordinat": null
  },
  {
    "id": 1001,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "031.2.04",
    "namaRuangan": "Ruang GPM",
    "koordinat": null
  },
  {
    "id": 1002,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "031.2.05",
    "namaRuangan": "Dapur",
    "koordinat": null
  },
  {
    "id": 1003,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "031.2.06",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1004,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": "06.1",
    "kodeRuangan": "031.2.06.1",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1005,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": "06.2",
    "kodeRuangan": "031.2.06.2",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1006,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "031.2.07",
    "namaRuangan": "Kantor WD II",
    "koordinat": null
  },
  {
    "id": 1007,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": "07.1",
    "kodeRuangan": "031.2.07.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1008,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "031.2.08",
    "namaRuangan": "Kantor WD I",
    "koordinat": null
  },
  {
    "id": 1009,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": "08.1",
    "kodeRuangan": "031.2.08.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1010,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "031.2.09",
    "namaRuangan": "Ruang Task Force",
    "koordinat": null
  },
  {
    "id": 1011,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "031.2.10",
    "namaRuangan": "Ruang Dekan",
    "koordinat": null
  },
  {
    "id": 1012,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": "10.1",
    "kodeRuangan": "031.2.10.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1013,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "031.2.11",
    "namaRuangan": "Ruang Rapat Dekan",
    "koordinat": null
  },
  {
    "id": 1014,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "031.2.12",
    "namaRuangan": "Kantin FIK",
    "koordinat": null
  },
  {
    "id": 1015,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "031.3.01",
    "namaRuangan": "Ruang Studio/Microteaching",
    "koordinat": null
  },
  {
    "id": 1016,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": "01.1",
    "kodeRuangan": "031.3.01.1",
    "namaRuangan": "Ruang Kepala Lab. Studio/Microteaching",
    "koordinat": null
  },
  {
    "id": 1017,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "031.3.02",
    "namaRuangan": "Ruang Multimedia II",
    "koordinat": null
  },
  {
    "id": 1018,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "031.3.03",
    "namaRuangan": "Ruang Multimedia III",
    "koordinat": null
  },
  {
    "id": 1019,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": "03.1",
    "kodeRuangan": "031.3.03.1",
    "namaRuangan": "Ruang Kepala Lab. Komputer",
    "koordinat": null
  },
  {
    "id": 1020,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "031.3.04",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 1021,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": "04.1",
    "kodeRuangan": "031.3.04.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1022,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "031.3.05",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 1023,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": "05.1",
    "kodeRuangan": "031.3.05.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1024,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": "05.2",
    "kodeRuangan": "031.3.05.2",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1025,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "031.3.06",
    "namaRuangan": "Ruang Multimedia 1",
    "koordinat": null
  },
  {
    "id": 1026,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "031.3.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1027,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "031.3.08",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1028,
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "031.3.09",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1029,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "032.1.01",
    "namaRuangan": "Ruang Instruktur",
    "koordinat": null
  },
  {
    "id": 1030,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "032.1.02",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1031,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "032.1.03",
    "namaRuangan": "Ruang Lab. Fitnes",
    "koordinat": null
  },
  {
    "id": 1032,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "032.1.04",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 1033,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": "04.1",
    "kodeRuangan": "032.1.04.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1034,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": "04.2",
    "kodeRuangan": "032.1.04.2",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1035,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": "04.3",
    "kodeRuangan": "032.1.04.3",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1036,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": "04.4",
    "kodeRuangan": "032.1.04.4",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1037,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "032.1.05",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 1038,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": "05.1",
    "kodeRuangan": "032.1.05.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1039,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": "05.2",
    "kodeRuangan": "032.1.05.2",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1040,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": "05.3",
    "kodeRuangan": "032.1.05.3",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1041,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 1,
    "ruangan": "05.4",
    "kodeRuangan": "032.1.05.4",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1042,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "032.2.01",
    "namaRuangan": "Ruang Kepala Lab./Dosen",
    "koordinat": null
  },
  {
    "id": 1043,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "032.2.02",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1044,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "032.2.03",
    "namaRuangan": "Ruang Senam Lantai",
    "koordinat": null
  },
  {
    "id": 1045,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "032.2.04",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 1046,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": "04.1",
    "kodeRuangan": "032.2.04.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1047,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": "04.2",
    "kodeRuangan": "032.2.04.2",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1048,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": "04.3",
    "kodeRuangan": "032.2.04.3",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1049,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": "04.4",
    "kodeRuangan": "032.2.04.4",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1050,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "032.2.05",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 1051,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": "05.1",
    "kodeRuangan": "032.2.05.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1052,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": "05.2",
    "kodeRuangan": "032.2.05.2",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1053,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": "05.3",
    "kodeRuangan": "032.2.05.3",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1054,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 2,
    "ruangan": "05.4",
    "kodeRuangan": "032.2.05.4",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1055,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "032.3.01",
    "namaRuangan": "Lab. Tes Pengukuran",
    "koordinat": null
  },
  {
    "id": 1056,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "032.3.02",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1057,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "032.3.03",
    "namaRuangan": "Ruang Senam Alat",
    "koordinat": null
  },
  {
    "id": 1058,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "032.3.04",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 1059,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": "04.1",
    "kodeRuangan": "032.3.04.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1060,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": "04.2",
    "kodeRuangan": "032.3.04.2",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1061,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": "04.3",
    "kodeRuangan": "032.3.04.3",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1062,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": "04.4",
    "kodeRuangan": "032.3.04.4",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1063,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "032.3.05",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 1064,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": "05.1",
    "kodeRuangan": "032.3.05.1",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1065,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": "05.2",
    "kodeRuangan": "032.3.05.2",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1066,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": "05.3",
    "kodeRuangan": "032.3.05.3",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1067,
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "lantai": 3,
    "ruangan": "05.4",
    "kodeRuangan": "032.3.05.4",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1068,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "033.3.01",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1069,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "033.3.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1070,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "033.3.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1071,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "033.3.04",
    "namaRuangan": "Ruang Seketaris Jurusan PKO",
    "koordinat": null
  },
  {
    "id": 1072,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": "04.1",
    "kodeRuangan": "033.3.04.1",
    "namaRuangan": "Kamar Mandi Sekhur",
    "koordinat": null
  },
  {
    "id": 1073,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "033.3.05",
    "namaRuangan": "Ruang Tata Usaha PKO",
    "koordinat": null
  },
  {
    "id": 1074,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "033.3.06",
    "namaRuangan": "Ruang Ketua Jurusan PKO",
    "koordinat": null
  },
  {
    "id": 1075,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": "06.1",
    "kodeRuangan": "033.3.06.1",
    "namaRuangan": "Kamar Mandi Kajur",
    "koordinat": null
  },
  {
    "id": 1076,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "033.3.07",
    "namaRuangan": "Ruang Ujian PKO",
    "koordinat": null
  },
  {
    "id": 1077,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "033.3.08",
    "namaRuangan": "Ruang Ujian PKO",
    "koordinat": null
  },
  {
    "id": 1078,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": "08.1",
    "kodeRuangan": "033.3.08.1",
    "namaRuangan": "Ruang Ujian PKO",
    "koordinat": null
  },
  {
    "id": 1079,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "033.3.09",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 1080,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "033.3.10",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1081,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "033.3.11",
    "namaRuangan": "Mushollah",
    "koordinat": null
  },
  {
    "id": 1082,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "033.3.12",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 1083,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 13,
    "kodeRuangan": "033.3.13",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1084,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 14,
    "kodeRuangan": "033.3.14",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1085,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 15,
    "kodeRuangan": "033.3.15",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1086,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 16,
    "kodeRuangan": "033.3.16",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1087,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 17,
    "kodeRuangan": "033.3.17",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1088,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 18,
    "kodeRuangan": "033.3.18",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1089,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 19,
    "kodeRuangan": "033.3.19",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1090,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 20,
    "kodeRuangan": "033.3.20",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1091,
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "lantai": 3,
    "ruangan": 21,
    "kodeRuangan": "033.3.21",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 1092,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "035.1.01",
    "namaRuangan": "Ruang Prodi P. Ekonomi Ilmu Ekonomi",
    "koordinat": null
  },
  {
    "id": 1093,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "035.1.02",
    "namaRuangan": "Ruang Prodi ADP dan Bisnis",
    "koordinat": null
  },
  {
    "id": 1094,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "035.1.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1095,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "035.1.04",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1096,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "035.1.05",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1097,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "035.1.06",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1098,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "035.1.07",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1099,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "035.1.08",
    "namaRuangan": "Ruang Prodi S2",
    "koordinat": null
  },
  {
    "id": 1100,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "035.1.09",
    "namaRuangan": "Ruang Kuliah S2",
    "koordinat": null
  },
  {
    "id": 1101,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "035.1.10",
    "namaRuangan": "Ruang Kuliah S2",
    "koordinat": null
  },
  {
    "id": 1102,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "035.1.11",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 1103,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "035.1.12",
    "namaRuangan": "Ruang Prodi, Management Prodi, Kewirausahaan",
    "koordinat": null
  },
  {
    "id": 1104,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "035.1.13",
    "namaRuangan": "Ruang Prof/Guru Besar",
    "koordinat": null
  },
  {
    "id": 1105,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "035.1.14",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1106,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 15,
    "kodeRuangan": "035.1.15",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1107,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 16,
    "kodeRuangan": "035.1.16",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1108,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 17,
    "kodeRuangan": "035.1.17",
    "namaRuangan": "Gudang ATK",
    "koordinat": null
  },
  {
    "id": 1109,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 18,
    "kodeRuangan": "035.1.18",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1110,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 19,
    "kodeRuangan": "035.1.19",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1111,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 1,
    "ruangan": 20,
    "kodeRuangan": "035.1.20",
    "namaRuangan": "Ruang Prodi, Akuntansi, Pend. Akuntansi",
    "koordinat": null
  },
  {
    "id": 1112,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 14,
    "kodeRuangan": "035.2.14",
    "namaRuangan": "Ruang Kontrol",
    "koordinat": null
  },
  {
    "id": 1113,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "035.2.01",
    "namaRuangan": "Ruang Tata Usaha Umum",
    "koordinat": null
  },
  {
    "id": 1114,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "035.2.02",
    "namaRuangan": "Ruang Seminar",
    "koordinat": null
  },
  {
    "id": 1115,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "035.2.03",
    "namaRuangan": "Ruang Sidang",
    "koordinat": null
  },
  {
    "id": 1116,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "035.2.04",
    "namaRuangan": "Gudang Aset",
    "koordinat": null
  },
  {
    "id": 1117,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "035.2.05",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1118,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "035.2.06",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1119,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "035.2.07",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1120,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "035.2.08",
    "namaRuangan": "Ruang Pantry",
    "koordinat": null
  },
  {
    "id": 1121,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "035.2.09",
    "namaRuangan": "Ruang Rapat",
    "koordinat": null
  },
  {
    "id": 1122,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "035.2.10",
    "namaRuangan": "Ruang TU Akademik dan Kemahasiswaan",
    "koordinat": null
  },
  {
    "id": 1123,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": null,
    "kodeRuangan": "035.2",
    "namaRuangan": "Hall",
    "koordinat": null
  },
  {
    "id": 1124,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "035.2.11",
    "namaRuangan": "Ruang Dekanat",
    "koordinat": null
  },
  {
    "id": 1125,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "035.2.12",
    "namaRuangan": "Ruang Prof",
    "koordinat": null
  },
  {
    "id": 1126,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 2,
    "ruangan": 13,
    "kodeRuangan": "035.2.13",
    "namaRuangan": "Prodi Pendidikan Ekonomi",
    "koordinat": null
  },
  {
    "id": 1127,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "035.3",
    "namaRuangan": "Tangga",
    "koordinat": null
  },
  {
    "id": 1128,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "035.3.01",
    "namaRuangan": "Aula Besar",
    "koordinat": null
  },
  {
    "id": 1129,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "035.3.02",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1130,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "035.3.03",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1131,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "035.3.04",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1132,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "035.3.05",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1133,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "035.3.06",
    "namaRuangan": "Aula Kecil",
    "koordinat": null
  },
  {
    "id": 1134,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "035.3.07",
    "namaRuangan": "Lab Multimedia dan Pasar Modal",
    "koordinat": null
  },
  {
    "id": 1135,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "035.3.08",
    "namaRuangan": "Ruang Ka Lab Bursa Efek",
    "koordinat": null
  },
  {
    "id": 1136,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "035.3.09",
    "namaRuangan": "Lab Perkantoran",
    "koordinat": null
  },
  {
    "id": 1137,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "035.3.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1138,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "035.3.11",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1139,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "035.3.12",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1140,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 13,
    "kodeRuangan": "035.3.13",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1141,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 14,
    "kodeRuangan": "035.3.14",
    "namaRuangan": "Ruang Arsip",
    "koordinat": null
  },
  {
    "id": 1142,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 15,
    "kodeRuangan": "035.3.15",
    "namaRuangan": "Ruang Kuliah S2",
    "koordinat": null
  },
  {
    "id": 1143,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 16,
    "kodeRuangan": "035.3.16",
    "namaRuangan": "Ruang Kuliah S2",
    "koordinat": null
  },
  {
    "id": 1144,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": 17,
    "kodeRuangan": "035.3.17",
    "namaRuangan": "Perpustakaan",
    "koordinat": null
  },
  {
    "id": 1145,
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "035.3",
    "namaRuangan": "Counter",
    "koordinat": null
  },
  {
    "id": 1146,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 25,
    "kodeRuangan": "036.1.25",
    "namaRuangan": "Ruang Kuliah S2",
    "koordinat": null
  },
  {
    "id": 1147,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "036.1.01",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1148,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "036.1.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1149,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "036.1.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1150,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "036.1.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1151,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "036.1.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1152,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "036.1.06",
    "namaRuangan": "Fotocopy",
    "koordinat": null
  },
  {
    "id": 1153,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "036.1.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1154,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "036.1.08",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1155,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "036.1.09",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1156,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "036.1.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1157,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "036.1.11",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1158,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "036.1.12",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1159,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "036.1.13",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1160,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "036.1.14",
    "namaRuangan": "Ruang Pantry",
    "koordinat": null
  },
  {
    "id": 1161,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 15,
    "kodeRuangan": "036.1.15",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1162,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 16,
    "kodeRuangan": "036.1.16",
    "namaRuangan": "Toilet Difabel",
    "koordinat": null
  },
  {
    "id": 1163,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 17,
    "kodeRuangan": "036.1.17",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1164,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 18,
    "kodeRuangan": "036.1.18",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1165,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 19,
    "kodeRuangan": "036.1.19",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1166,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 20,
    "kodeRuangan": "036.1.20",
    "namaRuangan": "Tempat Wudhu",
    "koordinat": null
  },
  {
    "id": 1167,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 21,
    "kodeRuangan": "036.1.21",
    "namaRuangan": "Mushola Ikhwan",
    "koordinat": null
  },
  {
    "id": 1168,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 22,
    "kodeRuangan": "036.1.22",
    "namaRuangan": "Wudhu Akhwat",
    "koordinat": null
  },
  {
    "id": 1169,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 23,
    "kodeRuangan": "036.1.23",
    "namaRuangan": "Mushola Akhwat",
    "koordinat": null
  },
  {
    "id": 1170,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 1,
    "ruangan": 24,
    "kodeRuangan": "036.1.24",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1171,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "036.2.01",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1172,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "036.2.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1173,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "036.2.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1174,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "036.2.04",
    "namaRuangan": "Lab Komputer Akutansi",
    "koordinat": null
  },
  {
    "id": 1175,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "036.2.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1176,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "036.2.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1177,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "036.2.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1178,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": null,
    "kodeRuangan": "036.2",
    "namaRuangan": "Tangga Sebelah Tenggara",
    "koordinat": null
  },
  {
    "id": 1179,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "036.2.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1180,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "036.2.08",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1181,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "036.2.09",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1182,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": null,
    "kodeRuangan": "036.2",
    "namaRuangan": "Hall Lantai II",
    "koordinat": null
  },
  {
    "id": 1183,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "036.2.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1184,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "036.2.11",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1185,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 13,
    "kodeRuangan": "036.2.13",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1186,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 14,
    "kodeRuangan": "036.2.14",
    "namaRuangan": "Janitor",
    "koordinat": null
  },
  {
    "id": 1187,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 15,
    "kodeRuangan": "036.2.15",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1188,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 16,
    "kodeRuangan": "036.2.16",
    "namaRuangan": "Lab Komputer Ekonomi",
    "koordinat": null
  },
  {
    "id": 1189,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 17,
    "kodeRuangan": "036.2.17",
    "namaRuangan": "Lab Komputer Bisnis",
    "koordinat": null
  },
  {
    "id": 1190,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 18,
    "kodeRuangan": "036.2.18",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1191,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 19,
    "kodeRuangan": "036.2.19",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1192,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 2,
    "ruangan": 20,
    "kodeRuangan": "036.2.20",
    "namaRuangan": "Ruang Sidang",
    "koordinat": null
  },
  {
    "id": 1193,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "036.3.01",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1194,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "036.3.02",
    "namaRuangan": "Lab Micro",
    "koordinat": null
  },
  {
    "id": 1195,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "036.3.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1196,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "036.3.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1197,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "036.3.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1198,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "036.3.06",
    "namaRuangan": "Ruang Seminar",
    "koordinat": null
  },
  {
    "id": 1199,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "036.3.07",
    "namaRuangan": "Ruang Seminar",
    "koordinat": null
  },
  {
    "id": 1200,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "036.3.08",
    "namaRuangan": "Ruang Seminar",
    "koordinat": null
  },
  {
    "id": 1201,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "036.3",
    "namaRuangan": "Tangga Sebelah Tenggara",
    "koordinat": null
  },
  {
    "id": 1202,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "036.3.09",
    "namaRuangan": "Ruang Seminar",
    "koordinat": null
  },
  {
    "id": 1203,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "036.3.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1204,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "036.3.11",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1205,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "036.3",
    "namaRuangan": "Hall",
    "koordinat": null
  },
  {
    "id": 1206,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "036.3.12",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1207,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 13,
    "kodeRuangan": "036.3.13",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1208,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 14,
    "kodeRuangan": "036.3.14",
    "namaRuangan": "Ruang Server",
    "koordinat": null
  },
  {
    "id": 1209,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 15,
    "kodeRuangan": "036.3.15",
    "namaRuangan": "Ruang Maintenance",
    "koordinat": null
  },
  {
    "id": 1210,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 16,
    "kodeRuangan": "036.3.16",
    "namaRuangan": "Ruang Maintenance",
    "koordinat": null
  },
  {
    "id": 1211,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 17,
    "kodeRuangan": "036.3.17",
    "namaRuangan": "Ruang Kontrol",
    "koordinat": null
  },
  {
    "id": 1212,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 18,
    "kodeRuangan": "036.3.18",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1213,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 19,
    "kodeRuangan": "036.3.19",
    "namaRuangan": "Ruang Janitor",
    "koordinat": null
  },
  {
    "id": 1214,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 20,
    "kodeRuangan": "036.3.20",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1215,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 21,
    "kodeRuangan": "036.3.21",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1216,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 22,
    "kodeRuangan": "036.3.22",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1217,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 23,
    "kodeRuangan": "036.3.23",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1218,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 24,
    "kodeRuangan": "036.3.24",
    "namaRuangan": "Ruang Ka. Lab",
    "koordinat": null
  },
  {
    "id": 1219,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 25,
    "kodeRuangan": "036.3.25",
    "namaRuangan": "Ruang Ka. Lab",
    "koordinat": null
  },
  {
    "id": 1220,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 26,
    "kodeRuangan": "036.3.26",
    "namaRuangan": "Ruang Ka. Lab",
    "koordinat": null
  },
  {
    "id": 1221,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 27,
    "kodeRuangan": "036.3.27",
    "namaRuangan": "Ruang Ka. Lab",
    "koordinat": null
  },
  {
    "id": 1222,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 28,
    "kodeRuangan": "036.3.28",
    "namaRuangan": "Ruang Ka. Lab",
    "koordinat": null
  },
  {
    "id": 1223,
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "lantai": 3,
    "ruangan": 29,
    "kodeRuangan": "036.3.29",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1224,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 1,
    "ruangan": null,
    "kodeRuangan": "037.1",
    "namaRuangan": "Selasar",
    "koordinat": null
  },
  {
    "id": 1225,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 1,
    "ruangan": null,
    "kodeRuangan": "037.1",
    "namaRuangan": "Tangga",
    "koordinat": null
  },
  {
    "id": 1226,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "037.1.01",
    "namaRuangan": "Kantor Administrasi",
    "koordinat": null
  },
  {
    "id": 1227,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "037.1.03",
    "namaRuangan": "Mushola",
    "koordinat": null
  },
  {
    "id": 1228,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "037.1.04",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1229,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "037.1.05",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1230,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "037.1.06",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1231,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": null,
    "kodeRuangan": "037.2",
    "namaRuangan": "Selasar",
    "koordinat": null
  },
  {
    "id": 1232,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": null,
    "kodeRuangan": "037.2",
    "namaRuangan": "Tangga",
    "koordinat": null
  },
  {
    "id": 1233,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "037.2.01",
    "namaRuangan": "Ruang Guru Besar",
    "koordinat": null
  },
  {
    "id": 1234,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "037.2.02",
    "namaRuangan": "Toilet WD II",
    "koordinat": null
  },
  {
    "id": 1235,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": "03.01",
    "kodeRuangan": "037.2.03.01",
    "namaRuangan": "Kantor Dekan",
    "koordinat": null
  },
  {
    "id": 1236,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "037.2.04",
    "namaRuangan": "Ruang Sidang",
    "koordinat": null
  },
  {
    "id": 1237,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "037.2.05",
    "namaRuangan": "Ruang Lab Komputer",
    "koordinat": null
  },
  {
    "id": 1238,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "037.2.06",
    "namaRuangan": "Toilet WD I dan WD III",
    "koordinat": null
  },
  {
    "id": 1239,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "037.2.07",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1240,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "037.2.08",
    "namaRuangan": "Toilet",
    "koordinat": null
  },
  {
    "id": 1241,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": "08.1",
    "kodeRuangan": "037.2.08.1",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1242,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": "08.2",
    "kodeRuangan": "037.2.08.2",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1243,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "037.2.09",
    "namaRuangan": "Kantor WD III",
    "koordinat": null
  },
  {
    "id": 1244,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "037.2.10",
    "namaRuangan": "Kantor WD I",
    "koordinat": null
  },
  {
    "id": 1245,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "037.2.11",
    "namaRuangan": "Kantor WD II",
    "koordinat": null
  },
  {
    "id": 1246,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "037.2.12",
    "namaRuangan": "Kantor PHK PGSD",
    "koordinat": null
  },
  {
    "id": 1247,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "037.3.01",
    "namaRuangan": "Toilet Wanita (Barat)",
    "koordinat": null
  },
  {
    "id": 1248,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "037.3.02",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1249,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "037.3.03",
    "namaRuangan": "Toilet Pria (Barat)",
    "koordinat": null
  },
  {
    "id": 1250,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "037.3.04",
    "namaRuangan": "Aula",
    "koordinat": null
  },
  {
    "id": 1251,
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "037.3.05",
    "namaRuangan": "Ruang Gugus Penjamin Mutu",
    "koordinat": null
  },
  {
    "id": 1252,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "038.1.01",
    "namaRuangan": "Pantry",
    "koordinat": null
  },
  {
    "id": 1253,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "038.1.02",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1254,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "038.1.03",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1255,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "038.1.04",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1256,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "038.1.05",
    "namaRuangan": "Ruang Sidang S2/S3",
    "koordinat": null
  },
  {
    "id": 1257,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "038.1.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1258,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "038.1.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1259,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "038.1.08",
    "namaRuangan": "Ruang Admin PGSD",
    "koordinat": null
  },
  {
    "id": 1260,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "038.1.09",
    "namaRuangan": "Prodi S2/S3",
    "koordinat": null
  },
  {
    "id": 1261,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "038.1.10",
    "namaRuangan": "Ruang Kajur Sekjur PGSD",
    "koordinat": null
  },
  {
    "id": 1262,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "038.1.11",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 1263,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "038.1.12",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1264,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "038.1.13",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1265,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "038.1.14",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1266,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 15,
    "kodeRuangan": "038.1.15",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1267,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 1,
    "ruangan": 16,
    "kodeRuangan": "038.1.16",
    "namaRuangan": "Ruang Mesin Air",
    "koordinat": null
  },
  {
    "id": 1268,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "038.2.01",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1269,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "038.2.02",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1270,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "038.2.03",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1271,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "038.2.04",
    "namaRuangan": "Ruang Dosen Penmas",
    "koordinat": null
  },
  {
    "id": 1272,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "038.2.05",
    "namaRuangan": "Ruang Kajur PLS",
    "koordinat": null
  },
  {
    "id": 1273,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "038.2.06",
    "namaRuangan": "Ruang Ka. Prodi PAUD",
    "koordinat": null
  },
  {
    "id": 1274,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "038.2.07",
    "namaRuangan": "Ruang Dosen BK",
    "koordinat": null
  },
  {
    "id": 1275,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "038.2.08",
    "namaRuangan": "Ruang Kajur BK",
    "koordinat": null
  },
  {
    "id": 1276,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "038.2.09",
    "namaRuangan": "Ruang Sekjur BK",
    "koordinat": null
  },
  {
    "id": 1277,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 13,
    "kodeRuangan": "038.2.13",
    "namaRuangan": "Ruang Lab BK Instrumentasi",
    "koordinat": null
  },
  {
    "id": 1278,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 14,
    "kodeRuangan": "038.2.14",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1279,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 15,
    "kodeRuangan": "038.2.15",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1280,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "038.2.12",
    "namaRuangan": "Ruang Lab BK Konseling Kelompok",
    "koordinat": null
  },
  {
    "id": 1281,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 16,
    "kodeRuangan": "038.2.16",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1282,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 17,
    "kodeRuangan": "038.2.17",
    "namaRuangan": "Ruang Tata Usaha BK",
    "koordinat": null
  },
  {
    "id": 1283,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "038.2.11",
    "namaRuangan": "Ruang Kontrol Lab/Operator",
    "koordinat": null
  },
  {
    "id": 1284,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "038.2.10",
    "namaRuangan": "Ruang Lab BK Konseling Individual",
    "koordinat": null
  },
  {
    "id": 1285,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 18,
    "kodeRuangan": "038.2.18",
    "namaRuangan": "Ruang Dosen PAUD",
    "koordinat": null
  },
  {
    "id": 1286,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 19,
    "kodeRuangan": "038.2.19",
    "namaRuangan": "Ruang Tata Usaha Penmas",
    "koordinat": null
  },
  {
    "id": 1287,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 2,
    "ruangan": 20,
    "kodeRuangan": "038.2.20",
    "namaRuangan": "Ruang Sekjur Penmas",
    "koordinat": null
  },
  {
    "id": 1288,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "038.3",
    "namaRuangan": "Selasar",
    "koordinat": null
  },
  {
    "id": 1289,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "038.3.01",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1290,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "038.3.02",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1291,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "038.3.03",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1292,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "038.3.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1293,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "038.3.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1294,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "038.3.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1295,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "038.3.07",
    "namaRuangan": "Kantor Zona Integritas",
    "koordinat": null
  },
  {
    "id": 1296,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "038.3.08",
    "namaRuangan": "Ruang Kuliah Micro Teaching",
    "koordinat": null
  },
  {
    "id": 1297,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "038.3.09",
    "namaRuangan": "Ruang Kuliah Micro Teaching",
    "koordinat": null
  },
  {
    "id": 1298,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "038.3.10",
    "namaRuangan": "Ruang Lab. Penmas",
    "koordinat": null
  },
  {
    "id": 1299,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "038.3.11",
    "namaRuangan": "Ruang Klasikal BK",
    "koordinat": null
  },
  {
    "id": 1300,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "038.3.12",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1301,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 13,
    "kodeRuangan": "038.3.13",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1302,
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "lantai": 3,
    "ruangan": 14,
    "kodeRuangan": "038.3.14",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1303,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "039.1.01",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1304,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "039.1.02",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1305,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "039.1.03",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1306,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "039.1.04",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1307,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "039.1.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1308,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "039.1.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1309,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "039.1.07",
    "namaRuangan": "Ruang Perpustakaan",
    "koordinat": null
  },
  {
    "id": 1310,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "039.1.08",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 1311,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "039.1.09",
    "namaRuangan": "Lab Daycare/Sanggar Anak Bangsa",
    "koordinat": null
  },
  {
    "id": 1312,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": null,
    "kodeRuangan": "039.1",
    "namaRuangan": "Teras",
    "koordinat": null
  },
  {
    "id": 1313,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "039.1.10",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1314,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "039.1.11",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1315,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 1,
    "ruangan": null,
    "kodeRuangan": "039.1",
    "namaRuangan": "Tangga",
    "koordinat": null
  },
  {
    "id": 1316,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "039.2.11",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1317,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "039.2.10",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1318,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 2,
    "ruangan": null,
    "kodeRuangan": "039.2",
    "namaRuangan": "Teras",
    "koordinat": null
  },
  {
    "id": 1319,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "039.2.08",
    "namaRuangan": "Ruang Lab Komputer",
    "koordinat": null
  },
  {
    "id": 1320,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "039.2.07",
    "namaRuangan": "Ruang Lab PKN/IPS",
    "koordinat": null
  },
  {
    "id": 1321,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "039.2.06",
    "namaRuangan": "Ruang Lab IPA",
    "koordinat": null
  },
  {
    "id": 1322,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "039.2.05",
    "namaRuangan": "Ruang Lab Matematika",
    "koordinat": null
  },
  {
    "id": 1323,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "039.2.04",
    "namaRuangan": "Ruang Lab Seni Budaya",
    "koordinat": null
  },
  {
    "id": 1324,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "039.2.03",
    "namaRuangan": "Kamar Mandi Khusus Pegawai/Dosen",
    "koordinat": null
  },
  {
    "id": 1325,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "039.2.02",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1326,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 2,
    "ruangan": 1,
    "kodeRuangan": "039.2.01",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1327,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "039.3.01",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1328,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "039.3.02",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1329,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "039.3.03",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1330,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "039.3.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1331,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "039.3.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1332,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "039.3.06",
    "namaRuangan": "Ruang Micro Teaching",
    "koordinat": null
  },
  {
    "id": 1333,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "039.3.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1334,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "039.3.08",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1335,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "039.3.09",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1336,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": null,
    "kodeRuangan": "039.3",
    "namaRuangan": "Selasar",
    "koordinat": null
  },
  {
    "id": 1337,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "039.3.10",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1338,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "039.3.11",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1339,
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "039.3.12",
    "namaRuangan": "Gudang",
    "koordinat": null
  },
  {
    "id": 1340,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "076.1.01",
    "namaRuangan": "Selasar",
    "koordinat": null
  },
  {
    "id": 1341,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "076.1.02",
    "namaRuangan": "Ruang Alat Produksi",
    "koordinat": null
  },
  {
    "id": 1342,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "076.1.03",
    "namaRuangan": "Ruang Alat Mesin",
    "koordinat": null
  },
  {
    "id": 1343,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "076.1.04",
    "namaRuangan": "Ruang Bahan Mesin",
    "koordinat": null
  },
  {
    "id": 1344,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "076.1.05",
    "namaRuangan": "Ruang Praktek Devisi Pabrikasi",
    "koordinat": null
  },
  {
    "id": 1345,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "076.1.06",
    "namaRuangan": "Ruang Praktek Devisi Permesinan",
    "koordinat": null
  },
  {
    "id": 1346,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "076.1.07",
    "namaRuangan": "Ruang Praktek Mahasiswa",
    "koordinat": null
  },
  {
    "id": 1347,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "076.1.08",
    "namaRuangan": "Ruang CNC",
    "koordinat": null
  },
  {
    "id": 1348,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "076.1.09",
    "namaRuangan": "Ruang Vokasi",
    "koordinat": null
  },
  {
    "id": 1349,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "076.1.10",
    "namaRuangan": "Ruang Laboratorium Kontrol Mesin Test",
    "koordinat": null
  },
  {
    "id": 1350,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": "10.1",
    "kodeRuangan": "076.1.10.1",
    "namaRuangan": "Ruang Alat",
    "koordinat": null
  },
  {
    "id": 1351,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "076.1.11",
    "namaRuangan": "Ruang Kepala Workshop",
    "koordinat": null
  },
  {
    "id": 1352,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "076.1.13",
    "namaRuangan": "Kamar Mandi",
    "koordinat": null
  },
  {
    "id": 1353,
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "lantai": 1,
    "ruangan": 14,
    "kodeRuangan": "076.1.14",
    "namaRuangan": "Kamar Mandi (Dosen)",
    "koordinat": null
  },
  {
    "id": 1354,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "077.1.02",
    "namaRuangan": "Ruang Kaprodi PTE",
    "koordinat": null
  },
  {
    "id": 1355,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "077.1.03",
    "namaRuangan": "Ruang Lab. Tenaga Instalasi Listrik",
    "koordinat": null
  },
  {
    "id": 1356,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "077.1.04",
    "namaRuangan": "Ruang Lab. Mekanotrika",
    "koordinat": null
  },
  {
    "id": 1357,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "077.1.05",
    "namaRuangan": "Ruang Dasar Pengukuran",
    "koordinat": null
  },
  {
    "id": 1358,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "077.1.06",
    "namaRuangan": "Ruang Lab. Bengkel",
    "koordinat": null
  },
  {
    "id": 1359,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "077.1.07",
    "namaRuangan": "Ruang Administrasi Perlengkapan",
    "koordinat": null
  },
  {
    "id": 1360,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "077.1.08",
    "namaRuangan": "Ruang Lab. Konservasi",
    "koordinat": null
  },
  {
    "id": 1361,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "077.1.09",
    "namaRuangan": "Ruang Kepala Workshop PTE",
    "koordinat": null
  },
  {
    "id": 1362,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "077.1.10",
    "namaRuangan": "Kamar Mandi Pria (Dosen)",
    "koordinat": null
  },
  {
    "id": 1363,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 1,
    "ruangan": 11,
    "kodeRuangan": "077.1.11",
    "namaRuangan": "Kamar Mandi Wanita (Dosen)",
    "koordinat": null
  },
  {
    "id": 1364,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 1,
    "ruangan": 12,
    "kodeRuangan": "077.1.12",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 1365,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 1,
    "ruangan": 13,
    "kodeRuangan": "077.1.13",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 1366,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 2,
    "kodeRuangan": "077.2.02",
    "namaRuangan": "Ruang Dosen",
    "koordinat": null
  },
  {
    "id": 1367,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 3,
    "kodeRuangan": "077.2.03",
    "namaRuangan": "Ruang Ketua Jurusan PTE",
    "koordinat": null
  },
  {
    "id": 1368,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 4,
    "kodeRuangan": "077.2.04",
    "namaRuangan": "Ruang Ka. Prodi TE",
    "koordinat": null
  },
  {
    "id": 1369,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 5,
    "kodeRuangan": "077.2.05",
    "namaRuangan": "Ruang Ka. Prodi PTIK",
    "koordinat": null
  },
  {
    "id": 1370,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 6,
    "kodeRuangan": "077.2.06",
    "namaRuangan": "Ruang Lab. Studio",
    "koordinat": null
  },
  {
    "id": 1371,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 7,
    "kodeRuangan": "077.2.07",
    "namaRuangan": "Ruang Printing",
    "koordinat": null
  },
  {
    "id": 1372,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 8,
    "kodeRuangan": "077.2.08",
    "namaRuangan": "Ruang Lab. Komputer A",
    "koordinat": null
  },
  {
    "id": 1373,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 9,
    "kodeRuangan": "077.2.09",
    "namaRuangan": "Ruang Lab. Digital",
    "koordinat": null
  },
  {
    "id": 1374,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 10,
    "kodeRuangan": "077.2.10",
    "namaRuangan": "Ruang Lab. Komputer B",
    "koordinat": null
  },
  {
    "id": 1375,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 11,
    "kodeRuangan": "077.2.11",
    "namaRuangan": "Ruang Lab. Micro Teaching",
    "koordinat": null
  },
  {
    "id": 1376,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 12,
    "kodeRuangan": "077.2.12",
    "namaRuangan": "Ruang Administrasi Jurusan PTE",
    "koordinat": null
  },
  {
    "id": 1377,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 13,
    "kodeRuangan": "077.2.13",
    "namaRuangan": "Kamar Mandi Pria",
    "koordinat": null
  },
  {
    "id": 1378,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 14,
    "kodeRuangan": "077.2.14",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 1379,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 2,
    "ruangan": 16,
    "kodeRuangan": "077.2.16",
    "namaRuangan": "Kamar Mandi Wanita",
    "koordinat": null
  },
  {
    "id": 1380,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 1,
    "kodeRuangan": "077.3.01",
    "namaRuangan": "Selasar",
    "koordinat": null
  },
  {
    "id": 1381,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 2,
    "kodeRuangan": "077.3.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1382,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 3,
    "kodeRuangan": "077.3.03",
    "namaRuangan": "Gedung Serbaguna",
    "koordinat": null
  },
  {
    "id": 1383,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 4,
    "kodeRuangan": "077.3.04",
    "namaRuangan": "Musholla",
    "koordinat": null
  },
  {
    "id": 1384,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 5,
    "kodeRuangan": "077.3.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1385,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 6,
    "kodeRuangan": "077.3.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1386,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 7,
    "kodeRuangan": "077.3.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1387,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 8,
    "kodeRuangan": "077.3.08",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1388,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 9,
    "kodeRuangan": "077.3.09",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1389,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 10,
    "kodeRuangan": "077.3.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1390,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 11,
    "kodeRuangan": "077.3.11",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1391,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 12,
    "kodeRuangan": "077.3.12",
    "namaRuangan": "Ruang Lab. PLTS",
    "koordinat": null
  },
  {
    "id": 1392,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 13,
    "kodeRuangan": "077.3.13",
    "namaRuangan": "Toilet Pria",
    "koordinat": null
  },
  {
    "id": 1393,
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "lantai": 3,
    "ruangan": 14,
    "kodeRuangan": "077.3.14",
    "namaRuangan": "Toilet Wanita",
    "koordinat": null
  },
  {
    "id": 1394,
    "kodeGedung": "190",
    "namaGedung": "Gedung Kuliah Bersama H. Anif",
    "lantai": 1,
    "ruangan": 1,
    "kodeRuangan": "190.1.01",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1395,
    "kodeGedung": "190",
    "namaGedung": "Gedung Kuliah Bersama H. Anif",
    "lantai": 1,
    "ruangan": 2,
    "kodeRuangan": "190.1.02",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1396,
    "kodeGedung": "190",
    "namaGedung": "Gedung Kuliah Bersama H. Anif",
    "lantai": 1,
    "ruangan": 3,
    "kodeRuangan": "190.1.03",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1397,
    "kodeGedung": "190",
    "namaGedung": "Gedung Kuliah Bersama H. Anif",
    "lantai": 1,
    "ruangan": 4,
    "kodeRuangan": "190.1.04",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1398,
    "kodeGedung": "190",
    "namaGedung": "Gedung Kuliah Bersama H. Anif",
    "lantai": 1,
    "ruangan": 5,
    "kodeRuangan": "190.1.05",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1399,
    "kodeGedung": "190",
    "namaGedung": "Gedung Kuliah Bersama H. Anif",
    "lantai": 1,
    "ruangan": 6,
    "kodeRuangan": "190.1.06",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1400,
    "kodeGedung": "190",
    "namaGedung": "Gedung Kuliah Bersama H. Anif",
    "lantai": 1,
    "ruangan": 7,
    "kodeRuangan": "190.1.07",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1401,
    "kodeGedung": "190",
    "namaGedung": "Gedung Kuliah Bersama H. Anif",
    "lantai": 1,
    "ruangan": 8,
    "kodeRuangan": "190.1.08",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1402,
    "kodeGedung": "190",
    "namaGedung": "Gedung Kuliah Bersama H. Anif",
    "lantai": 1,
    "ruangan": 9,
    "kodeRuangan": "190.1.09",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  },
  {
    "id": 1403,
    "kodeGedung": "190",
    "namaGedung": "Gedung Kuliah Bersama H. Anif",
    "lantai": 1,
    "ruangan": 10,
    "kodeRuangan": "190.1.10",
    "namaRuangan": "Ruang Kuliah",
    "koordinat": null
  }
];

/**
 * Data Ruangan Dikelompokkan per Gedung (Key: kodeGedung)
 */
export const dataGedung = {
  "001": {
    "kodeGedung": "001",
    "namaGedung": "Gedung Syawal",
    "namaSingkat": "Syawal",
    "sheetName": "001 Syawal",
    "totalLantai": 4,
    "daftarLantai": [
      1,
      2,
      3,
      4
    ],
    "totalRuangan": 38,
    "koordinat": null,
    "ruangan": [
      {
        "id": 1,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "001.1.01",
        "namaRuangan": "Ruang Informasi",
        "koordinat": null
      },
      {
        "id": 2,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "001.1.03",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 3,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "001.1.04",
        "namaRuangan": "Toilet Disabilitas",
        "koordinat": null
      },
      {
        "id": 4,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "001.1.05",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 5,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "001.1.06",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 6,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "001.1.07",
        "namaRuangan": "Gudang Inventaris",
        "koordinat": null
      },
      {
        "id": 7,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "001.1.10",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 8,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "001.1.11",
        "namaRuangan": "Ruang Pelayanan BMN",
        "koordinat": null
      },
      {
        "id": 9,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 1,
        "ruangan": "xx",
        "kodeRuangan": "001.1.xx",
        "namaRuangan": "Ruang Arsip",
        "koordinat": null
      },
      {
        "id": 10,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 1,
        "ruangan": "xx",
        "kodeRuangan": "001.1.xx",
        "namaRuangan": "Pintu Khusus Pegawai/Dosen",
        "koordinat": null
      },
      {
        "id": 11,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 1,
        "ruangan": null,
        "kodeRuangan": "001.1",
        "namaRuangan": "Lift Sebelah Utara",
        "koordinat": null
      },
      {
        "id": 12,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "001.2.02",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 13,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "001.2.03",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 14,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "001.2.04",
        "namaRuangan": "Toilet Disabilitas",
        "koordinat": null
      },
      {
        "id": 15,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "001.2.05",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 16,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "001.2.06",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 17,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "001.2.08",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 18,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "001.2.09",
        "namaRuangan": "Ruang Wudhu Pria",
        "koordinat": null
      },
      {
        "id": 19,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "001.2.10",
        "namaRuangan": "Ruang Wudhu Wanita",
        "koordinat": null
      },
      {
        "id": 20,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "001.2.12",
        "namaRuangan": "Ruang Guru Besar",
        "koordinat": null
      },
      {
        "id": 21,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 2,
        "ruangan": "xx",
        "kodeRuangan": "001.2.xx",
        "namaRuangan": "Ruang BKD",
        "koordinat": null
      },
      {
        "id": 22,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 2,
        "ruangan": "xx",
        "kodeRuangan": "001.2.xx",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 23,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 2,
        "ruangan": null,
        "kodeRuangan": "001.2",
        "namaRuangan": "Lift Sebelah Utara",
        "koordinat": null
      },
      {
        "id": 24,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "001.3.01",
        "namaRuangan": "Ruang Aula A",
        "koordinat": null
      },
      {
        "id": 25,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "001.3.03",
        "namaRuangan": "Panel",
        "koordinat": null
      },
      {
        "id": 26,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "001.3.04",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 27,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "001.3.05",
        "namaRuangan": "Toilet Disabilitas",
        "koordinat": null
      },
      {
        "id": 28,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "001.3.06",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 29,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "001.3.07",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 30,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "001.3.10",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 31,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "001.3.12",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 32,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": 13,
        "kodeRuangan": "001.3.13",
        "namaRuangan": "Ruang Aula D",
        "koordinat": null
      },
      {
        "id": 33,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": "xx",
        "kodeRuangan": "001.3.xx",
        "namaRuangan": "Aula B",
        "koordinat": null
      },
      {
        "id": 34,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": "xx",
        "kodeRuangan": "001.3.xx",
        "namaRuangan": "Aula C",
        "koordinat": null
      },
      {
        "id": 35,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": "xx",
        "kodeRuangan": "001.3.xx",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 36,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "001.3",
        "namaRuangan": "Hall",
        "koordinat": null
      },
      {
        "id": 37,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "001.3",
        "namaRuangan": "Lift Sebelah Selatan",
        "koordinat": null
      },
      {
        "id": 38,
        "kodeGedung": "001",
        "namaGedung": "Gedung Syawal",
        "lantai": 4,
        "ruangan": null,
        "kodeRuangan": "001.4",
        "namaRuangan": "Roof Top",
        "koordinat": null
      }
    ]
  },
  "002": {
    "kodeGedung": "002",
    "namaGedung": "Gedung Matematika",
    "namaSingkat": "Matematika",
    "sheetName": "002 Matematika",
    "totalLantai": 8,
    "daftarLantai": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8
    ],
    "totalRuangan": 98,
    "koordinat": null,
    "ruangan": [
      {
        "id": 39,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "002.1.01",
        "namaRuangan": "Ruang Administrasi Jurusan",
        "koordinat": null
      },
      {
        "id": 40,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "002.1.02",
        "namaRuangan": "Ruang Tunggu",
        "koordinat": null
      },
      {
        "id": 41,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "002.1.03",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 42,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "002.1.04",
        "namaRuangan": "Kamar Mandi Perempuan",
        "koordinat": null
      },
      {
        "id": 43,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "002.1.05",
        "namaRuangan": "Kamar Mandi Laki-laki",
        "koordinat": null
      },
      {
        "id": 44,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "002.1.06",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      },
      {
        "id": 45,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "002.1.07",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 46,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "002.1.08",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 47,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "002.1.09",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      },
      {
        "id": 48,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "002.1.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 49,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "002.1.11",
        "namaRuangan": "Ruang Ketua Kaprodi Matematika",
        "koordinat": null
      },
      {
        "id": 50,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "002.1.12",
        "namaRuangan": "Ruang Ketua Pendidikan Matematika",
        "koordinat": null
      },
      {
        "id": 51,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "002.1.13",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 52,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "002.1.14",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 53,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "002.2.01",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 54,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "002.2.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 55,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "002.2.03",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 56,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "002.2.04",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 57,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "002.2.05",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 58,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "002.2.06",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 59,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "002.2.07",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 60,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "002.2.08",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      },
      {
        "id": 61,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "002.2.09",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 62,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "002.2.10",
        "namaRuangan": "Ruang Akreditasi",
        "koordinat": null
      },
      {
        "id": 63,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "002.3.01",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 64,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "002.3.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 65,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "002.3.03",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 66,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "002.3.04",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 67,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "002.3.05",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 68,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "002.3.06",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      },
      {
        "id": 69,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "002.3.07",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 70,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "002.3.08",
        "namaRuangan": "Panel",
        "koordinat": null
      },
      {
        "id": 71,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "002.3.09",
        "namaRuangan": "Ruang Tempat Wudhu",
        "koordinat": null
      },
      {
        "id": 72,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "002.3.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 73,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "002.3.11",
        "namaRuangan": "Ruang Ujian",
        "koordinat": null
      },
      {
        "id": 74,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "002.3.12",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 75,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 3,
        "ruangan": 13,
        "kodeRuangan": "002.3.13",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 76,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 1,
        "kodeRuangan": "002.4.01",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 77,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 2,
        "kodeRuangan": "002.4.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 78,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 3,
        "kodeRuangan": "002.4.03",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 79,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 4,
        "kodeRuangan": "002.4.04",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 80,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 5,
        "kodeRuangan": "002.4.05",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 81,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 6,
        "kodeRuangan": "002.4.06",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 82,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 7,
        "kodeRuangan": "002.4.07",
        "namaRuangan": "Tempat Wudhu",
        "koordinat": null
      },
      {
        "id": 83,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 8,
        "kodeRuangan": "002.4.08",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 84,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 9,
        "kodeRuangan": "002.4.09",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 85,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 10,
        "kodeRuangan": "002.4.10",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      },
      {
        "id": 86,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 11,
        "kodeRuangan": "002.4.11",
        "namaRuangan": "Ruang Penguji",
        "koordinat": null
      },
      {
        "id": 87,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 12,
        "kodeRuangan": "002.4.12",
        "namaRuangan": "Ruang Mikroteaching",
        "koordinat": null
      },
      {
        "id": 88,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 13,
        "kodeRuangan": "002.4.13",
        "namaRuangan": "Ruang Microteaching",
        "koordinat": null
      },
      {
        "id": 89,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 14,
        "kodeRuangan": "002.4.14",
        "namaRuangan": "Ruang Penguji",
        "koordinat": null
      },
      {
        "id": 90,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 15,
        "kodeRuangan": "002.4.15",
        "namaRuangan": "Ruang Penguji",
        "koordinat": null
      },
      {
        "id": 91,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 16,
        "kodeRuangan": "002.4.16",
        "namaRuangan": "Ruang Microteaching",
        "koordinat": null
      },
      {
        "id": 92,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 17,
        "kodeRuangan": "002.4.17",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 93,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 4,
        "ruangan": 18,
        "kodeRuangan": "002.4.18",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 94,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 1,
        "kodeRuangan": "002.5.01",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 95,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 2,
        "kodeRuangan": "002.5.02",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 96,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 3,
        "kodeRuangan": "002.5.03",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 97,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 4,
        "kodeRuangan": "002.5.04",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 98,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 5,
        "kodeRuangan": "002.5.05",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 99,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 6,
        "kodeRuangan": "002.5.06",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 100,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 7,
        "kodeRuangan": "002.5.07",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 101,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 8,
        "kodeRuangan": "002.5.08",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 102,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 9,
        "kodeRuangan": "002.5.09",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 103,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 10,
        "kodeRuangan": "002.5.10",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      },
      {
        "id": 104,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 11,
        "kodeRuangan": "002.5.11",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 105,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 12,
        "kodeRuangan": "002.5.12",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 106,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 5,
        "ruangan": 13,
        "kodeRuangan": "002.5.13",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 107,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 1,
        "kodeRuangan": "002.6.01",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 108,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 2,
        "kodeRuangan": "002.6.02",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 109,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 3,
        "kodeRuangan": "002.6.03",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 110,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 4,
        "kodeRuangan": "002.6.04",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 111,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 5,
        "kodeRuangan": "002.6.05",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 112,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 6,
        "kodeRuangan": "002.6.06",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 113,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 7,
        "kodeRuangan": "002.6.07",
        "namaRuangan": "Tempat Wudhu",
        "koordinat": null
      },
      {
        "id": 114,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 8,
        "kodeRuangan": "002.6.08",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 115,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 9,
        "kodeRuangan": "002.6.09",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 116,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 10,
        "kodeRuangan": "002.6.10",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      },
      {
        "id": 117,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 11,
        "kodeRuangan": "002.6.11",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 118,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 12,
        "kodeRuangan": "002.6.12",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 119,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 13,
        "kodeRuangan": "002.6.13",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 120,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 6,
        "ruangan": 14,
        "kodeRuangan": "002.6.14",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 121,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 7,
        "ruangan": 1,
        "kodeRuangan": "002.7.01",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 122,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 7,
        "ruangan": 2,
        "kodeRuangan": "002.7.02",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 123,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 7,
        "ruangan": 3,
        "kodeRuangan": "002.7.03",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 124,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 7,
        "ruangan": 4,
        "kodeRuangan": "002.7.04",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 125,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 7,
        "ruangan": 5,
        "kodeRuangan": "002.7.05",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 126,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 7,
        "ruangan": 6,
        "kodeRuangan": "002.7.06",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 127,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 7,
        "ruangan": 7,
        "kodeRuangan": "002.7.07",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 128,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 7,
        "ruangan": 8,
        "kodeRuangan": "002.7.08",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      },
      {
        "id": 129,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 7,
        "ruangan": 9,
        "kodeRuangan": "002.7.09",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 130,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 7,
        "ruangan": 10,
        "kodeRuangan": "002.7.10",
        "namaRuangan": "Ruang Baca",
        "koordinat": null
      },
      {
        "id": 131,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 7,
        "ruangan": 11,
        "kodeRuangan": "002.7.11",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 132,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 7,
        "ruangan": 12,
        "kodeRuangan": "002.7.12",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 133,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 8,
        "ruangan": 1,
        "kodeRuangan": "002.8.01",
        "namaRuangan": "Ruang Himpunan Mahasiswa Jurusan",
        "koordinat": null
      },
      {
        "id": 134,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 8,
        "ruangan": 2,
        "kodeRuangan": "002.8.02",
        "namaRuangan": "Koridor (ditutup)",
        "koordinat": null
      },
      {
        "id": 135,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 8,
        "ruangan": 14,
        "kodeRuangan": "002.8.14",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 136,
        "kodeGedung": "002",
        "namaGedung": "Gedung Matematika",
        "lantai": 8,
        "ruangan": 15,
        "kodeRuangan": "002.8.15",
        "namaRuangan": "Lift",
        "koordinat": null
      }
    ]
  },
  "003": {
    "kodeGedung": "003",
    "namaGedung": "Gedung Kimia",
    "namaSingkat": "Kimia",
    "sheetName": "003 Kimia",
    "totalLantai": 10,
    "daftarLantai": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "totalRuangan": 113,
    "koordinat": null,
    "ruangan": [
      {
        "id": 137,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "003.1.01",
        "namaRuangan": "Ruang Administrasi Jurusan",
        "koordinat": null
      },
      {
        "id": 138,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "003.1.02",
        "namaRuangan": "Ruang Tunggu",
        "koordinat": null
      },
      {
        "id": 139,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "003.1.03",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 140,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "003.1.04",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 141,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "003.1.05",
        "namaRuangan": "Toilet Dosen A",
        "koordinat": null
      },
      {
        "id": 142,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "003.1.06",
        "namaRuangan": "Toilet Dosen B",
        "koordinat": null
      },
      {
        "id": 143,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "003.1.07",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 144,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "003.1.08",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 145,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "003.1.09",
        "namaRuangan": "Ruang Control",
        "koordinat": null
      },
      {
        "id": 146,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "003.1.10",
        "namaRuangan": "Ruang Kepala Lab Kimia",
        "koordinat": null
      },
      {
        "id": 147,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "003.1.11",
        "namaRuangan": "Ruang Ketua Prodi Kimia",
        "koordinat": null
      },
      {
        "id": 148,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "003.1.12",
        "namaRuangan": "Ruang Ketua Prodi Pendidikan Kimia",
        "koordinat": null
      },
      {
        "id": 149,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "003.1.13",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 150,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "003.1.14",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 151,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": 15,
        "kodeRuangan": "003.1.15",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 152,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 1,
        "ruangan": null,
        "kodeRuangan": "003.1",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 153,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "003.2.01",
        "namaRuangan": "Ruang Penguji A",
        "koordinat": null
      },
      {
        "id": 154,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "003.2.02",
        "namaRuangan": "Ruang Micro Teaching A",
        "koordinat": null
      },
      {
        "id": 155,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "003.2.03",
        "namaRuangan": "Ruang Mikroteaching B",
        "koordinat": null
      },
      {
        "id": 156,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "003.2.04",
        "namaRuangan": "Ruang Penguji B",
        "koordinat": null
      },
      {
        "id": 157,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "003.2.05",
        "namaRuangan": "Ruang Penguji C",
        "koordinat": null
      },
      {
        "id": 158,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "003.2.06",
        "namaRuangan": "Ruang Microteaching C",
        "koordinat": null
      },
      {
        "id": 159,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "003.2.07",
        "namaRuangan": "Ruang Ketua Prodi S2 Kimia",
        "koordinat": null
      },
      {
        "id": 160,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "003.2.08",
        "namaRuangan": "Ruang Ketua Prodi S2 Pendidikan Kimia",
        "koordinat": null
      },
      {
        "id": 161,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "003.2.09",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 162,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "003.2.10",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 163,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "003.2.11",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 164,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "003.2.12",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 165,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 13,
        "kodeRuangan": "003.2.13",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 166,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 14,
        "kodeRuangan": "003.2.14",
        "namaRuangan": "Ruang Rapat Jurusan",
        "koordinat": null
      },
      {
        "id": 167,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 15,
        "kodeRuangan": "003.2.15",
        "namaRuangan": "Ruang Penguji D",
        "koordinat": null
      },
      {
        "id": 168,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 16,
        "kodeRuangan": "003.2.16",
        "namaRuangan": "Ruang Microteaching D",
        "koordinat": null
      },
      {
        "id": 169,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 17,
        "kodeRuangan": "003.2.17",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 170,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 18,
        "kodeRuangan": "003.2.18",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 171,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": 19,
        "kodeRuangan": "003.2.19",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 172,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 2,
        "ruangan": null,
        "kodeRuangan": "003.2",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 173,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "003.3.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 174,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "003.3.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 175,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "003.3.03",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 176,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "003.3.04",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 177,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "003.3.05",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 178,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "003.3.07",
        "namaRuangan": "Toilet Difabel",
        "koordinat": null
      },
      {
        "id": 179,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "003.3.08",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 180,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "003.3.09",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 181,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "003.3.10",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 182,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "003.3.11",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 183,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "003.3",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 184,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 4,
        "ruangan": 1,
        "kodeRuangan": "003.4.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 185,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 4,
        "ruangan": 2,
        "kodeRuangan": "003.4.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 186,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 4,
        "ruangan": 3,
        "kodeRuangan": "003.4.03",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 187,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 4,
        "ruangan": 4,
        "kodeRuangan": "003.4.04",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 188,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 4,
        "ruangan": 5,
        "kodeRuangan": "003.4.05",
        "namaRuangan": "Tempat Wudhu",
        "koordinat": null
      },
      {
        "id": 189,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 4,
        "ruangan": 6,
        "kodeRuangan": "003.4.06",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 190,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 4,
        "ruangan": 7,
        "kodeRuangan": "003.4.07",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 191,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 4,
        "ruangan": 8,
        "kodeRuangan": "003.4.08",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 192,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 4,
        "ruangan": 9,
        "kodeRuangan": "003.4.09",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 193,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 4,
        "ruangan": 10,
        "kodeRuangan": "003.4.10",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 194,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 4,
        "ruangan": null,
        "kodeRuangan": "003.4",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 195,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 4,
        "ruangan": null,
        "kodeRuangan": "003.4",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 196,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 5,
        "ruangan": 1,
        "kodeRuangan": "003.5.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 197,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 5,
        "ruangan": 2,
        "kodeRuangan": "003.5.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 198,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 5,
        "ruangan": 3,
        "kodeRuangan": "003.5.03",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 199,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 5,
        "ruangan": 4,
        "kodeRuangan": "003.5.04",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 200,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 5,
        "ruangan": 5,
        "kodeRuangan": "003.5.05",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 201,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 5,
        "ruangan": 6,
        "kodeRuangan": "003.5.06",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 202,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 5,
        "ruangan": 7,
        "kodeRuangan": "003.5.07",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 203,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 5,
        "ruangan": 8,
        "kodeRuangan": "003.5.08",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 204,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 5,
        "ruangan": 9,
        "kodeRuangan": "003.5.09",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 205,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 5,
        "ruangan": 10,
        "kodeRuangan": "003.5.10",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 206,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 5,
        "ruangan": 11,
        "kodeRuangan": "003.5.11",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 207,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 5,
        "ruangan": null,
        "kodeRuangan": "003.5",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 208,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 6,
        "ruangan": 1,
        "kodeRuangan": "003.6.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 209,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 6,
        "ruangan": 2,
        "kodeRuangan": "003.6.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 210,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 6,
        "ruangan": 3,
        "kodeRuangan": "003.6.03",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 211,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 6,
        "ruangan": 4,
        "kodeRuangan": "003.6.04",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 212,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 6,
        "ruangan": 5,
        "kodeRuangan": "003.6.05",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 213,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 6,
        "ruangan": 6,
        "kodeRuangan": "003.6.06",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 214,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 6,
        "ruangan": 7,
        "kodeRuangan": "003.6.07",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 215,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 6,
        "ruangan": 8,
        "kodeRuangan": "003.6.08",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 216,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 6,
        "ruangan": 9,
        "kodeRuangan": "003.6.09",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 217,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 6,
        "ruangan": 10,
        "kodeRuangan": "003.6.10",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 218,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 6,
        "ruangan": null,
        "kodeRuangan": "003.6",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 219,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 7,
        "ruangan": 1,
        "kodeRuangan": "003.7.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 220,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 7,
        "ruangan": 2,
        "kodeRuangan": "003.7.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 221,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 7,
        "ruangan": 3,
        "kodeRuangan": "003.7.03",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 222,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 7,
        "ruangan": 4,
        "kodeRuangan": "003.7.04",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 223,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 7,
        "ruangan": 5,
        "kodeRuangan": "003.7.05",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 224,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 7,
        "ruangan": 6,
        "kodeRuangan": "003.7.06",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 225,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 7,
        "ruangan": 7,
        "kodeRuangan": "003.7.07",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 226,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 7,
        "ruangan": 8,
        "kodeRuangan": "003.7.08",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 227,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 7,
        "ruangan": 9,
        "kodeRuangan": "003.7.09",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 228,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 7,
        "ruangan": 10,
        "kodeRuangan": "003.7.10",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 229,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 7,
        "ruangan": "xx",
        "kodeRuangan": "003.7.xx",
        "namaRuangan": "Ruang Janitor",
        "koordinat": null
      },
      {
        "id": 230,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 7,
        "ruangan": null,
        "kodeRuangan": "003.7",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 231,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 8,
        "ruangan": 1,
        "kodeRuangan": "003.8.01",
        "namaRuangan": "Ruang Diskusi",
        "koordinat": null
      },
      {
        "id": 232,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 8,
        "ruangan": 2,
        "kodeRuangan": "003.8.02",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 233,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 8,
        "ruangan": 3,
        "kodeRuangan": "003.8.03",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 234,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 8,
        "ruangan": 4,
        "kodeRuangan": "003.8.04",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 235,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 8,
        "ruangan": 5,
        "kodeRuangan": "003.8.05",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 236,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 8,
        "ruangan": null,
        "kodeRuangan": "003.8",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 237,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 9,
        "ruangan": 1,
        "kodeRuangan": "003.9.01",
        "namaRuangan": "Ruang Diskusi",
        "koordinat": null
      },
      {
        "id": 238,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 9,
        "ruangan": 2,
        "kodeRuangan": "003.9.02",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 239,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 9,
        "ruangan": 3,
        "kodeRuangan": "003.9.03",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 240,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 9,
        "ruangan": 4,
        "kodeRuangan": "003.9.04",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 241,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 9,
        "ruangan": 5,
        "kodeRuangan": "003.9.05",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 242,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 9,
        "ruangan": null,
        "kodeRuangan": "003.9",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 243,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 10,
        "ruangan": 1,
        "kodeRuangan": "003.10.01",
        "namaRuangan": "Ruang Komunitas Mahasiswa",
        "koordinat": null
      },
      {
        "id": 244,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 10,
        "ruangan": 2,
        "kodeRuangan": "003.10.02",
        "namaRuangan": "Ruang Pre Function",
        "koordinat": null
      },
      {
        "id": 245,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 10,
        "ruangan": 3,
        "kodeRuangan": "003.10.03",
        "namaRuangan": "Ruang Serbaguna",
        "koordinat": null
      },
      {
        "id": 246,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 10,
        "ruangan": 4,
        "kodeRuangan": "003.10.04",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 247,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 10,
        "ruangan": 5,
        "kodeRuangan": "003.10.05",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 248,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 10,
        "ruangan": 6,
        "kodeRuangan": "003.10.06",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 249,
        "kodeGedung": "003",
        "namaGedung": "Gedung Kimia",
        "lantai": 10,
        "ruangan": null,
        "kodeRuangan": "003.10",
        "namaRuangan": "Lobby",
        "koordinat": null
      }
    ]
  },
  "004": {
    "kodeGedung": "004",
    "namaGedung": "Gedung Fisika",
    "namaSingkat": "Fisika",
    "sheetName": "004 Fisika",
    "totalLantai": 8,
    "daftarLantai": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8
    ],
    "totalRuangan": 96,
    "koordinat": null,
    "ruangan": [
      {
        "id": 250,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "004.1.01",
        "namaRuangan": "Ruang Administrasi Jurusan",
        "koordinat": null
      },
      {
        "id": 251,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "004.1.02",
        "namaRuangan": "Ruang Tunggu",
        "koordinat": null
      },
      {
        "id": 252,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "004.1.03",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 253,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "004.1.04",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 254,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "004.1.05",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 255,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "004.1.06",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 256,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "004.1.07",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 257,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "004.1.08",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 258,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "004.1.09",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 259,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "004.1.10",
        "namaRuangan": "Ruang Rapat Jurusan",
        "koordinat": null
      },
      {
        "id": 260,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "004.1.11",
        "namaRuangan": "Ruang Kepala Prodi Pendidikan Fisika",
        "koordinat": null
      },
      {
        "id": 261,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "004.1.12",
        "namaRuangan": "Ruang Kepala Prodi Fisika",
        "koordinat": null
      },
      {
        "id": 262,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "004.1.13",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 263,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "004.1.14",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 264,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "004.2.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 265,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "004.2.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 266,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "004.2.03",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 267,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "004.2.04",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 268,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "004.2.05",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 269,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "004.2.06",
        "namaRuangan": "Toilet Difable",
        "koordinat": null
      },
      {
        "id": 270,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "004.2.07",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 271,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "004.2.08",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 272,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "004.2.09",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 273,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "004.2.10",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 274,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "004.2.11",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 275,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "004.3.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 276,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "004.3.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 277,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "004.3.03",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 278,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "004.3.04",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 279,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "004.3.05",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 280,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "004.3.06",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 281,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "004.3.07",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 282,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "004.3.08",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 283,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "004.3.09",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 284,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "004.3.10",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 285,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "004.3.11",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 286,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "004.3.12",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 287,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 1,
        "kodeRuangan": "004.4.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 288,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 2,
        "kodeRuangan": "004.4.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 289,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 4,
        "kodeRuangan": "004.4.04",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 290,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 5,
        "kodeRuangan": "004.4.05",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 291,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 6,
        "kodeRuangan": "004.4.06",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 292,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 7,
        "kodeRuangan": "004.4.07",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 293,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 8,
        "kodeRuangan": "004.4.08",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 294,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 9,
        "kodeRuangan": "004.4.09",
        "namaRuangan": "Ruang Penguji A",
        "koordinat": null
      },
      {
        "id": 295,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 10,
        "kodeRuangan": "004.4.10",
        "namaRuangan": "Ruang Micro Teaching A",
        "koordinat": null
      },
      {
        "id": 296,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 11,
        "kodeRuangan": "004.4.11",
        "namaRuangan": "Ruang Micro Teaching B",
        "koordinat": null
      },
      {
        "id": 297,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 12,
        "kodeRuangan": "004.4.12",
        "namaRuangan": "Ruang Penguji B",
        "koordinat": null
      },
      {
        "id": 298,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 13,
        "kodeRuangan": "004.4.13",
        "namaRuangan": "Ruang Penguji C",
        "koordinat": null
      },
      {
        "id": 299,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 14,
        "kodeRuangan": "004.4.14",
        "namaRuangan": "Ruang Microteaching C",
        "koordinat": null
      },
      {
        "id": 300,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 15,
        "kodeRuangan": "004.4.15",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 301,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 4,
        "ruangan": 16,
        "kodeRuangan": "004.4.16",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 302,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 5,
        "ruangan": 1,
        "kodeRuangan": "004.5.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 303,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 5,
        "ruangan": 2,
        "kodeRuangan": "004.5.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 304,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 5,
        "ruangan": 3,
        "kodeRuangan": "004.5.03",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 305,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 5,
        "ruangan": 4,
        "kodeRuangan": "004.5.04",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 306,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 5,
        "ruangan": 5,
        "kodeRuangan": "004.5.05",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 307,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 5,
        "ruangan": 6,
        "kodeRuangan": "004.5.06",
        "namaRuangan": "Ruang Control",
        "koordinat": null
      },
      {
        "id": 308,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 5,
        "ruangan": 7,
        "kodeRuangan": "004.5.07",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 309,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 5,
        "ruangan": 8,
        "kodeRuangan": "004.5.08",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 310,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 5,
        "ruangan": 9,
        "kodeRuangan": "004.5.09",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 311,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 5,
        "ruangan": 10,
        "kodeRuangan": "004.5.10",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 312,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 5,
        "ruangan": 11,
        "kodeRuangan": "004.5.11",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 313,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 5,
        "ruangan": 12,
        "kodeRuangan": "004.5.12",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 314,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 1,
        "kodeRuangan": "004.6.01",
        "namaRuangan": "Ruang Dosen A",
        "koordinat": null
      },
      {
        "id": 315,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 2,
        "kodeRuangan": "004.6.02",
        "namaRuangan": "Ruang Dosen B",
        "koordinat": null
      },
      {
        "id": 316,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 3,
        "kodeRuangan": "004.6.03",
        "namaRuangan": "Ruang Dosen C",
        "koordinat": null
      },
      {
        "id": 317,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 4,
        "kodeRuangan": "004.6.04",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 318,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 5,
        "kodeRuangan": "004.6.05",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 319,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 6,
        "kodeRuangan": "004.6.06",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 320,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 7,
        "kodeRuangan": "004.6.07",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 321,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 8,
        "kodeRuangan": "004.6.08",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 322,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 9,
        "kodeRuangan": "004.6.09",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 323,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 10,
        "kodeRuangan": "004.6.10",
        "namaRuangan": "Ruang Dosen D",
        "koordinat": null
      },
      {
        "id": 324,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 11,
        "kodeRuangan": "004.6.11",
        "namaRuangan": "Ruang Dosen E",
        "koordinat": null
      },
      {
        "id": 325,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 12,
        "kodeRuangan": "004.6.12",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 326,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 6,
        "ruangan": 13,
        "kodeRuangan": "004.6.13",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 327,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 1,
        "kodeRuangan": "004.7.01",
        "namaRuangan": "Ruang Dosen A",
        "koordinat": null
      },
      {
        "id": 328,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 2,
        "kodeRuangan": "004.7.02",
        "namaRuangan": "Ruang Dosen B",
        "koordinat": null
      },
      {
        "id": 329,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 3,
        "kodeRuangan": "004.7.03",
        "namaRuangan": "Ruang Dosen C",
        "koordinat": null
      },
      {
        "id": 330,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 4,
        "kodeRuangan": "004.7.04",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 331,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 5,
        "kodeRuangan": "004.7.05",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 332,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 6,
        "kodeRuangan": "004.7.06",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 333,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 7,
        "kodeRuangan": "004.7.07",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 334,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 8,
        "kodeRuangan": "004.7.08",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 335,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 9,
        "kodeRuangan": "004.7.09",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 336,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 10,
        "kodeRuangan": "004.7.10",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 337,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 11,
        "kodeRuangan": "004.7.11",
        "namaRuangan": "Ruang Dosen D",
        "koordinat": null
      },
      {
        "id": 338,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 12,
        "kodeRuangan": "004.7.12",
        "namaRuangan": "Ruang Dosen E",
        "koordinat": null
      },
      {
        "id": 339,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 13,
        "kodeRuangan": "004.7.13",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 340,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 7,
        "ruangan": 14,
        "kodeRuangan": "004.7.14",
        "namaRuangan": "Lift",
        "koordinat": null
      },
      {
        "id": 341,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 8,
        "ruangan": 1,
        "kodeRuangan": "004.8.01",
        "namaRuangan": "Ruang Komunitas",
        "koordinat": null
      },
      {
        "id": 342,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 8,
        "ruangan": 2,
        "kodeRuangan": "004.8.02",
        "namaRuangan": "Ruang Pre Function",
        "koordinat": null
      },
      {
        "id": 343,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 8,
        "ruangan": 3,
        "kodeRuangan": "004.8.03",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 344,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 8,
        "ruangan": 4,
        "kodeRuangan": "004.8.04",
        "namaRuangan": "Ruang Serbaguna",
        "koordinat": null
      },
      {
        "id": 345,
        "kodeGedung": "004",
        "namaGedung": "Gedung Fisika",
        "lantai": 8,
        "ruangan": 5,
        "kodeRuangan": "004.8.05",
        "namaRuangan": "Lift",
        "koordinat": null
      }
    ]
  },
  "005": {
    "kodeGedung": "005",
    "namaGedung": "Gedung Biologi",
    "namaSingkat": "Biologi",
    "sheetName": "005 Biologi",
    "totalLantai": 10,
    "daftarLantai": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "totalRuangan": 99,
    "koordinat": null,
    "ruangan": [
      {
        "id": 346,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "005.1.01",
        "namaRuangan": "Ruang Administrasi Jurusan",
        "koordinat": null
      },
      {
        "id": 347,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "005.1.02",
        "namaRuangan": "Ruang Tunggu",
        "koordinat": null
      },
      {
        "id": 348,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": "02.1",
        "kodeRuangan": "005.1.02.1",
        "namaRuangan": "Ruang Sekretaris Jurusan",
        "koordinat": null
      },
      {
        "id": 349,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": "02.2",
        "kodeRuangan": "005.1.02.2",
        "namaRuangan": "Ruang Ketua Jurusan",
        "koordinat": null
      },
      {
        "id": 350,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": "02.3",
        "kodeRuangan": "005.1.02.3",
        "namaRuangan": "Ruang Rapat Fungsionaris",
        "koordinat": null
      },
      {
        "id": 351,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "005.1.03",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 352,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "005.1.04",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 353,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "005.1.05",
        "namaRuangan": "Toilet Dosen A",
        "koordinat": null
      },
      {
        "id": 354,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "005.1.06",
        "namaRuangan": "Toilet Dosen B",
        "koordinat": null
      },
      {
        "id": 355,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "005.1.07",
        "namaRuangan": "Panel",
        "koordinat": null
      },
      {
        "id": 356,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "005.1.08",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 357,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "005.1.09",
        "namaRuangan": "Ruang Control",
        "koordinat": null
      },
      {
        "id": 358,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "005.1.10",
        "namaRuangan": "Ruang Kaprodi Pendidikan Biologi",
        "koordinat": null
      },
      {
        "id": 359,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "005.1.11",
        "namaRuangan": "Ruang Kaprodi Pendidikan IPA",
        "koordinat": null
      },
      {
        "id": 360,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "005.1.12",
        "namaRuangan": "Ruang Kaprodi Biologi",
        "koordinat": null
      },
      {
        "id": 361,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "005.1.13",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 362,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "005.1.14",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 363,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 1,
        "ruangan": 15,
        "kodeRuangan": "005.1.15",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 364,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "005.2.01",
        "namaRuangan": "Ruang Penguji A",
        "koordinat": null
      },
      {
        "id": 365,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "005.2.02",
        "namaRuangan": "Ruang Mikroteaching A",
        "koordinat": null
      },
      {
        "id": 366,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "005.2.03",
        "namaRuangan": "Ruang Mikroteaching B",
        "koordinat": null
      },
      {
        "id": 367,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "005.2.04",
        "namaRuangan": "Ruang Penguji B",
        "koordinat": null
      },
      {
        "id": 368,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "005.2.05",
        "namaRuangan": "Ruang Penguji C",
        "koordinat": null
      },
      {
        "id": 369,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "005.2.06",
        "namaRuangan": "Mikroteaching C",
        "koordinat": null
      },
      {
        "id": 370,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "005.2.07",
        "namaRuangan": "Ruang Kaprodi S2 Pendidikan Biologi",
        "koordinat": null
      },
      {
        "id": 371,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "005.2.08",
        "namaRuangan": "Ruang Baca",
        "koordinat": null
      },
      {
        "id": 372,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "005.2.09",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 373,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "005.2.10",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 374,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "005.2.11",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 375,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "005.2.12",
        "namaRuangan": "Tempat Wudhu",
        "koordinat": null
      },
      {
        "id": 376,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 14,
        "kodeRuangan": "005.2.14",
        "namaRuangan": "Ruang Rapat Jurusan",
        "koordinat": null
      },
      {
        "id": 377,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 15,
        "kodeRuangan": "005.2.15",
        "namaRuangan": "Ruang Penguji D",
        "koordinat": null
      },
      {
        "id": 378,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 16,
        "kodeRuangan": "005.2.16",
        "namaRuangan": "Ruang Mikroteaching D",
        "koordinat": null
      },
      {
        "id": 379,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 17,
        "kodeRuangan": "005.2.17",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 380,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 18,
        "kodeRuangan": "005.2.18",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 381,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 2,
        "ruangan": 19,
        "kodeRuangan": "005.2.19",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 382,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "005.3.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 383,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "005.3.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 384,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "005.3.03",
        "namaRuangan": "Toilet Cewek",
        "koordinat": null
      },
      {
        "id": 385,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "005.3.04",
        "namaRuangan": "Toilet Cowok",
        "koordinat": null
      },
      {
        "id": 386,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "005.3.05",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 387,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "005.3.07",
        "namaRuangan": "Toilet Difabel",
        "koordinat": null
      },
      {
        "id": 388,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "005.3.08",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 389,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "005.3.09",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 390,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "005.3.10",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 391,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "005.3.11",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 392,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 4,
        "ruangan": 1,
        "kodeRuangan": "005.4.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 393,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 4,
        "ruangan": 2,
        "kodeRuangan": "005.4.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 394,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 4,
        "ruangan": 3,
        "kodeRuangan": "005.4.03",
        "namaRuangan": "Toilet Cewek",
        "koordinat": null
      },
      {
        "id": 395,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 4,
        "ruangan": 4,
        "kodeRuangan": "005.4.04",
        "namaRuangan": "Toilet Cowok",
        "koordinat": null
      },
      {
        "id": 396,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 4,
        "ruangan": 5,
        "kodeRuangan": "005.4.05",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 397,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 4,
        "ruangan": 6,
        "kodeRuangan": "005.4.06",
        "namaRuangan": "Tempat Wudhu",
        "koordinat": null
      },
      {
        "id": 398,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 4,
        "ruangan": 7,
        "kodeRuangan": "005.4.07",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 399,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 4,
        "ruangan": 8,
        "kodeRuangan": "005.4.08",
        "namaRuangan": "Tangga Darurat",
        "koordinat": null
      },
      {
        "id": 400,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 4,
        "ruangan": 9,
        "kodeRuangan": "005.4.09",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 401,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 4,
        "ruangan": 10,
        "kodeRuangan": "005.4.10",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 402,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 5,
        "ruangan": 1,
        "kodeRuangan": "005.5.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 403,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 5,
        "ruangan": 2,
        "kodeRuangan": "005.5.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 404,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 5,
        "ruangan": 3,
        "kodeRuangan": "005.5.03",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 405,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 5,
        "ruangan": 4,
        "kodeRuangan": "005.5.04",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 406,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 5,
        "ruangan": 5,
        "kodeRuangan": "005.5.05",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 407,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 5,
        "ruangan": 8,
        "kodeRuangan": "005.5.08",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 408,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 5,
        "ruangan": 9,
        "kodeRuangan": "005.5.09",
        "namaRuangan": "Tangga",
        "koordinat": null
      },
      {
        "id": 409,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 5,
        "ruangan": 10,
        "kodeRuangan": "005.5.10",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 410,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 5,
        "ruangan": 11,
        "kodeRuangan": "005.5.11",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 411,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 6,
        "ruangan": 1,
        "kodeRuangan": "005.6.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 412,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 6,
        "ruangan": 2,
        "kodeRuangan": "005.6.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 413,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 6,
        "ruangan": 3,
        "kodeRuangan": "005.6.03",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 414,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 6,
        "ruangan": 4,
        "kodeRuangan": "005.6.04",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 415,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 6,
        "ruangan": 6,
        "kodeRuangan": "005.6.06",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 416,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 6,
        "ruangan": 7,
        "kodeRuangan": "005.6.07",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 417,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 6,
        "ruangan": 8,
        "kodeRuangan": "005.6.08",
        "namaRuangan": "Tangga",
        "koordinat": null
      },
      {
        "id": 418,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 6,
        "ruangan": 9,
        "kodeRuangan": "005.6.09",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 419,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 6,
        "ruangan": 10,
        "kodeRuangan": "005.6.10",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 420,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 7,
        "ruangan": 1,
        "kodeRuangan": "005.7.01",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 421,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 7,
        "ruangan": 2,
        "kodeRuangan": "005.7.02",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 422,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 7,
        "ruangan": 3,
        "kodeRuangan": "005.7.03",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 423,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 7,
        "ruangan": 4,
        "kodeRuangan": "005.7.04",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 424,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 7,
        "ruangan": 5,
        "kodeRuangan": "005.7.05",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 425,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 7,
        "ruangan": 7,
        "kodeRuangan": "005.7.07",
        "namaRuangan": "Ruang Kelas",
        "koordinat": null
      },
      {
        "id": 426,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 7,
        "ruangan": 8,
        "kodeRuangan": "005.7.08",
        "namaRuangan": "Tangga",
        "koordinat": null
      },
      {
        "id": 427,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 7,
        "ruangan": 9,
        "kodeRuangan": "005.7.09",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 428,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 7,
        "ruangan": 10,
        "kodeRuangan": "005.7.10",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 429,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 8,
        "ruangan": 1,
        "kodeRuangan": "005.8.01",
        "namaRuangan": "Ruang Diskusi",
        "koordinat": null
      },
      {
        "id": 430,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 8,
        "ruangan": 2,
        "kodeRuangan": "005.8.02",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 431,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 8,
        "ruangan": 3,
        "kodeRuangan": "005.8.03",
        "namaRuangan": "Tangga",
        "koordinat": null
      },
      {
        "id": 432,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 8,
        "ruangan": 4,
        "kodeRuangan": "005.8.04",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 433,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 8,
        "ruangan": 5,
        "kodeRuangan": "005.8.05",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 434,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 9,
        "ruangan": 1,
        "kodeRuangan": "005.9.01",
        "namaRuangan": "Ruang Diskusi",
        "koordinat": null
      },
      {
        "id": 435,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 9,
        "ruangan": 2,
        "kodeRuangan": "005.9.02",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 436,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 9,
        "ruangan": 3,
        "kodeRuangan": "005.9.03",
        "namaRuangan": "Tangga",
        "koordinat": null
      },
      {
        "id": 437,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 9,
        "ruangan": 4,
        "kodeRuangan": "005.9.04",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 438,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 9,
        "ruangan": 5,
        "kodeRuangan": "005.9.05",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      },
      {
        "id": 439,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 10,
        "ruangan": 1,
        "kodeRuangan": "005.10.01",
        "namaRuangan": "Ruang Komunitas Mahasiswa",
        "koordinat": null
      },
      {
        "id": 440,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 10,
        "ruangan": 2,
        "kodeRuangan": "005.10.02",
        "namaRuangan": "Ruang Pre Function",
        "koordinat": null
      },
      {
        "id": 441,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 10,
        "ruangan": 3,
        "kodeRuangan": "005.10.03",
        "namaRuangan": "Ruang Serbaguna",
        "koordinat": null
      },
      {
        "id": 442,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 10,
        "ruangan": 4,
        "kodeRuangan": "005.10.04",
        "namaRuangan": "Tangga",
        "koordinat": null
      },
      {
        "id": 443,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 10,
        "ruangan": 5,
        "kodeRuangan": "005.10.05",
        "namaRuangan": "Lift Mahasiswa",
        "koordinat": null
      },
      {
        "id": 444,
        "kodeGedung": "005",
        "namaGedung": "Gedung Biologi",
        "lantai": 10,
        "ruangan": 6,
        "kodeRuangan": "005.10.06",
        "namaRuangan": "Lift Dosen",
        "koordinat": null
      }
    ]
  },
  "006": {
    "kodeGedung": "006",
    "namaGedung": "Gedung Bilingual",
    "namaSingkat": "Bilingual",
    "sheetName": "006 Bilingual",
    "totalLantai": 2,
    "daftarLantai": [
      1,
      2
    ],
    "totalRuangan": 21,
    "koordinat": null,
    "ruangan": [
      {
        "id": 445,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "006.1.01 A",
        "namaRuangan": "Ruang",
        "koordinat": null
      },
      {
        "id": 446,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "006.1.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 447,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "006.1.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 448,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "006.1.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 449,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "006.1.05",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 450,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "006.1.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 451,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "006.1.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 452,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "006.1.08",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 453,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "006.1.09",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 454,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "006.1.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 455,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "006.2.01 A",
        "namaRuangan": "Billing Office",
        "koordinat": null
      },
      {
        "id": 456,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "006.2.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 457,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "006.2.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 458,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "006.2.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 459,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "006.2.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 460,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "006.2.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 461,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "006.2.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 462,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "006.2.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 463,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "006.2.08",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 464,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "006.2.09",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 465,
        "kodeGedung": "006",
        "namaGedung": "Gedung Bilingual",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "006.2.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      }
    ]
  },
  "007": {
    "kodeGedung": "007",
    "namaGedung": "Gedung Lab Kimia",
    "namaSingkat": "Lab Kimia",
    "sheetName": "007 Lab Kimia",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 34,
    "koordinat": null,
    "ruangan": [
      {
        "id": 466,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "007.1.01",
        "namaRuangan": "Ruang Penelitian Kimia Fisika dan Anorganik",
        "koordinat": null
      },
      {
        "id": 467,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "007.1.02",
        "namaRuangan": "Ruang Praktikum Kimia Umum",
        "koordinat": null
      },
      {
        "id": 468,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "007.1.03",
        "namaRuangan": "Ruang",
        "koordinat": null
      },
      {
        "id": 469,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "007.1.06",
        "namaRuangan": "Ruang Persiapan Lt. 1 dan Dapur",
        "koordinat": null
      },
      {
        "id": 470,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "007.1.08",
        "namaRuangan": "Ruang Praktikum Kimia Umum",
        "koordinat": null
      },
      {
        "id": 471,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "007.1.11",
        "namaRuangan": "Ruang Seminar Lab Kimia",
        "koordinat": null
      },
      {
        "id": 472,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "007.1.14",
        "namaRuangan": "Ruang Penelitian",
        "koordinat": null
      },
      {
        "id": 473,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 1,
        "ruangan": 15,
        "kodeRuangan": "007.1.15",
        "namaRuangan": "Ruang Instrumen AAS",
        "koordinat": null
      },
      {
        "id": 474,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 1,
        "ruangan": 16,
        "kodeRuangan": "007.1.16",
        "namaRuangan": "Ruang Asisten Praktikum Kimia Umum",
        "koordinat": null
      },
      {
        "id": 475,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 1,
        "ruangan": "xx",
        "kodeRuangan": "007.1.xx",
        "namaRuangan": "Ruang",
        "koordinat": null
      },
      {
        "id": 476,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 1,
        "ruangan": null,
        "kodeRuangan": "007.1",
        "namaRuangan": "Hall",
        "koordinat": null
      },
      {
        "id": 477,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "007.2.01",
        "namaRuangan": "Ruang Praktikum Kimia Fisika",
        "koordinat": null
      },
      {
        "id": 478,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "007.2.02",
        "namaRuangan": "Ruang Penelitian Kimia Komputasi",
        "koordinat": null
      },
      {
        "id": 479,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "007.2.03",
        "namaRuangan": "Ruang Praktikum Komputer",
        "koordinat": null
      },
      {
        "id": 480,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "007.2.07",
        "namaRuangan": "Ruang Persiapan Lt. 2",
        "koordinat": null
      },
      {
        "id": 481,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "007.2.10",
        "namaRuangan": "Ruang Praktikum Biokimia",
        "koordinat": null
      },
      {
        "id": 482,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "007.2.11",
        "namaRuangan": "Ruang Kepala Laboratorium",
        "koordinat": null
      },
      {
        "id": 483,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "007.2.12",
        "namaRuangan": "Ruang Praktikum Kimia Anorganik",
        "koordinat": null
      },
      {
        "id": 484,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 2,
        "ruangan": 14,
        "kodeRuangan": "007.2.14",
        "namaRuangan": "Ruang Instrumen GC dan HAL",
        "koordinat": null
      },
      {
        "id": 485,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 2,
        "ruangan": 15,
        "kodeRuangan": "007.2.15",
        "namaRuangan": "Ruang Asisten Praktikum Kimia Fisika dan Anorganik",
        "koordinat": null
      },
      {
        "id": 486,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 2,
        "ruangan": 16,
        "kodeRuangan": "007.2.16",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 487,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 2,
        "ruangan": "xx",
        "kodeRuangan": "007.2.xx",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 488,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 2,
        "ruangan": null,
        "kodeRuangan": "007.2",
        "namaRuangan": "Hall",
        "koordinat": null
      },
      {
        "id": 489,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "007.3.01",
        "namaRuangan": "Ruang Praktikum Kimia Analitik",
        "koordinat": null
      },
      {
        "id": 490,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "007.3.02",
        "namaRuangan": "Ruang Penelitian Kimia Organik Bahan Alam",
        "koordinat": null
      },
      {
        "id": 491,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "007.3.03",
        "namaRuangan": "Ruang Penelitian Biokimia Kimia Organik dan Kimia",
        "koordinat": null
      },
      {
        "id": 492,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "007.3.06",
        "namaRuangan": "Ruang Asisten Praktikum Kimia Organik Biokimia dan Kimia Analitik",
        "koordinat": null
      },
      {
        "id": 493,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "007.3.07",
        "namaRuangan": "Ruang Instrumen UV-Vis Spektrofotometer",
        "koordinat": null
      },
      {
        "id": 494,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "007.3.09",
        "namaRuangan": "Ruang Instrumen",
        "koordinat": null
      },
      {
        "id": 495,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "007.3.11",
        "namaRuangan": "Ruang Praktikum Kimia Organik",
        "koordinat": null
      },
      {
        "id": 496,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 3,
        "ruangan": 14,
        "kodeRuangan": "007.3.14",
        "namaRuangan": "Ruang Persiapan Lt. 3",
        "koordinat": null
      },
      {
        "id": 497,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 3,
        "ruangan": 15,
        "kodeRuangan": "007.3.15",
        "namaRuangan": "Ruang Persiapan Mikrobiologi",
        "koordinat": null
      },
      {
        "id": 498,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 3,
        "ruangan": "xx",
        "kodeRuangan": "007.3.xx",
        "namaRuangan": "Ruang Admin Laboran",
        "koordinat": null
      },
      {
        "id": 499,
        "kodeGedung": "007",
        "namaGedung": "Gedung Lab Kimia",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "007.3",
        "namaRuangan": "Hall",
        "koordinat": null
      }
    ]
  },
  "008": {
    "kodeGedung": "008",
    "namaGedung": "Gedung Lab Fisika",
    "namaSingkat": "Lab Fisika",
    "sheetName": "008 Lab Fisika",
    "totalLantai": 4,
    "daftarLantai": [
      1,
      2,
      3,
      4
    ],
    "totalRuangan": 46,
    "koordinat": null,
    "ruangan": [
      {
        "id": 500,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "008.1.01",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 501,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "008.1.02",
        "namaRuangan": "Ruang Rapat",
        "koordinat": null
      },
      {
        "id": 502,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "008.1.03",
        "namaRuangan": "Ruang Penelitian SEM",
        "koordinat": null
      },
      {
        "id": 503,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "008.1.04",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 504,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "008.1.05",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 505,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "008.1.06",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 506,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "008.1.07",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 507,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "008.1.09",
        "namaRuangan": "Ruang Baca",
        "koordinat": null
      },
      {
        "id": 508,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "008.1.10",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 509,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 1,
        "ruangan": null,
        "kodeRuangan": "008.1",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 510,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "008.2.01",
        "namaRuangan": "Laboratorium Listrik",
        "koordinat": null
      },
      {
        "id": 511,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "008.2.03",
        "namaRuangan": "Laboratorium Media Pembelajaran",
        "koordinat": null
      },
      {
        "id": 512,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "008.2.03",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 513,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "008.2.04",
        "namaRuangan": "Laboratorium Komputer",
        "koordinat": null
      },
      {
        "id": 514,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "008.2.05",
        "namaRuangan": "Laboratorium Fisika Bumi",
        "koordinat": null
      },
      {
        "id": 515,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "008.2.06",
        "namaRuangan": "Laboratorium Instrumentasi",
        "koordinat": null
      },
      {
        "id": 516,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "008.2.07",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 517,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "008.2.08",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 518,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "008.2.09",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 519,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "008.2.10",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 520,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "008.2.11",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 521,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "008.2.12",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 522,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": 13,
        "kodeRuangan": "008.2.13",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 523,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 2,
        "ruangan": null,
        "kodeRuangan": "008.2",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 524,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "008.3.01",
        "namaRuangan": "Ruang Laboratorium Optik",
        "koordinat": null
      },
      {
        "id": 525,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "008.3.02",
        "namaRuangan": "Ruang Asisten Lab",
        "koordinat": null
      },
      {
        "id": 526,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "008.3.03",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 527,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "008.3.04",
        "namaRuangan": "Laboratorium Fisika Umum",
        "koordinat": null
      },
      {
        "id": 528,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "008.3.05",
        "namaRuangan": "Gudang Bahan Habis Pakai",
        "koordinat": null
      },
      {
        "id": 529,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "008.3.06",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 530,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "008.3.07",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 531,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "008.3.08",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 532,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "008.3.09",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 533,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "008.3.11",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 534,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "008.3.12",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 535,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": "xx",
        "kodeRuangan": "008.3.xx",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 536,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "008.3",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 537,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 4,
        "ruangan": 1,
        "kodeRuangan": "008.4.01",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 538,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 4,
        "ruangan": 2,
        "kodeRuangan": "008.4.02",
        "namaRuangan": "Ground Tank",
        "koordinat": null
      },
      {
        "id": 539,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 4,
        "ruangan": 3,
        "kodeRuangan": "008.4.03",
        "namaRuangan": "Ruang Observasi Bintang",
        "koordinat": null
      },
      {
        "id": 540,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 4,
        "ruangan": 4,
        "kodeRuangan": "008.4.04",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 541,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 4,
        "ruangan": 5,
        "kodeRuangan": "008.4.05",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 542,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 4,
        "ruangan": 6,
        "kodeRuangan": "008.4.06",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 543,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 4,
        "ruangan": 7,
        "kodeRuangan": "008.4.07",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 544,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 4,
        "ruangan": 8,
        "kodeRuangan": "008.4.08",
        "namaRuangan": "Hall Luar",
        "koordinat": null
      },
      {
        "id": 545,
        "kodeGedung": "008",
        "namaGedung": "Gedung Lab Fisika",
        "lantai": 4,
        "ruangan": null,
        "kodeRuangan": "008.4",
        "namaRuangan": "Koridor",
        "koordinat": null
      }
    ]
  },
  "009": {
    "kodeGedung": "009",
    "namaGedung": "Gedung Lab Komputer",
    "namaSingkat": "Lab Komputer",
    "sheetName": "009 Lab Komputer",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 25,
    "koordinat": null,
    "ruangan": [
      {
        "id": 546,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "009.1.01",
        "namaRuangan": "Lab Jaringan",
        "koordinat": null
      },
      {
        "id": 547,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "009.1.02",
        "namaRuangan": "Ruang HMJ",
        "koordinat": null
      },
      {
        "id": 548,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "009.1.03",
        "namaRuangan": "Ruang Pusat Bisnis",
        "koordinat": null
      },
      {
        "id": 549,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "009.1.04",
        "namaRuangan": "Ruang Riset dan Pengabdian Masyarakat",
        "koordinat": null
      },
      {
        "id": 550,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "009.1.05",
        "namaRuangan": "Ruang Prodi Ilkom",
        "koordinat": null
      },
      {
        "id": 551,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "009.1.06",
        "namaRuangan": "Ruang Pusat Kreativitas",
        "koordinat": null
      },
      {
        "id": 552,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "009.1.07",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 553,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "009.1.08",
        "namaRuangan": "Lab Multimedia",
        "koordinat": null
      },
      {
        "id": 554,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "009.2.01",
        "namaRuangan": "Lab Komputasi dan AI",
        "koordinat": null
      },
      {
        "id": 555,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "009.2.02",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 556,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "009.2.03",
        "namaRuangan": "Ruang Kepala Lab",
        "koordinat": null
      },
      {
        "id": 557,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "009.2.04",
        "namaRuangan": "Ruang Penelitian",
        "koordinat": null
      },
      {
        "id": 558,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "009.2.05",
        "namaRuangan": "Ruang Administrasi",
        "koordinat": null
      },
      {
        "id": 559,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "009.2.06",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 560,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "009.2.07",
        "namaRuangan": "Lab Pemrograman dan Komputasi",
        "koordinat": null
      },
      {
        "id": 561,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "009.2.08",
        "namaRuangan": "Lab R.Listrik & Fisika Modern",
        "koordinat": null
      },
      {
        "id": 562,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "009.3.01",
        "namaRuangan": "Lab Jaringan Komputer dan Rekayasa Lunak",
        "koordinat": null
      },
      {
        "id": 563,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "009.3.02",
        "namaRuangan": "Lab Matematika",
        "koordinat": null
      },
      {
        "id": 564,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "009.3.03",
        "namaRuangan": "Gudang Inventaris",
        "koordinat": null
      },
      {
        "id": 565,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "009.3.04",
        "namaRuangan": "Kamar Perpustakaan",
        "koordinat": null
      },
      {
        "id": 566,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "009.3.05",
        "namaRuangan": "Mushalla",
        "koordinat": null
      },
      {
        "id": 567,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "009.3.06",
        "namaRuangan": "Gudang Bahan 1",
        "koordinat": null
      },
      {
        "id": 568,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "009.3.07",
        "namaRuangan": "Gudang Bahan 2",
        "koordinat": null
      },
      {
        "id": 569,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "009.3.08",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 570,
        "kodeGedung": "009",
        "namaGedung": "Gedung Lab Komputer",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "009.3.09",
        "namaRuangan": "Ruang Multimedia dan Game Development",
        "koordinat": null
      }
    ]
  },
  "010": {
    "kodeGedung": "010",
    "namaGedung": "Gedung Lab Biologi",
    "namaSingkat": "Lab Biologi",
    "sheetName": "010 Lab Biologi",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 24,
    "koordinat": null,
    "ruangan": [
      {
        "id": 571,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "010.1.01",
        "namaRuangan": "Lab Mikrobiologi",
        "koordinat": null
      },
      {
        "id": 572,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "010.1.03",
        "namaRuangan": "Ruang Furnace",
        "koordinat": null
      },
      {
        "id": 573,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "010.1.04",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 574,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "010.1.05",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 575,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "010.1.06",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 576,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "010.1.07",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 577,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "010.1.08",
        "namaRuangan": "Lab Biokimia",
        "koordinat": null
      },
      {
        "id": 578,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 1,
        "ruangan": null,
        "kodeRuangan": "010.1",
        "namaRuangan": "Koridor",
        "koordinat": null
      },
      {
        "id": 579,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "010.2.01",
        "namaRuangan": "Lab Mikroteknik",
        "koordinat": null
      },
      {
        "id": 580,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "010.2.02",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 581,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "010.2.03",
        "namaRuangan": "Gudang Bahan",
        "koordinat": null
      },
      {
        "id": 582,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "010.2.04",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 583,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "010.2.05",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 584,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "010.2.06",
        "namaRuangan": "Gudang Bahan",
        "koordinat": null
      },
      {
        "id": 585,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "010.2.07",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 586,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "010.2.08",
        "namaRuangan": "Lab Struktur dan Perkembangan",
        "koordinat": null
      },
      {
        "id": 587,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 2,
        "ruangan": null,
        "kodeRuangan": "010.2",
        "namaRuangan": "Koridor",
        "koordinat": null
      },
      {
        "id": 588,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "010.3.01",
        "namaRuangan": "Lab Penelitian GCMS",
        "koordinat": null
      },
      {
        "id": 589,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "010.3.02",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 590,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "010.3.04",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 591,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "010.3.05",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 592,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "010.3.06",
        "namaRuangan": "R. Perpustakaan Biologi",
        "koordinat": null
      },
      {
        "id": 593,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "010.3.07",
        "namaRuangan": "Lab Komputer",
        "koordinat": null
      },
      {
        "id": 594,
        "kodeGedung": "010",
        "namaGedung": "Gedung Lab Biologi",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "010.3",
        "namaRuangan": "Koridor",
        "koordinat": null
      }
    ]
  },
  "011": {
    "kodeGedung": "011",
    "namaGedung": "Gedung Lab Bio",
    "namaSingkat": "Lab Bio",
    "sheetName": "011 Lab Bio",
    "totalLantai": 4,
    "daftarLantai": [
      1,
      2,
      3,
      4
    ],
    "totalRuangan": 47,
    "koordinat": null,
    "ruangan": [
      {
        "id": 595,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "011.1.01",
        "namaRuangan": "Ruang Klinik",
        "koordinat": null
      },
      {
        "id": 596,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "011.1.02",
        "namaRuangan": "Lab Genetika",
        "koordinat": null
      },
      {
        "id": 597,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "011.1.03",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 598,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "011.1.04",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 599,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "011.1.05",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 600,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "011.1.06",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 601,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "011.1.06",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 602,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "011.1.07",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      },
      {
        "id": 603,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "011.1.08",
        "namaRuangan": "Kamar Mandi Difabel",
        "koordinat": null
      },
      {
        "id": 604,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "011.1.09",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 605,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "011.1.10",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 606,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "011.1.11",
        "namaRuangan": "Lab Fisiologi",
        "koordinat": null
      },
      {
        "id": 607,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 1,
        "ruangan": null,
        "kodeRuangan": "011.1",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 608,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "011.2.01",
        "namaRuangan": "Ruang Kepala Lab",
        "koordinat": null
      },
      {
        "id": 609,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "011.2.02",
        "namaRuangan": "Lab Biosistematik",
        "koordinat": null
      },
      {
        "id": 610,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "011.2.03",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 611,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "011.2.04",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 612,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "011.2.05",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 613,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "011.2.06",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 614,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "011.2.06",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 615,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "011.2.07",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      },
      {
        "id": 616,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "011.2.09",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 617,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "011.2.10",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 618,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "011.2.11",
        "namaRuangan": "Lab Taksonomi Hewan Vertebrata",
        "koordinat": null
      },
      {
        "id": 619,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 2,
        "ruangan": null,
        "kodeRuangan": "011.2",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 620,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "011.3.01",
        "namaRuangan": "Ruang Mikrofotografi",
        "koordinat": null
      },
      {
        "id": 621,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "011.3.02",
        "namaRuangan": "Lab Kultur Jaringan",
        "koordinat": null
      },
      {
        "id": 622,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "011.3.03",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 623,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "011.3.04",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 624,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "011.3.05",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 625,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "011.3.06",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 626,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "011.3.06",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 627,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "011.3.07",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      },
      {
        "id": 628,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "011.3.09",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 629,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "011.3.10",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 630,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "011.3.11",
        "namaRuangan": "Lab Biologi Sel dan Molekuler",
        "koordinat": null
      },
      {
        "id": 631,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "011.3",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 632,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 4,
        "ruangan": 1,
        "kodeRuangan": "011.4.01",
        "namaRuangan": "Ruang Rapat Dosen",
        "koordinat": null
      },
      {
        "id": 633,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 4,
        "ruangan": 2,
        "kodeRuangan": "011.4.02",
        "namaRuangan": "Ruang Laboran",
        "koordinat": null
      },
      {
        "id": 634,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 4,
        "ruangan": 3,
        "kodeRuangan": "011.4.03",
        "namaRuangan": "Lab Biologi Umum",
        "koordinat": null
      },
      {
        "id": 635,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 4,
        "ruangan": 4,
        "kodeRuangan": "011.4.04",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 636,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 4,
        "ruangan": 5,
        "kodeRuangan": "011.4.05",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 637,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 4,
        "ruangan": 6,
        "kodeRuangan": "011.4.06",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 638,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 4,
        "ruangan": 6,
        "kodeRuangan": "011.4.06",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 639,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 4,
        "ruangan": 9,
        "kodeRuangan": "011.4.09",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 640,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 4,
        "ruangan": 9,
        "kodeRuangan": "011.4.09",
        "namaRuangan": "Lab IPA Terpadu",
        "koordinat": null
      },
      {
        "id": 641,
        "kodeGedung": "011",
        "namaGedung": "Gedung Lab Bio",
        "lantai": 4,
        "ruangan": null,
        "kodeRuangan": "011.4",
        "namaRuangan": "Lobby",
        "koordinat": null
      }
    ]
  },
  "012": {
    "kodeGedung": "012",
    "namaGedung": "Gedung Bersama 12",
    "namaSingkat": "Bersama 12",
    "sheetName": "012 Bersama 12",
    "totalLantai": 2,
    "daftarLantai": [
      1,
      2
    ],
    "totalRuangan": 31,
    "koordinat": null,
    "ruangan": [
      {
        "id": 642,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "012.1.01",
        "namaRuangan": "Ruang Tanpa Nama",
        "koordinat": null
      },
      {
        "id": 643,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "012.1.02",
        "namaRuangan": "Perpustakaan FMIPA",
        "koordinat": null
      },
      {
        "id": 644,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "012.1.07",
        "namaRuangan": "Kantor Dekan",
        "koordinat": null
      },
      {
        "id": 645,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "012.1.09",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 646,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "012.1.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 647,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "012.1.11",
        "namaRuangan": "Perpustakaan FT",
        "koordinat": null
      },
      {
        "id": 648,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "012.1.13",
        "namaRuangan": "Kantor Jurusan PKK",
        "koordinat": null
      },
      {
        "id": 649,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "012.1.14",
        "namaRuangan": "Kantor Jurusan Mesin",
        "koordinat": null
      },
      {
        "id": 650,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": 15,
        "kodeRuangan": "012.1.15",
        "namaRuangan": "Kantor Wakil Dekan FT",
        "koordinat": null
      },
      {
        "id": 651,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": 16,
        "kodeRuangan": "012.1.16",
        "namaRuangan": "Kantor Tata Usaha",
        "koordinat": null
      },
      {
        "id": 652,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": "xx",
        "kodeRuangan": "012.1.xx",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 653,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": "xx",
        "kodeRuangan": "012.1.xx",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 654,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": "xx",
        "kodeRuangan": "012.1.xx",
        "namaRuangan": "Kamar Mandi Dekan",
        "koordinat": null
      },
      {
        "id": 655,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": "xx",
        "kodeRuangan": "012.1.xx",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 656,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": "xx",
        "kodeRuangan": "012.1.xx",
        "namaRuangan": "Toilet Khusus Wakil Dekan & Tenaga Kependidikan",
        "koordinat": null
      },
      {
        "id": 657,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 1,
        "ruangan": "xx",
        "kodeRuangan": "012.1.xx",
        "namaRuangan": "Kantin",
        "koordinat": null
      },
      {
        "id": 658,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "012.2.01",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 659,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "012.2.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 660,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "012.2.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 661,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "012.2.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 662,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "012.2.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 663,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "012.2.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 664,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "012.2.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 665,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "012.2.08",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 666,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "012.2.09",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 667,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "012.2.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 668,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "012.2.11",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 669,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "012.2.12",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 670,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 13,
        "kodeRuangan": "012.2.13",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 671,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 14,
        "kodeRuangan": "012.2.14",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 672,
        "kodeGedung": "012",
        "namaGedung": "Gedung Bersama 12",
        "lantai": 2,
        "ruangan": 15,
        "kodeRuangan": "012.2.15",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      }
    ]
  },
  "017": {
    "kodeGedung": "017",
    "namaGedung": "Gedung Gizi",
    "namaSingkat": "Gizi",
    "sheetName": "FT",
    "totalLantai": 2,
    "daftarLantai": [
      1,
      2
    ],
    "totalRuangan": 20,
    "koordinat": null,
    "ruangan": [
      {
        "id": 673,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "017.1.05",
        "namaRuangan": "Ruang Dosen Gizi",
        "koordinat": null
      },
      {
        "id": 674,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "017.1.06",
        "namaRuangan": "Ruang Lab. AZG",
        "koordinat": null
      },
      {
        "id": 675,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "017.1.07",
        "namaRuangan": "Ruang Lab. Pengolahan",
        "koordinat": null
      },
      {
        "id": 676,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "017.1.09",
        "namaRuangan": "Ruang Dosen Teknik Mesin",
        "koordinat": null
      },
      {
        "id": 677,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "017.1.10",
        "namaRuangan": "Ruang Dosen Gizi",
        "koordinat": null
      },
      {
        "id": 678,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "017.1.11",
        "namaRuangan": "Ruang Lab. PSG",
        "koordinat": null
      },
      {
        "id": 679,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "017.1.12",
        "namaRuangan": "Ruang Lab. Kulineri",
        "koordinat": null
      },
      {
        "id": 680,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 1,
        "ruangan": 19,
        "kodeRuangan": "017.1.19",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      },
      {
        "id": 681,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 1,
        "ruangan": 20,
        "kodeRuangan": "017.1.20",
        "namaRuangan": "Kamar Mandi Mahasiswa",
        "koordinat": null
      },
      {
        "id": 682,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "017.2.01",
        "namaRuangan": "Ruang Kepala Lab. Desain",
        "koordinat": null
      },
      {
        "id": 683,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "017.2.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 684,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "017.2.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 685,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "017.2.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 686,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "017.2.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 687,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "017.2.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 688,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "017.2.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 689,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "017.2.08",
        "namaRuangan": "Ruang Lab. Desain Busana",
        "koordinat": null
      },
      {
        "id": 690,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "017.2.09",
        "namaRuangan": "Ruang Lab. Desain Busana 2",
        "koordinat": null
      },
      {
        "id": 691,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "017.2.10",
        "namaRuangan": "Kamar Mandi Mahasiswa",
        "koordinat": null
      },
      {
        "id": 692,
        "kodeGedung": "017",
        "namaGedung": "Gedung Gizi",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "017.2.11",
        "namaRuangan": "Kamar Mandi Dosen",
        "koordinat": null
      }
    ]
  },
  "019": {
    "kodeGedung": "019",
    "namaGedung": "Gedung Pendidikan Teknik Bangunan",
    "namaSingkat": "Pendidikan Teknik Bangunan",
    "sheetName": "FT",
    "totalLantai": 5,
    "daftarLantai": [
      1,
      2,
      3,
      4,
      5
    ],
    "totalRuangan": 66,
    "koordinat": null,
    "ruangan": [
      {
        "id": 693,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "019.1.01",
        "namaRuangan": "Ruang Utama Lobby",
        "koordinat": null
      },
      {
        "id": 694,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "019.1.03",
        "namaRuangan": "Ruang Rapat",
        "koordinat": null
      },
      {
        "id": 695,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "019.1.12",
        "namaRuangan": "Selasar Darurat",
        "koordinat": null
      },
      {
        "id": 696,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "019.1.04",
        "namaRuangan": "Ruang Penanggung Jawab Gedung",
        "koordinat": null
      },
      {
        "id": 697,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "019.1.05",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 698,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "019.1.08",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 699,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "019.1.07",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 700,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "019.1.09",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 701,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "019.1.06",
        "namaRuangan": "Toilet Difabel",
        "koordinat": null
      },
      {
        "id": 702,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "019.1.10",
        "namaRuangan": "Laktasi",
        "koordinat": null
      },
      {
        "id": 703,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "019.1.11",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 704,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 13,
        "kodeRuangan": "019.2.13",
        "namaRuangan": "Ruang Server",
        "koordinat": null
      },
      {
        "id": 705,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "019.2.01",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 706,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 16,
        "kodeRuangan": "019.2.16",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 707,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "019.2.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 708,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "019.2.12",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 709,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "019.2.10",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 710,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "019.2.09",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 711,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "019.2.11",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 712,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "019.2.08",
        "namaRuangan": "Toilet Difabel",
        "koordinat": null
      },
      {
        "id": 713,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "019.2.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 714,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "019.2.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 715,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "019.2.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 716,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "019.2.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 717,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "019.2.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 718,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "019.3.01",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 719,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "019.3.11",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 720,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "019.3.10",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 721,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "019.3.09",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 722,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "019.3.08",
        "namaRuangan": "Toilet Difabel",
        "koordinat": null
      },
      {
        "id": 723,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "019.3.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 724,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "019.3.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 725,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "019.3.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 726,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "019.3.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 727,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "019.3.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 728,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "019.3.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 729,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 1,
        "kodeRuangan": "019.4.01",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 730,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 2,
        "kodeRuangan": "019.4.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 731,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 13,
        "kodeRuangan": "019.4.13",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 732,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 3,
        "kodeRuangan": "019.4.03",
        "namaRuangan": "Ruang Lab Komputer 2",
        "koordinat": null
      },
      {
        "id": 733,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 2,
        "kodeRuangan": "019.4.02",
        "namaRuangan": "Ruang Lab Komputer 1",
        "koordinat": null
      },
      {
        "id": 734,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 8,
        "kodeRuangan": "019.4.08",
        "namaRuangan": "Toilet Difabel",
        "koordinat": null
      },
      {
        "id": 735,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 12,
        "kodeRuangan": "019.4.12",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 736,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 9,
        "kodeRuangan": "019.4.09",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 737,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 11,
        "kodeRuangan": "019.4.11",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 738,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 4,
        "kodeRuangan": "019.4.04",
        "namaRuangan": "Ruang Studio Digital Arsitektur",
        "koordinat": null
      },
      {
        "id": 739,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 16,
        "kodeRuangan": "019.4.16",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 740,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 14,
        "kodeRuangan": "019.4.14",
        "namaRuangan": "Wudhu Pria",
        "koordinat": null
      },
      {
        "id": 741,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 15,
        "kodeRuangan": "019.4.15",
        "namaRuangan": "Wudhu Wanita",
        "koordinat": null
      },
      {
        "id": 742,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 5,
        "kodeRuangan": "019.4.05",
        "namaRuangan": "Ruang Lab Komputer 4",
        "koordinat": null
      },
      {
        "id": 743,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 6,
        "kodeRuangan": "019.4.06",
        "namaRuangan": "Ruang Lab Studio Gambar 1",
        "koordinat": null
      },
      {
        "id": 744,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 4,
        "ruangan": 7,
        "kodeRuangan": "019.4.07",
        "namaRuangan": "Ruang Lab Studio Gambar 2",
        "koordinat": null
      },
      {
        "id": 745,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 1,
        "kodeRuangan": "019.5.01",
        "namaRuangan": "Lobby",
        "koordinat": null
      },
      {
        "id": 746,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 2,
        "kodeRuangan": "019.5.02",
        "namaRuangan": "Lab Micro Teaching 1",
        "koordinat": null
      },
      {
        "id": 747,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 3,
        "kodeRuangan": "019.5.03",
        "namaRuangan": "Lab Micro Teaching 2",
        "koordinat": null
      },
      {
        "id": 748,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 4,
        "kodeRuangan": "019.5.04",
        "namaRuangan": "Ruang Multimedia 1",
        "koordinat": null
      },
      {
        "id": 749,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 13,
        "kodeRuangan": "019.5.13",
        "namaRuangan": "Ruang Panel",
        "koordinat": null
      },
      {
        "id": 750,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 8,
        "kodeRuangan": "019.5.08",
        "namaRuangan": "Toilet Difabel",
        "koordinat": null
      },
      {
        "id": 751,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 9,
        "kodeRuangan": "019.5.09",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 752,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 12,
        "kodeRuangan": "019.5.12",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 753,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 11,
        "kodeRuangan": "019.5.11",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 754,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 10,
        "kodeRuangan": "019.5.10",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 755,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 14,
        "kodeRuangan": "019.5.14",
        "namaRuangan": "Area Tunggu",
        "koordinat": null
      },
      {
        "id": 756,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 5,
        "kodeRuangan": "019.5.05",
        "namaRuangan": "Ruang Multimedia 2",
        "koordinat": null
      },
      {
        "id": 757,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 6,
        "kodeRuangan": "019.5.06",
        "namaRuangan": "Ruang Auditorium",
        "koordinat": null
      },
      {
        "id": 758,
        "kodeGedung": "019",
        "namaGedung": "Gedung Pendidikan Teknik Bangunan",
        "lantai": 5,
        "ruangan": 7,
        "kodeRuangan": "019.5.07",
        "namaRuangan": "Ruang Sidang",
        "koordinat": null
      }
    ]
  },
  "020": {
    "kodeGedung": "020",
    "namaGedung": "FBS Bagian Seni",
    "namaSingkat": "FBS Bagian Seni",
    "sheetName": "FBS",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 56,
    "koordinat": null,
    "ruangan": [
      {
        "id": 759,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "020.1.01",
        "namaRuangan": "Ruang Kuliah Gambar",
        "koordinat": null
      },
      {
        "id": 760,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "020.1.02",
        "namaRuangan": "Ruang Tata Usaha Administrasi Jurusan",
        "koordinat": null
      },
      {
        "id": 761,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "020.1.03",
        "namaRuangan": "Ruang Kepala Jurusan",
        "koordinat": null
      },
      {
        "id": 762,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "020.1.04",
        "namaRuangan": "Ruang Kuliah Gambar",
        "koordinat": null
      },
      {
        "id": 763,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "020.1.05",
        "namaRuangan": "Ruang IT",
        "koordinat": null
      },
      {
        "id": 764,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "020.1.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 765,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "020.1.07",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 766,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "020.1.08",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 767,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "020.1.09",
        "namaRuangan": "Toilet Mahasiswa Wanita",
        "koordinat": null
      },
      {
        "id": 768,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "020.1.10",
        "namaRuangan": "Toilet Mahasiswa Pria",
        "koordinat": null
      },
      {
        "id": 769,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "020.1.11",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 770,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "020.1.12",
        "namaRuangan": "Ruang Cleaning Service",
        "koordinat": null
      },
      {
        "id": 771,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "020.1.13",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 772,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "020.1.14",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 773,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 15,
        "kodeRuangan": "020.1.15",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 774,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 16,
        "kodeRuangan": "020.1.16",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 775,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 17,
        "kodeRuangan": "020.1.17",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 776,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 18,
        "kodeRuangan": "020.1.18",
        "namaRuangan": "Photo Copy",
        "koordinat": null
      },
      {
        "id": 777,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 1,
        "ruangan": 19,
        "kodeRuangan": "020.1.19",
        "namaRuangan": "Hall",
        "koordinat": null
      },
      {
        "id": 778,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "020.2.01",
        "namaRuangan": "Ruang Kuliah Praktek Tari",
        "koordinat": null
      },
      {
        "id": 779,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "020.2.02",
        "namaRuangan": "Ruang Kaprodi Seni Pertunjukan",
        "koordinat": null
      },
      {
        "id": 780,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "020.2.03",
        "namaRuangan": "Ruang Ketua Jurusan Sendratasik",
        "koordinat": null
      },
      {
        "id": 781,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "020.2.04",
        "namaRuangan": "Ruang Kaprodi Seni Musik",
        "koordinat": null
      },
      {
        "id": 782,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "020.2.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 783,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "020.2.06",
        "namaRuangan": "Ruang Kaprodi Seni Tari",
        "koordinat": null
      },
      {
        "id": 784,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "020.2.07",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 785,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "020.2.08",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 786,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "020.2.09",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 787,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "020.2.10",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 788,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "020.2.11",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 789,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "020.2.12",
        "namaRuangan": "Ruang TU Administrasi Jurusan",
        "koordinat": null
      },
      {
        "id": 790,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 13,
        "kodeRuangan": "020.2.13",
        "namaRuangan": "Ruang Dosen Tari",
        "koordinat": null
      },
      {
        "id": 791,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 14,
        "kodeRuangan": "020.2.14",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 792,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 15,
        "kodeRuangan": "020.2.15",
        "namaRuangan": "Ruang Ka. Lab. Tari & Ruang Ka. Lab. Seniper",
        "koordinat": null
      },
      {
        "id": 793,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 16,
        "kodeRuangan": "020.2.16",
        "namaRuangan": "Ruang Kuliah Praktek Tari",
        "koordinat": null
      },
      {
        "id": 794,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 2,
        "ruangan": 17,
        "kodeRuangan": "020.2.17",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 795,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "020.3.01",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 796,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "020.3.02",
        "namaRuangan": "Ruang Alat Piano",
        "koordinat": null
      },
      {
        "id": 797,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "020.3.03",
        "namaRuangan": "Ruang Alat Gitar",
        "koordinat": null
      },
      {
        "id": 798,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "020.3.04",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 799,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "020.3.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 800,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "020.3.06",
        "namaRuangan": "Ruang Perkusi",
        "koordinat": null
      },
      {
        "id": 801,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "020.3.07",
        "namaRuangan": "Ruang Studio Musik",
        "koordinat": null
      },
      {
        "id": 802,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "020.3.08",
        "namaRuangan": "Ruang Ka. Lab. Musik",
        "koordinat": null
      },
      {
        "id": 803,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "020.3.09",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 804,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "020.3.10",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 805,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "020.3.11",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 806,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "020.3.12",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 807,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 13,
        "kodeRuangan": "020.3.13",
        "namaRuangan": "Gudang Peralatan Musik",
        "koordinat": null
      },
      {
        "id": 808,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 14,
        "kodeRuangan": "020.3.14",
        "namaRuangan": "Gudang Peralatan Musik",
        "koordinat": null
      },
      {
        "id": 809,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 15,
        "kodeRuangan": "020.3.15",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 810,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 16,
        "kodeRuangan": "020.3.16",
        "namaRuangan": "Ruang Seminar",
        "koordinat": null
      },
      {
        "id": 811,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 17,
        "kodeRuangan": "020.3.17",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 812,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 18,
        "kodeRuangan": "020.3.18",
        "namaRuangan": "Ruang Alat Piano",
        "koordinat": null
      },
      {
        "id": 813,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 19,
        "kodeRuangan": "020.3.19",
        "namaRuangan": "Ruang Alat Piano",
        "koordinat": null
      },
      {
        "id": 814,
        "kodeGedung": "020",
        "namaGedung": "FBS Bagian Seni",
        "lantai": 3,
        "ruangan": 20,
        "kodeRuangan": "020.3.20",
        "namaRuangan": "Ruang Alat Piano",
        "koordinat": null
      }
    ]
  },
  "021": {
    "kodeGedung": "021",
    "namaGedung": "FBS Gedung S2",
    "namaSingkat": "FBS Gedung S2",
    "sheetName": "FBS",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 21,
    "koordinat": null,
    "ruangan": [
      {
        "id": 815,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "021.1.01",
        "namaRuangan": "Ruang Perpustakaan",
        "koordinat": null
      },
      {
        "id": 816,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "021.1.02",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 817,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "021.1.03",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 818,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "021.1.04",
        "namaRuangan": "Ruang Kaprodi LTBI S2",
        "koordinat": null
      },
      {
        "id": 819,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "021.1.05",
        "namaRuangan": "Ruang Kaprodi LTBI S3",
        "koordinat": null
      },
      {
        "id": 820,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "021.1.06",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 821,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "021.1.07",
        "namaRuangan": "Ruang Kuliah S2/S3",
        "koordinat": null
      },
      {
        "id": 822,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "021.1.08",
        "namaRuangan": "Ruang Kuliah S2/S3",
        "koordinat": null
      },
      {
        "id": 823,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "021.1.09",
        "namaRuangan": "Ruang Kaprodi S2 Bahasa Prancis",
        "koordinat": null
      },
      {
        "id": 824,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "021.1.10",
        "namaRuangan": "Ruang Kaprodi S2 Bahasa Indonesia",
        "koordinat": null
      },
      {
        "id": 825,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "021.1.11",
        "namaRuangan": "ATK",
        "koordinat": null
      },
      {
        "id": 826,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "021.1.12",
        "namaRuangan": "Kantin",
        "koordinat": null
      },
      {
        "id": 827,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "021.2.03",
        "namaRuangan": "Ruang Tata Usaha",
        "koordinat": null
      },
      {
        "id": 828,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "021.2.12",
        "namaRuangan": "Ruang Tata Usaha Keuangan",
        "koordinat": null
      },
      {
        "id": 829,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 2,
        "ruangan": 18,
        "kodeRuangan": "021.2.18",
        "namaRuangan": "Ruang Staf Dekanat",
        "koordinat": null
      },
      {
        "id": 830,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "021.3.01",
        "namaRuangan": "Ruang Aula",
        "koordinat": null
      },
      {
        "id": 831,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "021.3.02",
        "namaRuangan": "Ruang Micro Teaching",
        "koordinat": null
      },
      {
        "id": 832,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "021.3.03",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 833,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "021.3.04",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 834,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "021.3.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 835,
        "kodeGedung": "021",
        "namaGedung": "FBS Gedung S2",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "021.3.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      }
    ]
  },
  "022": {
    "kodeGedung": "022",
    "namaGedung": "FBS Bagian Bahasa",
    "namaSingkat": "FBS Bagian Bahasa",
    "sheetName": "FBS",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 47,
    "koordinat": null,
    "ruangan": [
      {
        "id": 836,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "022.1.01",
        "namaRuangan": "Ruang Ketua Jurusan Bahasa Inggris",
        "koordinat": null
      },
      {
        "id": 837,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "022.1.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 838,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "022.1.03",
        "namaRuangan": "Ruang TU Administrasi",
        "koordinat": null
      },
      {
        "id": 839,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "022.1.04",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 840,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "022.1.05",
        "namaRuangan": "Ruang Kaprodi",
        "koordinat": null
      },
      {
        "id": 841,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "022.1.06",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 842,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "022.1.07",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 843,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "022.1.08",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 844,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "022.1.09",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 845,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "022.1.10",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 846,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "022.1.11",
        "namaRuangan": "Ruang HMJ English",
        "koordinat": null
      },
      {
        "id": 847,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "022.1.12",
        "namaRuangan": "Laboratorium Bahasa Inggris",
        "koordinat": null
      },
      {
        "id": 848,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "022.2.01",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 849,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "022.2.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 850,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "022.2.03",
        "namaRuangan": "Ruang Kaprodi Sastra Indonesia",
        "koordinat": null
      },
      {
        "id": 851,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "022.2.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 852,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "022.2.05",
        "namaRuangan": "Ruang Kaprodi Jurusan Bahasa Indonesia",
        "koordinat": null
      },
      {
        "id": 853,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "022.2.06",
        "namaRuangan": "Ruang HMJ",
        "koordinat": null
      },
      {
        "id": 854,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "022.2.07",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 855,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "022.2.08",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 856,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "022.2.09",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 857,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "022.2.10",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 858,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "022.2.11",
        "namaRuangan": "Ruang Kaprodi Pendidikan Bahasa Indonesia",
        "koordinat": null
      },
      {
        "id": 859,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "022.2.12",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 860,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 13,
        "kodeRuangan": "022.2.13",
        "namaRuangan": "Ruang TU Administrasi",
        "koordinat": null
      },
      {
        "id": 861,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 14,
        "kodeRuangan": "022.2.14",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 862,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 15,
        "kodeRuangan": "022.2.15",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 863,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 16,
        "kodeRuangan": "022.2.16",
        "namaRuangan": "Ruang Kepala Sanggar",
        "koordinat": null
      },
      {
        "id": 864,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 2,
        "ruangan": 17,
        "kodeRuangan": "022.2.17",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 865,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "022.3.01",
        "namaRuangan": "Ruang TU Administrasi",
        "koordinat": null
      },
      {
        "id": 866,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "022.3.02",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 867,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "022.3.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 868,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "022.3.04",
        "namaRuangan": "Ruang Kaprodi Jerman",
        "koordinat": null
      },
      {
        "id": 869,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "022.3.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 870,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "022.3.06",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 871,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "022.3.07",
        "namaRuangan": "Ruang HMJ",
        "koordinat": null
      },
      {
        "id": 872,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "022.3.08",
        "namaRuangan": "Toilet Dosen",
        "koordinat": null
      },
      {
        "id": 873,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "022.3.09",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 874,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "022.3.10",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 875,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "022.3.11",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 876,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "022.3.12",
        "namaRuangan": "Ruang Ketua Jurusan/Sekjur",
        "koordinat": null
      },
      {
        "id": 877,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 13,
        "kodeRuangan": "022.3.13",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 878,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 14,
        "kodeRuangan": "022.3.14",
        "namaRuangan": "Ruang Kaprodi Prancis",
        "koordinat": null
      },
      {
        "id": 879,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 15,
        "kodeRuangan": "022.3.15",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 880,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 16,
        "kodeRuangan": "022.3.16",
        "namaRuangan": "Ruang Lab. Komputer",
        "koordinat": null
      },
      {
        "id": 881,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 17,
        "kodeRuangan": "022.3.17",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 882,
        "kodeGedung": "022",
        "namaGedung": "FBS Bagian Bahasa",
        "lantai": 3,
        "ruangan": 18,
        "kodeRuangan": "022.3.18",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      }
    ]
  },
  "026": {
    "kodeGedung": "026",
    "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
    "namaSingkat": "PPKn, Sejarah, Antropologi dan Geo",
    "sheetName": "FIS",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 45,
    "koordinat": null,
    "ruangan": [
      {
        "id": 883,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": null,
        "kodeRuangan": "026.1",
        "namaRuangan": "Tangga",
        "koordinat": null
      },
      {
        "id": 884,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "026.1.01",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 885,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "026.1.02",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 886,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "026.1.03",
        "namaRuangan": "Ruang Ka. Jurusan",
        "koordinat": null
      },
      {
        "id": 887,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "026.1.04",
        "namaRuangan": "Ruang Sek. Jurusan",
        "koordinat": null
      },
      {
        "id": 888,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "026.1.05",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 889,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "026.1.05",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 890,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "026.1.06",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 891,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "026.1.07",
        "namaRuangan": "Ruang Laboratorium MT PPKn",
        "koordinat": null
      },
      {
        "id": 892,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "026.1.08",
        "namaRuangan": "Ruang Prodi Hukum Bisnis",
        "koordinat": null
      },
      {
        "id": 893,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "026.1.09",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 894,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "026.1.10",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 895,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "026.1.11",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 896,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "026.1.12",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 897,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "026.1.13",
        "namaRuangan": "Ruang Baca",
        "koordinat": null
      },
      {
        "id": 898,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "026.1.14",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 899,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 16,
        "kodeRuangan": "026.1.16",
        "namaRuangan": "Ruang Laboratorium PPKn",
        "koordinat": null
      },
      {
        "id": 900,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 17,
        "kodeRuangan": "026.1.17",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 901,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 18,
        "kodeRuangan": "026.1.18",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 902,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 1,
        "ruangan": 19,
        "kodeRuangan": "026.1.19",
        "namaRuangan": "Kamar Mandi (Perempuan)",
        "koordinat": null
      },
      {
        "id": 903,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "026.2.01",
        "namaRuangan": "Ruang Baca Sejarah",
        "koordinat": null
      },
      {
        "id": 904,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "026.2.02",
        "namaRuangan": "Ruang Dosen Sejarah",
        "koordinat": null
      },
      {
        "id": 905,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "026.2.03",
        "namaRuangan": "Ruang Jurusan Sejarah",
        "koordinat": null
      },
      {
        "id": 906,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "026.2.04",
        "namaRuangan": "Ruang Jurnal Sejarah",
        "koordinat": null
      },
      {
        "id": 907,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "026.2.05",
        "namaRuangan": "Ruang Guru Besar",
        "koordinat": null
      },
      {
        "id": 908,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "026.2.06",
        "namaRuangan": "Ruang Seminar",
        "koordinat": null
      },
      {
        "id": 909,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "026.2.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 910,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "026.2.08",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 911,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "026.2.09",
        "namaRuangan": "Ruang Laboratorium Sejarah",
        "koordinat": null
      },
      {
        "id": 912,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "026.2.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 913,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "026.2.11",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 914,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 13,
        "kodeRuangan": "026.2.13",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 915,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 2,
        "ruangan": 14,
        "kodeRuangan": "026.2.14",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 916,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "026.3.01",
        "namaRuangan": "Ruang Kuliah Antropologi",
        "koordinat": null
      },
      {
        "id": 917,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "026.3.02",
        "namaRuangan": "Ruang Kuliah Antropologi",
        "koordinat": null
      },
      {
        "id": 918,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "026.3.03",
        "namaRuangan": "Ruang Taskfoce Sejarah",
        "koordinat": null
      },
      {
        "id": 919,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "026.3.04",
        "namaRuangan": "Ruang HMJ Sejarah",
        "koordinat": null
      },
      {
        "id": 920,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "026.3.05",
        "namaRuangan": "Ruang HMJ Geografi",
        "koordinat": null
      },
      {
        "id": 921,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "026.3.06",
        "namaRuangan": "Ruang Komputer Geografi",
        "koordinat": null
      },
      {
        "id": 922,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "026.3.07",
        "namaRuangan": "Ruang IMAHAGI",
        "koordinat": null
      },
      {
        "id": 923,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "026.3.08",
        "namaRuangan": "Ruang HMJ Antropologi",
        "koordinat": null
      },
      {
        "id": 924,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "026.3.09",
        "namaRuangan": "Ruang Kuliah Antropologi",
        "koordinat": null
      },
      {
        "id": 925,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "026.3.10",
        "namaRuangan": "Ruang Musholla",
        "koordinat": null
      },
      {
        "id": 926,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "026.3.11",
        "namaRuangan": "Ruang Kuliah Geografi",
        "koordinat": null
      },
      {
        "id": 927,
        "kodeGedung": "026",
        "namaGedung": "Gedung PPKn, Sejarah, Antropologi dan Geo",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "026.3.12",
        "namaRuangan": "Ruang Kuliah Geografi",
        "koordinat": null
      }
    ]
  },
  "027": {
    "kodeGedung": "027",
    "namaGedung": "Gedung FIS (027)",
    "namaSingkat": "FIS (027)",
    "sheetName": "FIS",
    "totalLantai": 2,
    "daftarLantai": [
      1,
      2
    ],
    "totalRuangan": 27,
    "koordinat": null,
    "ruangan": [
      {
        "id": 928,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 1,
        "ruangan": null,
        "kodeRuangan": "027.1",
        "namaRuangan": "Teras",
        "koordinat": null
      },
      {
        "id": 929,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "027.1.01",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 930,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "027.1.02",
        "namaRuangan": "Ruang Guru Besar",
        "koordinat": null
      },
      {
        "id": 931,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 1,
        "ruangan": "02.1",
        "kodeRuangan": "027.1.02.1",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 932,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "027.1.03",
        "namaRuangan": "Ruang Kajur Georgafi",
        "koordinat": null
      },
      {
        "id": 933,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 1,
        "ruangan": "03.1",
        "kodeRuangan": "027.1.03.1",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 934,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "027.1.04",
        "namaRuangan": "Ruang Kajur/Sekjur",
        "koordinat": null
      },
      {
        "id": 935,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "027.1.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 936,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "027.1.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 937,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "027.1.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 938,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "027.1.08",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 939,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "027.1.10",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 940,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "027.2.01",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 941,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "027.2.02",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 942,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "027.2.03",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 943,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "027.2.04",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 944,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "027.2.05",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 945,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "027.2.06",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 946,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "027.2.07",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 947,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "027.2.08",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 948,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "027.2.09",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 949,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "027.2.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 950,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "027.2.11",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 951,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "027.2.12",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 952,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 13,
        "kodeRuangan": "027.2.13",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 953,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 14,
        "kodeRuangan": "027.2.14",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 954,
        "kodeGedung": "027",
        "namaGedung": "Gedung FIS (027)",
        "lantai": 2,
        "ruangan": 15,
        "kodeRuangan": "027.2.15",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      }
    ]
  },
  "028": {
    "kodeGedung": "028",
    "namaGedung": "Gedung FIS (028)",
    "namaSingkat": "FIS (028)",
    "sheetName": "FIS",
    "totalLantai": 2,
    "daftarLantai": [
      1,
      2
    ],
    "totalRuangan": 25,
    "koordinat": null,
    "ruangan": [
      {
        "id": 955,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "028.1.02",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 956,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "028.1.03",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 957,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "028.1.04",
        "namaRuangan": "Ruang Prodi",
        "koordinat": null
      },
      {
        "id": 958,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "028.1.05",
        "namaRuangan": "Ruang Photo Copy",
        "koordinat": null
      },
      {
        "id": 959,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "028.1.06",
        "namaRuangan": "Ruang Kantin",
        "koordinat": null
      },
      {
        "id": 960,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "028.1.07",
        "namaRuangan": "Ruang Kaprodi Geografi",
        "koordinat": null
      },
      {
        "id": 961,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "028.1.08",
        "namaRuangan": "Gudang ATK",
        "koordinat": null
      },
      {
        "id": 962,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "028.1.09",
        "namaRuangan": "Ruang Prodi S2",
        "koordinat": null
      },
      {
        "id": 963,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "028.1.10",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 964,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "028.1.11",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 965,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "028.1.12",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 966,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "028.1.13",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 967,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "028.1.14",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 968,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 15,
        "kodeRuangan": "028.1.15",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 969,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 1,
        "ruangan": 16,
        "kodeRuangan": "028.1.16",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 970,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "028.2.01",
        "namaRuangan": "Ruang Dosen Pria",
        "koordinat": null
      },
      {
        "id": 971,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "028.2.02",
        "namaRuangan": "Ruang Dosen Wanita",
        "koordinat": null
      },
      {
        "id": 972,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "028.2.03",
        "namaRuangan": "Ruang Prodi Antropologi",
        "koordinat": null
      },
      {
        "id": 973,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "028.2.04",
        "namaRuangan": "Ruang Seminar",
        "koordinat": null
      },
      {
        "id": 974,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "028.2.05",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 975,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "028.2.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 976,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "028.2.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 977,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "028.2.08",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 978,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "028.2.09",
        "namaRuangan": "Ruang Baca",
        "koordinat": null
      },
      {
        "id": 979,
        "kodeGedung": "028",
        "namaGedung": "Gedung FIS (028)",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "028.2.10",
        "namaRuangan": "Ruang Micro Teaching",
        "koordinat": null
      }
    ]
  },
  "031": {
    "kodeGedung": "031",
    "namaGedung": "Kantor Dekan dan Tata Usaha",
    "namaSingkat": "Kantor Dekan dan Tata Usaha",
    "sheetName": "FIKK",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 49,
    "koordinat": null,
    "ruangan": [
      {
        "id": 980,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "031.1.01",
        "namaRuangan": "Kantor Kabag/Kordinator",
        "koordinat": null
      },
      {
        "id": 981,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "031.1.02",
        "namaRuangan": "Ruang Tata Usaha",
        "koordinat": null
      },
      {
        "id": 982,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "031.1.03",
        "namaRuangan": "Ruang Broadcasting/Multifungsi",
        "koordinat": null
      },
      {
        "id": 983,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "031.1.04",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 984,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "031.1.05",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 985,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": "05.1",
        "kodeRuangan": "031.1.05.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 986,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "031.1.06",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 987,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": "06.1",
        "kodeRuangan": "031.1.06.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 988,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": "06.2",
        "kodeRuangan": "031.1.06.2",
        "namaRuangan": "Toilt",
        "koordinat": null
      },
      {
        "id": 989,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "031.1.07",
        "namaRuangan": "Ruang ATK",
        "koordinat": null
      },
      {
        "id": 990,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "031.1.08",
        "namaRuangan": "Sport Smart",
        "koordinat": null
      },
      {
        "id": 991,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "031.1.09",
        "namaRuangan": "PUM",
        "koordinat": null
      },
      {
        "id": 992,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": "09.1",
        "kodeRuangan": "031.1.09.1",
        "namaRuangan": "PUM Barang",
        "koordinat": null
      },
      {
        "id": 993,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": "09.2",
        "kodeRuangan": "031.1.09.2",
        "namaRuangan": "PUM Keuangan",
        "koordinat": null
      },
      {
        "id": 994,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "031.1.10",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 995,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": "10.1",
        "kodeRuangan": "031.1.10.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 996,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "031.1.11",
        "namaRuangan": "Ruang Informasi",
        "koordinat": null
      },
      {
        "id": 997,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "031.2.01",
        "namaRuangan": "Ruang Rapat WD III",
        "koordinat": null
      },
      {
        "id": 998,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "031.2.02",
        "namaRuangan": "Kantor WD III",
        "koordinat": null
      },
      {
        "id": 999,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": "02.1",
        "kodeRuangan": "031.2.02.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1000,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "031.2.03",
        "namaRuangan": "Ruang Sidang",
        "koordinat": null
      },
      {
        "id": 1001,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "031.2.04",
        "namaRuangan": "Ruang GPM",
        "koordinat": null
      },
      {
        "id": 1002,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "031.2.05",
        "namaRuangan": "Dapur",
        "koordinat": null
      },
      {
        "id": 1003,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "031.2.06",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1004,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": "06.1",
        "kodeRuangan": "031.2.06.1",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1005,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": "06.2",
        "kodeRuangan": "031.2.06.2",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1006,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "031.2.07",
        "namaRuangan": "Kantor WD II",
        "koordinat": null
      },
      {
        "id": 1007,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": "07.1",
        "kodeRuangan": "031.2.07.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1008,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "031.2.08",
        "namaRuangan": "Kantor WD I",
        "koordinat": null
      },
      {
        "id": 1009,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": "08.1",
        "kodeRuangan": "031.2.08.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1010,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "031.2.09",
        "namaRuangan": "Ruang Task Force",
        "koordinat": null
      },
      {
        "id": 1011,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "031.2.10",
        "namaRuangan": "Ruang Dekan",
        "koordinat": null
      },
      {
        "id": 1012,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": "10.1",
        "kodeRuangan": "031.2.10.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1013,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "031.2.11",
        "namaRuangan": "Ruang Rapat Dekan",
        "koordinat": null
      },
      {
        "id": 1014,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "031.2.12",
        "namaRuangan": "Kantin FIK",
        "koordinat": null
      },
      {
        "id": 1015,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "031.3.01",
        "namaRuangan": "Ruang Studio/Microteaching",
        "koordinat": null
      },
      {
        "id": 1016,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": "01.1",
        "kodeRuangan": "031.3.01.1",
        "namaRuangan": "Ruang Kepala Lab. Studio/Microteaching",
        "koordinat": null
      },
      {
        "id": 1017,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "031.3.02",
        "namaRuangan": "Ruang Multimedia II",
        "koordinat": null
      },
      {
        "id": 1018,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "031.3.03",
        "namaRuangan": "Ruang Multimedia III",
        "koordinat": null
      },
      {
        "id": 1019,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": "03.1",
        "kodeRuangan": "031.3.03.1",
        "namaRuangan": "Ruang Kepala Lab. Komputer",
        "koordinat": null
      },
      {
        "id": 1020,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "031.3.04",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 1021,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": "04.1",
        "kodeRuangan": "031.3.04.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1022,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "031.3.05",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 1023,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": "05.1",
        "kodeRuangan": "031.3.05.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1024,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": "05.2",
        "kodeRuangan": "031.3.05.2",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1025,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "031.3.06",
        "namaRuangan": "Ruang Multimedia 1",
        "koordinat": null
      },
      {
        "id": 1026,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "031.3.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1027,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "031.3.08",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1028,
        "kodeGedung": "031",
        "namaGedung": "Kantor Dekan dan Tata Usaha",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "031.3.09",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      }
    ]
  },
  "032": {
    "kodeGedung": "032",
    "namaGedung": "Laboratorium",
    "namaSingkat": "Laboratorium",
    "sheetName": "FIKK",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 39,
    "koordinat": null,
    "ruangan": [
      {
        "id": 1029,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "032.1.01",
        "namaRuangan": "Ruang Instruktur",
        "koordinat": null
      },
      {
        "id": 1030,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "032.1.02",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1031,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "032.1.03",
        "namaRuangan": "Ruang Lab. Fitnes",
        "koordinat": null
      },
      {
        "id": 1032,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "032.1.04",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 1033,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": "04.1",
        "kodeRuangan": "032.1.04.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1034,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": "04.2",
        "kodeRuangan": "032.1.04.2",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1035,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": "04.3",
        "kodeRuangan": "032.1.04.3",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1036,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": "04.4",
        "kodeRuangan": "032.1.04.4",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1037,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "032.1.05",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 1038,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": "05.1",
        "kodeRuangan": "032.1.05.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1039,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": "05.2",
        "kodeRuangan": "032.1.05.2",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1040,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": "05.3",
        "kodeRuangan": "032.1.05.3",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1041,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 1,
        "ruangan": "05.4",
        "kodeRuangan": "032.1.05.4",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1042,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "032.2.01",
        "namaRuangan": "Ruang Kepala Lab./Dosen",
        "koordinat": null
      },
      {
        "id": 1043,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "032.2.02",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1044,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "032.2.03",
        "namaRuangan": "Ruang Senam Lantai",
        "koordinat": null
      },
      {
        "id": 1045,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "032.2.04",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 1046,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": "04.1",
        "kodeRuangan": "032.2.04.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1047,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": "04.2",
        "kodeRuangan": "032.2.04.2",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1048,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": "04.3",
        "kodeRuangan": "032.2.04.3",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1049,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": "04.4",
        "kodeRuangan": "032.2.04.4",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1050,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "032.2.05",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 1051,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": "05.1",
        "kodeRuangan": "032.2.05.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1052,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": "05.2",
        "kodeRuangan": "032.2.05.2",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1053,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": "05.3",
        "kodeRuangan": "032.2.05.3",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1054,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 2,
        "ruangan": "05.4",
        "kodeRuangan": "032.2.05.4",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1055,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "032.3.01",
        "namaRuangan": "Lab. Tes Pengukuran",
        "koordinat": null
      },
      {
        "id": 1056,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "032.3.02",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1057,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "032.3.03",
        "namaRuangan": "Ruang Senam Alat",
        "koordinat": null
      },
      {
        "id": 1058,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "032.3.04",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 1059,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": "04.1",
        "kodeRuangan": "032.3.04.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1060,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": "04.2",
        "kodeRuangan": "032.3.04.2",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1061,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": "04.3",
        "kodeRuangan": "032.3.04.3",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1062,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": "04.4",
        "kodeRuangan": "032.3.04.4",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1063,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "032.3.05",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 1064,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": "05.1",
        "kodeRuangan": "032.3.05.1",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1065,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": "05.2",
        "kodeRuangan": "032.3.05.2",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1066,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": "05.3",
        "kodeRuangan": "032.3.05.3",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1067,
        "kodeGedung": "032",
        "namaGedung": "Laboratorium",
        "lantai": 3,
        "ruangan": "05.4",
        "kodeRuangan": "032.3.05.4",
        "namaRuangan": "Toilet",
        "koordinat": null
      }
    ]
  },
  "033": {
    "kodeGedung": "033",
    "namaGedung": "Gedung 33",
    "namaSingkat": "Gedung 33",
    "sheetName": "FIKK",
    "totalLantai": 1,
    "daftarLantai": [
      3
    ],
    "totalRuangan": 24,
    "koordinat": null,
    "ruangan": [
      {
        "id": 1068,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "033.3.01",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1069,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "033.3.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1070,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "033.3.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1071,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "033.3.04",
        "namaRuangan": "Ruang Seketaris Jurusan PKO",
        "koordinat": null
      },
      {
        "id": 1072,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": "04.1",
        "kodeRuangan": "033.3.04.1",
        "namaRuangan": "Kamar Mandi Sekhur",
        "koordinat": null
      },
      {
        "id": 1073,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "033.3.05",
        "namaRuangan": "Ruang Tata Usaha PKO",
        "koordinat": null
      },
      {
        "id": 1074,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "033.3.06",
        "namaRuangan": "Ruang Ketua Jurusan PKO",
        "koordinat": null
      },
      {
        "id": 1075,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": "06.1",
        "kodeRuangan": "033.3.06.1",
        "namaRuangan": "Kamar Mandi Kajur",
        "koordinat": null
      },
      {
        "id": 1076,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "033.3.07",
        "namaRuangan": "Ruang Ujian PKO",
        "koordinat": null
      },
      {
        "id": 1077,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "033.3.08",
        "namaRuangan": "Ruang Ujian PKO",
        "koordinat": null
      },
      {
        "id": 1078,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": "08.1",
        "kodeRuangan": "033.3.08.1",
        "namaRuangan": "Ruang Ujian PKO",
        "koordinat": null
      },
      {
        "id": 1079,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "033.3.09",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 1080,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "033.3.10",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1081,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "033.3.11",
        "namaRuangan": "Mushollah",
        "koordinat": null
      },
      {
        "id": 1082,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "033.3.12",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 1083,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 13,
        "kodeRuangan": "033.3.13",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1084,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 14,
        "kodeRuangan": "033.3.14",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1085,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 15,
        "kodeRuangan": "033.3.15",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1086,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 16,
        "kodeRuangan": "033.3.16",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1087,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 17,
        "kodeRuangan": "033.3.17",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1088,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 18,
        "kodeRuangan": "033.3.18",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1089,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 19,
        "kodeRuangan": "033.3.19",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1090,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 20,
        "kodeRuangan": "033.3.20",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1091,
        "kodeGedung": "033",
        "namaGedung": "Gedung 33",
        "lantai": 3,
        "ruangan": 21,
        "kodeRuangan": "033.3.21",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      }
    ]
  },
  "035": {
    "kodeGedung": "035",
    "namaGedung": "Gedung 35",
    "namaSingkat": "Gedung 35",
    "sheetName": "FEB",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 54,
    "koordinat": null,
    "ruangan": [
      {
        "id": 1092,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "035.1.01",
        "namaRuangan": "Ruang Prodi P. Ekonomi Ilmu Ekonomi",
        "koordinat": null
      },
      {
        "id": 1093,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "035.1.02",
        "namaRuangan": "Ruang Prodi ADP dan Bisnis",
        "koordinat": null
      },
      {
        "id": 1094,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "035.1.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1095,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "035.1.04",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1096,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "035.1.05",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1097,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "035.1.06",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1098,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "035.1.07",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1099,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "035.1.08",
        "namaRuangan": "Ruang Prodi S2",
        "koordinat": null
      },
      {
        "id": 1100,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "035.1.09",
        "namaRuangan": "Ruang Kuliah S2",
        "koordinat": null
      },
      {
        "id": 1101,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "035.1.10",
        "namaRuangan": "Ruang Kuliah S2",
        "koordinat": null
      },
      {
        "id": 1102,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "035.1.11",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 1103,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "035.1.12",
        "namaRuangan": "Ruang Prodi, Management Prodi, Kewirausahaan",
        "koordinat": null
      },
      {
        "id": 1104,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "035.1.13",
        "namaRuangan": "Ruang Prof/Guru Besar",
        "koordinat": null
      },
      {
        "id": 1105,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "035.1.14",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1106,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 15,
        "kodeRuangan": "035.1.15",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1107,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 16,
        "kodeRuangan": "035.1.16",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1108,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 17,
        "kodeRuangan": "035.1.17",
        "namaRuangan": "Gudang ATK",
        "koordinat": null
      },
      {
        "id": 1109,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 18,
        "kodeRuangan": "035.1.18",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1110,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 19,
        "kodeRuangan": "035.1.19",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1111,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 1,
        "ruangan": 20,
        "kodeRuangan": "035.1.20",
        "namaRuangan": "Ruang Prodi, Akuntansi, Pend. Akuntansi",
        "koordinat": null
      },
      {
        "id": 1112,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 14,
        "kodeRuangan": "035.2.14",
        "namaRuangan": "Ruang Kontrol",
        "koordinat": null
      },
      {
        "id": 1113,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "035.2.01",
        "namaRuangan": "Ruang Tata Usaha Umum",
        "koordinat": null
      },
      {
        "id": 1114,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "035.2.02",
        "namaRuangan": "Ruang Seminar",
        "koordinat": null
      },
      {
        "id": 1115,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "035.2.03",
        "namaRuangan": "Ruang Sidang",
        "koordinat": null
      },
      {
        "id": 1116,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "035.2.04",
        "namaRuangan": "Gudang Aset",
        "koordinat": null
      },
      {
        "id": 1117,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "035.2.05",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1118,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "035.2.06",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1119,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "035.2.07",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1120,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "035.2.08",
        "namaRuangan": "Ruang Pantry",
        "koordinat": null
      },
      {
        "id": 1121,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "035.2.09",
        "namaRuangan": "Ruang Rapat",
        "koordinat": null
      },
      {
        "id": 1122,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "035.2.10",
        "namaRuangan": "Ruang TU Akademik dan Kemahasiswaan",
        "koordinat": null
      },
      {
        "id": 1123,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": null,
        "kodeRuangan": "035.2",
        "namaRuangan": "Hall",
        "koordinat": null
      },
      {
        "id": 1124,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "035.2.11",
        "namaRuangan": "Ruang Dekanat",
        "koordinat": null
      },
      {
        "id": 1125,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "035.2.12",
        "namaRuangan": "Ruang Prof",
        "koordinat": null
      },
      {
        "id": 1126,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 2,
        "ruangan": 13,
        "kodeRuangan": "035.2.13",
        "namaRuangan": "Prodi Pendidikan Ekonomi",
        "koordinat": null
      },
      {
        "id": 1127,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "035.3",
        "namaRuangan": "Tangga",
        "koordinat": null
      },
      {
        "id": 1128,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "035.3.01",
        "namaRuangan": "Aula Besar",
        "koordinat": null
      },
      {
        "id": 1129,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "035.3.02",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1130,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "035.3.03",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1131,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "035.3.04",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1132,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "035.3.05",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1133,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "035.3.06",
        "namaRuangan": "Aula Kecil",
        "koordinat": null
      },
      {
        "id": 1134,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "035.3.07",
        "namaRuangan": "Lab Multimedia dan Pasar Modal",
        "koordinat": null
      },
      {
        "id": 1135,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "035.3.08",
        "namaRuangan": "Ruang Ka Lab Bursa Efek",
        "koordinat": null
      },
      {
        "id": 1136,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "035.3.09",
        "namaRuangan": "Lab Perkantoran",
        "koordinat": null
      },
      {
        "id": 1137,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "035.3.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1138,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "035.3.11",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1139,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "035.3.12",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1140,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 13,
        "kodeRuangan": "035.3.13",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1141,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 14,
        "kodeRuangan": "035.3.14",
        "namaRuangan": "Ruang Arsip",
        "koordinat": null
      },
      {
        "id": 1142,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 15,
        "kodeRuangan": "035.3.15",
        "namaRuangan": "Ruang Kuliah S2",
        "koordinat": null
      },
      {
        "id": 1143,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 16,
        "kodeRuangan": "035.3.16",
        "namaRuangan": "Ruang Kuliah S2",
        "koordinat": null
      },
      {
        "id": 1144,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": 17,
        "kodeRuangan": "035.3.17",
        "namaRuangan": "Perpustakaan",
        "koordinat": null
      },
      {
        "id": 1145,
        "kodeGedung": "035",
        "namaGedung": "Gedung 35",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "035.3",
        "namaRuangan": "Counter",
        "koordinat": null
      }
    ]
  },
  "036": {
    "kodeGedung": "036",
    "namaGedung": "Gedung 36",
    "namaSingkat": "Gedung 36",
    "sheetName": "FEB",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 78,
    "koordinat": null,
    "ruangan": [
      {
        "id": 1146,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 25,
        "kodeRuangan": "036.1.25",
        "namaRuangan": "Ruang Kuliah S2",
        "koordinat": null
      },
      {
        "id": 1147,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "036.1.01",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1148,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "036.1.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1149,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "036.1.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1150,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "036.1.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1151,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "036.1.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1152,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "036.1.06",
        "namaRuangan": "Fotocopy",
        "koordinat": null
      },
      {
        "id": 1153,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "036.1.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1154,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "036.1.08",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1155,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "036.1.09",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1156,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "036.1.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1157,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "036.1.11",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1158,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "036.1.12",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1159,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "036.1.13",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1160,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "036.1.14",
        "namaRuangan": "Ruang Pantry",
        "koordinat": null
      },
      {
        "id": 1161,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 15,
        "kodeRuangan": "036.1.15",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1162,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 16,
        "kodeRuangan": "036.1.16",
        "namaRuangan": "Toilet Difabel",
        "koordinat": null
      },
      {
        "id": 1163,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 17,
        "kodeRuangan": "036.1.17",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1164,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 18,
        "kodeRuangan": "036.1.18",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1165,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 19,
        "kodeRuangan": "036.1.19",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1166,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 20,
        "kodeRuangan": "036.1.20",
        "namaRuangan": "Tempat Wudhu",
        "koordinat": null
      },
      {
        "id": 1167,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 21,
        "kodeRuangan": "036.1.21",
        "namaRuangan": "Mushola Ikhwan",
        "koordinat": null
      },
      {
        "id": 1168,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 22,
        "kodeRuangan": "036.1.22",
        "namaRuangan": "Wudhu Akhwat",
        "koordinat": null
      },
      {
        "id": 1169,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 23,
        "kodeRuangan": "036.1.23",
        "namaRuangan": "Mushola Akhwat",
        "koordinat": null
      },
      {
        "id": 1170,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 1,
        "ruangan": 24,
        "kodeRuangan": "036.1.24",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1171,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "036.2.01",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1172,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "036.2.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1173,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "036.2.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1174,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "036.2.04",
        "namaRuangan": "Lab Komputer Akutansi",
        "koordinat": null
      },
      {
        "id": 1175,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "036.2.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1176,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "036.2.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1177,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "036.2.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1178,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": null,
        "kodeRuangan": "036.2",
        "namaRuangan": "Tangga Sebelah Tenggara",
        "koordinat": null
      },
      {
        "id": 1179,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "036.2.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1180,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "036.2.08",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1181,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "036.2.09",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1182,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": null,
        "kodeRuangan": "036.2",
        "namaRuangan": "Hall Lantai II",
        "koordinat": null
      },
      {
        "id": 1183,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "036.2.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1184,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "036.2.11",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1185,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 13,
        "kodeRuangan": "036.2.13",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1186,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 14,
        "kodeRuangan": "036.2.14",
        "namaRuangan": "Janitor",
        "koordinat": null
      },
      {
        "id": 1187,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 15,
        "kodeRuangan": "036.2.15",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1188,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 16,
        "kodeRuangan": "036.2.16",
        "namaRuangan": "Lab Komputer Ekonomi",
        "koordinat": null
      },
      {
        "id": 1189,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 17,
        "kodeRuangan": "036.2.17",
        "namaRuangan": "Lab Komputer Bisnis",
        "koordinat": null
      },
      {
        "id": 1190,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 18,
        "kodeRuangan": "036.2.18",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1191,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 19,
        "kodeRuangan": "036.2.19",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1192,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 2,
        "ruangan": 20,
        "kodeRuangan": "036.2.20",
        "namaRuangan": "Ruang Sidang",
        "koordinat": null
      },
      {
        "id": 1193,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "036.3.01",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1194,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "036.3.02",
        "namaRuangan": "Lab Micro",
        "koordinat": null
      },
      {
        "id": 1195,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "036.3.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1196,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "036.3.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1197,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "036.3.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1198,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "036.3.06",
        "namaRuangan": "Ruang Seminar",
        "koordinat": null
      },
      {
        "id": 1199,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "036.3.07",
        "namaRuangan": "Ruang Seminar",
        "koordinat": null
      },
      {
        "id": 1200,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "036.3.08",
        "namaRuangan": "Ruang Seminar",
        "koordinat": null
      },
      {
        "id": 1201,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "036.3",
        "namaRuangan": "Tangga Sebelah Tenggara",
        "koordinat": null
      },
      {
        "id": 1202,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "036.3.09",
        "namaRuangan": "Ruang Seminar",
        "koordinat": null
      },
      {
        "id": 1203,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "036.3.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1204,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "036.3.11",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1205,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "036.3",
        "namaRuangan": "Hall",
        "koordinat": null
      },
      {
        "id": 1206,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "036.3.12",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1207,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 13,
        "kodeRuangan": "036.3.13",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1208,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 14,
        "kodeRuangan": "036.3.14",
        "namaRuangan": "Ruang Server",
        "koordinat": null
      },
      {
        "id": 1209,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 15,
        "kodeRuangan": "036.3.15",
        "namaRuangan": "Ruang Maintenance",
        "koordinat": null
      },
      {
        "id": 1210,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 16,
        "kodeRuangan": "036.3.16",
        "namaRuangan": "Ruang Maintenance",
        "koordinat": null
      },
      {
        "id": 1211,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 17,
        "kodeRuangan": "036.3.17",
        "namaRuangan": "Ruang Kontrol",
        "koordinat": null
      },
      {
        "id": 1212,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 18,
        "kodeRuangan": "036.3.18",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1213,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 19,
        "kodeRuangan": "036.3.19",
        "namaRuangan": "Ruang Janitor",
        "koordinat": null
      },
      {
        "id": 1214,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 20,
        "kodeRuangan": "036.3.20",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1215,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 21,
        "kodeRuangan": "036.3.21",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1216,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 22,
        "kodeRuangan": "036.3.22",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1217,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 23,
        "kodeRuangan": "036.3.23",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1218,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 24,
        "kodeRuangan": "036.3.24",
        "namaRuangan": "Ruang Ka. Lab",
        "koordinat": null
      },
      {
        "id": 1219,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 25,
        "kodeRuangan": "036.3.25",
        "namaRuangan": "Ruang Ka. Lab",
        "koordinat": null
      },
      {
        "id": 1220,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 26,
        "kodeRuangan": "036.3.26",
        "namaRuangan": "Ruang Ka. Lab",
        "koordinat": null
      },
      {
        "id": 1221,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 27,
        "kodeRuangan": "036.3.27",
        "namaRuangan": "Ruang Ka. Lab",
        "koordinat": null
      },
      {
        "id": 1222,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 28,
        "kodeRuangan": "036.3.28",
        "namaRuangan": "Ruang Ka. Lab",
        "koordinat": null
      },
      {
        "id": 1223,
        "kodeGedung": "036",
        "namaGedung": "Gedung 36",
        "lantai": 3,
        "ruangan": 29,
        "kodeRuangan": "036.3.29",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      }
    ]
  },
  "037": {
    "kodeGedung": "037",
    "namaGedung": "Gedung 37",
    "namaSingkat": "Gedung 37",
    "sheetName": "FIP",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 28,
    "koordinat": null,
    "ruangan": [
      {
        "id": 1224,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 1,
        "ruangan": null,
        "kodeRuangan": "037.1",
        "namaRuangan": "Selasar",
        "koordinat": null
      },
      {
        "id": 1225,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 1,
        "ruangan": null,
        "kodeRuangan": "037.1",
        "namaRuangan": "Tangga",
        "koordinat": null
      },
      {
        "id": 1226,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "037.1.01",
        "namaRuangan": "Kantor Administrasi",
        "koordinat": null
      },
      {
        "id": 1227,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "037.1.03",
        "namaRuangan": "Mushola",
        "koordinat": null
      },
      {
        "id": 1228,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "037.1.04",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1229,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "037.1.05",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1230,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "037.1.06",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1231,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": null,
        "kodeRuangan": "037.2",
        "namaRuangan": "Selasar",
        "koordinat": null
      },
      {
        "id": 1232,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": null,
        "kodeRuangan": "037.2",
        "namaRuangan": "Tangga",
        "koordinat": null
      },
      {
        "id": 1233,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "037.2.01",
        "namaRuangan": "Ruang Guru Besar",
        "koordinat": null
      },
      {
        "id": 1234,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "037.2.02",
        "namaRuangan": "Toilet WD II",
        "koordinat": null
      },
      {
        "id": 1235,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": "03.01",
        "kodeRuangan": "037.2.03.01",
        "namaRuangan": "Kantor Dekan",
        "koordinat": null
      },
      {
        "id": 1236,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "037.2.04",
        "namaRuangan": "Ruang Sidang",
        "koordinat": null
      },
      {
        "id": 1237,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "037.2.05",
        "namaRuangan": "Ruang Lab Komputer",
        "koordinat": null
      },
      {
        "id": 1238,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "037.2.06",
        "namaRuangan": "Toilet WD I dan WD III",
        "koordinat": null
      },
      {
        "id": 1239,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "037.2.07",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1240,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "037.2.08",
        "namaRuangan": "Toilet",
        "koordinat": null
      },
      {
        "id": 1241,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": "08.1",
        "kodeRuangan": "037.2.08.1",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1242,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": "08.2",
        "kodeRuangan": "037.2.08.2",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1243,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "037.2.09",
        "namaRuangan": "Kantor WD III",
        "koordinat": null
      },
      {
        "id": 1244,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "037.2.10",
        "namaRuangan": "Kantor WD I",
        "koordinat": null
      },
      {
        "id": 1245,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "037.2.11",
        "namaRuangan": "Kantor WD II",
        "koordinat": null
      },
      {
        "id": 1246,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "037.2.12",
        "namaRuangan": "Kantor PHK PGSD",
        "koordinat": null
      },
      {
        "id": 1247,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "037.3.01",
        "namaRuangan": "Toilet Wanita (Barat)",
        "koordinat": null
      },
      {
        "id": 1248,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "037.3.02",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1249,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "037.3.03",
        "namaRuangan": "Toilet Pria (Barat)",
        "koordinat": null
      },
      {
        "id": 1250,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "037.3.04",
        "namaRuangan": "Aula",
        "koordinat": null
      },
      {
        "id": 1251,
        "kodeGedung": "037",
        "namaGedung": "Gedung 37",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "037.3.05",
        "namaRuangan": "Ruang Gugus Penjamin Mutu",
        "koordinat": null
      }
    ]
  },
  "038": {
    "kodeGedung": "038",
    "namaGedung": "Gedung 38",
    "namaSingkat": "Gedung 38",
    "sheetName": "FIP",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 51,
    "koordinat": null,
    "ruangan": [
      {
        "id": 1252,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "038.1.01",
        "namaRuangan": "Pantry",
        "koordinat": null
      },
      {
        "id": 1253,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "038.1.02",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1254,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "038.1.03",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1255,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "038.1.04",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1256,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "038.1.05",
        "namaRuangan": "Ruang Sidang S2/S3",
        "koordinat": null
      },
      {
        "id": 1257,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "038.1.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1258,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "038.1.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1259,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "038.1.08",
        "namaRuangan": "Ruang Admin PGSD",
        "koordinat": null
      },
      {
        "id": 1260,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "038.1.09",
        "namaRuangan": "Prodi S2/S3",
        "koordinat": null
      },
      {
        "id": 1261,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "038.1.10",
        "namaRuangan": "Ruang Kajur Sekjur PGSD",
        "koordinat": null
      },
      {
        "id": 1262,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "038.1.11",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 1263,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "038.1.12",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1264,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "038.1.13",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1265,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "038.1.14",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1266,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 15,
        "kodeRuangan": "038.1.15",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1267,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 1,
        "ruangan": 16,
        "kodeRuangan": "038.1.16",
        "namaRuangan": "Ruang Mesin Air",
        "koordinat": null
      },
      {
        "id": 1268,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "038.2.01",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1269,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "038.2.02",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1270,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "038.2.03",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1271,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "038.2.04",
        "namaRuangan": "Ruang Dosen Penmas",
        "koordinat": null
      },
      {
        "id": 1272,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "038.2.05",
        "namaRuangan": "Ruang Kajur PLS",
        "koordinat": null
      },
      {
        "id": 1273,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "038.2.06",
        "namaRuangan": "Ruang Ka. Prodi PAUD",
        "koordinat": null
      },
      {
        "id": 1274,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "038.2.07",
        "namaRuangan": "Ruang Dosen BK",
        "koordinat": null
      },
      {
        "id": 1275,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "038.2.08",
        "namaRuangan": "Ruang Kajur BK",
        "koordinat": null
      },
      {
        "id": 1276,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "038.2.09",
        "namaRuangan": "Ruang Sekjur BK",
        "koordinat": null
      },
      {
        "id": 1277,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 13,
        "kodeRuangan": "038.2.13",
        "namaRuangan": "Ruang Lab BK Instrumentasi",
        "koordinat": null
      },
      {
        "id": 1278,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 14,
        "kodeRuangan": "038.2.14",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1279,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 15,
        "kodeRuangan": "038.2.15",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1280,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "038.2.12",
        "namaRuangan": "Ruang Lab BK Konseling Kelompok",
        "koordinat": null
      },
      {
        "id": 1281,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 16,
        "kodeRuangan": "038.2.16",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1282,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 17,
        "kodeRuangan": "038.2.17",
        "namaRuangan": "Ruang Tata Usaha BK",
        "koordinat": null
      },
      {
        "id": 1283,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "038.2.11",
        "namaRuangan": "Ruang Kontrol Lab/Operator",
        "koordinat": null
      },
      {
        "id": 1284,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "038.2.10",
        "namaRuangan": "Ruang Lab BK Konseling Individual",
        "koordinat": null
      },
      {
        "id": 1285,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 18,
        "kodeRuangan": "038.2.18",
        "namaRuangan": "Ruang Dosen PAUD",
        "koordinat": null
      },
      {
        "id": 1286,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 19,
        "kodeRuangan": "038.2.19",
        "namaRuangan": "Ruang Tata Usaha Penmas",
        "koordinat": null
      },
      {
        "id": 1287,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 2,
        "ruangan": 20,
        "kodeRuangan": "038.2.20",
        "namaRuangan": "Ruang Sekjur Penmas",
        "koordinat": null
      },
      {
        "id": 1288,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "038.3",
        "namaRuangan": "Selasar",
        "koordinat": null
      },
      {
        "id": 1289,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "038.3.01",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1290,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "038.3.02",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1291,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "038.3.03",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1292,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "038.3.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1293,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "038.3.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1294,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "038.3.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1295,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "038.3.07",
        "namaRuangan": "Kantor Zona Integritas",
        "koordinat": null
      },
      {
        "id": 1296,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "038.3.08",
        "namaRuangan": "Ruang Kuliah Micro Teaching",
        "koordinat": null
      },
      {
        "id": 1297,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "038.3.09",
        "namaRuangan": "Ruang Kuliah Micro Teaching",
        "koordinat": null
      },
      {
        "id": 1298,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "038.3.10",
        "namaRuangan": "Ruang Lab. Penmas",
        "koordinat": null
      },
      {
        "id": 1299,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "038.3.11",
        "namaRuangan": "Ruang Klasikal BK",
        "koordinat": null
      },
      {
        "id": 1300,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "038.3.12",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1301,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 13,
        "kodeRuangan": "038.3.13",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1302,
        "kodeGedung": "038",
        "namaGedung": "Gedung 38",
        "lantai": 3,
        "ruangan": 14,
        "kodeRuangan": "038.3.14",
        "namaRuangan": "Gudang",
        "koordinat": null
      }
    ]
  },
  "039": {
    "kodeGedung": "039",
    "namaGedung": "Gedung 39",
    "namaSingkat": "Gedung 39",
    "sheetName": "FIP",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 37,
    "koordinat": null,
    "ruangan": [
      {
        "id": 1303,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "039.1.01",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1304,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "039.1.02",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1305,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "039.1.03",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1306,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "039.1.04",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1307,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "039.1.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1308,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "039.1.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1309,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "039.1.07",
        "namaRuangan": "Ruang Perpustakaan",
        "koordinat": null
      },
      {
        "id": 1310,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "039.1.08",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 1311,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "039.1.09",
        "namaRuangan": "Lab Daycare/Sanggar Anak Bangsa",
        "koordinat": null
      },
      {
        "id": 1312,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": null,
        "kodeRuangan": "039.1",
        "namaRuangan": "Teras",
        "koordinat": null
      },
      {
        "id": 1313,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "039.1.10",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1314,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "039.1.11",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1315,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 1,
        "ruangan": null,
        "kodeRuangan": "039.1",
        "namaRuangan": "Tangga",
        "koordinat": null
      },
      {
        "id": 1316,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "039.2.11",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1317,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "039.2.10",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1318,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 2,
        "ruangan": null,
        "kodeRuangan": "039.2",
        "namaRuangan": "Teras",
        "koordinat": null
      },
      {
        "id": 1319,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "039.2.08",
        "namaRuangan": "Ruang Lab Komputer",
        "koordinat": null
      },
      {
        "id": 1320,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "039.2.07",
        "namaRuangan": "Ruang Lab PKN/IPS",
        "koordinat": null
      },
      {
        "id": 1321,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "039.2.06",
        "namaRuangan": "Ruang Lab IPA",
        "koordinat": null
      },
      {
        "id": 1322,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "039.2.05",
        "namaRuangan": "Ruang Lab Matematika",
        "koordinat": null
      },
      {
        "id": 1323,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "039.2.04",
        "namaRuangan": "Ruang Lab Seni Budaya",
        "koordinat": null
      },
      {
        "id": 1324,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "039.2.03",
        "namaRuangan": "Kamar Mandi Khusus Pegawai/Dosen",
        "koordinat": null
      },
      {
        "id": 1325,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "039.2.02",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1326,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 2,
        "ruangan": 1,
        "kodeRuangan": "039.2.01",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1327,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "039.3.01",
        "namaRuangan": "Gudang",
        "koordinat": null
      },
      {
        "id": 1328,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "039.3.02",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1329,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "039.3.03",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1330,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "039.3.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1331,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "039.3.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1332,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "039.3.06",
        "namaRuangan": "Ruang Micro Teaching",
        "koordinat": null
      },
      {
        "id": 1333,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "039.3.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1334,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "039.3.08",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1335,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "039.3.09",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1336,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": null,
        "kodeRuangan": "039.3",
        "namaRuangan": "Selasar",
        "koordinat": null
      },
      {
        "id": 1337,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "039.3.10",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1338,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "039.3.11",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      },
      {
        "id": 1339,
        "kodeGedung": "039",
        "namaGedung": "Gedung 39",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "039.3.12",
        "namaRuangan": "Gudang",
        "koordinat": null
      }
    ]
  },
  "076": {
    "kodeGedung": "076",
    "namaGedung": "Praktikum Teknik Mesin",
    "namaSingkat": "Praktikum Teknik Mesin",
    "sheetName": "FT",
    "totalLantai": 1,
    "daftarLantai": [
      1
    ],
    "totalRuangan": 14,
    "koordinat": null,
    "ruangan": [
      {
        "id": 1340,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "076.1.01",
        "namaRuangan": "Selasar",
        "koordinat": null
      },
      {
        "id": 1341,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "076.1.02",
        "namaRuangan": "Ruang Alat Produksi",
        "koordinat": null
      },
      {
        "id": 1342,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "076.1.03",
        "namaRuangan": "Ruang Alat Mesin",
        "koordinat": null
      },
      {
        "id": 1343,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "076.1.04",
        "namaRuangan": "Ruang Bahan Mesin",
        "koordinat": null
      },
      {
        "id": 1344,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "076.1.05",
        "namaRuangan": "Ruang Praktek Devisi Pabrikasi",
        "koordinat": null
      },
      {
        "id": 1345,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "076.1.06",
        "namaRuangan": "Ruang Praktek Devisi Permesinan",
        "koordinat": null
      },
      {
        "id": 1346,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "076.1.07",
        "namaRuangan": "Ruang Praktek Mahasiswa",
        "koordinat": null
      },
      {
        "id": 1347,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "076.1.08",
        "namaRuangan": "Ruang CNC",
        "koordinat": null
      },
      {
        "id": 1348,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "076.1.09",
        "namaRuangan": "Ruang Vokasi",
        "koordinat": null
      },
      {
        "id": 1349,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "076.1.10",
        "namaRuangan": "Ruang Laboratorium Kontrol Mesin Test",
        "koordinat": null
      },
      {
        "id": 1350,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": "10.1",
        "kodeRuangan": "076.1.10.1",
        "namaRuangan": "Ruang Alat",
        "koordinat": null
      },
      {
        "id": 1351,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "076.1.11",
        "namaRuangan": "Ruang Kepala Workshop",
        "koordinat": null
      },
      {
        "id": 1352,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "076.1.13",
        "namaRuangan": "Kamar Mandi",
        "koordinat": null
      },
      {
        "id": 1353,
        "kodeGedung": "076",
        "namaGedung": "Praktikum Teknik Mesin",
        "lantai": 1,
        "ruangan": 14,
        "kodeRuangan": "076.1.14",
        "namaRuangan": "Kamar Mandi (Dosen)",
        "koordinat": null
      }
    ]
  },
  "077": {
    "kodeGedung": "077",
    "namaGedung": "Gedung Elektro",
    "namaSingkat": "Elektro",
    "sheetName": "FT",
    "totalLantai": 3,
    "daftarLantai": [
      1,
      2,
      3
    ],
    "totalRuangan": 40,
    "koordinat": null,
    "ruangan": [
      {
        "id": 1354,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "077.1.02",
        "namaRuangan": "Ruang Kaprodi PTE",
        "koordinat": null
      },
      {
        "id": 1355,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "077.1.03",
        "namaRuangan": "Ruang Lab. Tenaga Instalasi Listrik",
        "koordinat": null
      },
      {
        "id": 1356,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "077.1.04",
        "namaRuangan": "Ruang Lab. Mekanotrika",
        "koordinat": null
      },
      {
        "id": 1357,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "077.1.05",
        "namaRuangan": "Ruang Dasar Pengukuran",
        "koordinat": null
      },
      {
        "id": 1358,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "077.1.06",
        "namaRuangan": "Ruang Lab. Bengkel",
        "koordinat": null
      },
      {
        "id": 1359,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "077.1.07",
        "namaRuangan": "Ruang Administrasi Perlengkapan",
        "koordinat": null
      },
      {
        "id": 1360,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "077.1.08",
        "namaRuangan": "Ruang Lab. Konservasi",
        "koordinat": null
      },
      {
        "id": 1361,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "077.1.09",
        "namaRuangan": "Ruang Kepala Workshop PTE",
        "koordinat": null
      },
      {
        "id": 1362,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "077.1.10",
        "namaRuangan": "Kamar Mandi Pria (Dosen)",
        "koordinat": null
      },
      {
        "id": 1363,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 1,
        "ruangan": 11,
        "kodeRuangan": "077.1.11",
        "namaRuangan": "Kamar Mandi Wanita (Dosen)",
        "koordinat": null
      },
      {
        "id": 1364,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 1,
        "ruangan": 12,
        "kodeRuangan": "077.1.12",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 1365,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 1,
        "ruangan": 13,
        "kodeRuangan": "077.1.13",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 1366,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 2,
        "kodeRuangan": "077.2.02",
        "namaRuangan": "Ruang Dosen",
        "koordinat": null
      },
      {
        "id": 1367,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 3,
        "kodeRuangan": "077.2.03",
        "namaRuangan": "Ruang Ketua Jurusan PTE",
        "koordinat": null
      },
      {
        "id": 1368,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 4,
        "kodeRuangan": "077.2.04",
        "namaRuangan": "Ruang Ka. Prodi TE",
        "koordinat": null
      },
      {
        "id": 1369,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 5,
        "kodeRuangan": "077.2.05",
        "namaRuangan": "Ruang Ka. Prodi PTIK",
        "koordinat": null
      },
      {
        "id": 1370,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 6,
        "kodeRuangan": "077.2.06",
        "namaRuangan": "Ruang Lab. Studio",
        "koordinat": null
      },
      {
        "id": 1371,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 7,
        "kodeRuangan": "077.2.07",
        "namaRuangan": "Ruang Printing",
        "koordinat": null
      },
      {
        "id": 1372,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 8,
        "kodeRuangan": "077.2.08",
        "namaRuangan": "Ruang Lab. Komputer A",
        "koordinat": null
      },
      {
        "id": 1373,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 9,
        "kodeRuangan": "077.2.09",
        "namaRuangan": "Ruang Lab. Digital",
        "koordinat": null
      },
      {
        "id": 1374,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 10,
        "kodeRuangan": "077.2.10",
        "namaRuangan": "Ruang Lab. Komputer B",
        "koordinat": null
      },
      {
        "id": 1375,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 11,
        "kodeRuangan": "077.2.11",
        "namaRuangan": "Ruang Lab. Micro Teaching",
        "koordinat": null
      },
      {
        "id": 1376,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 12,
        "kodeRuangan": "077.2.12",
        "namaRuangan": "Ruang Administrasi Jurusan PTE",
        "koordinat": null
      },
      {
        "id": 1377,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 13,
        "kodeRuangan": "077.2.13",
        "namaRuangan": "Kamar Mandi Pria",
        "koordinat": null
      },
      {
        "id": 1378,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 14,
        "kodeRuangan": "077.2.14",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 1379,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 2,
        "ruangan": 16,
        "kodeRuangan": "077.2.16",
        "namaRuangan": "Kamar Mandi Wanita",
        "koordinat": null
      },
      {
        "id": 1380,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 1,
        "kodeRuangan": "077.3.01",
        "namaRuangan": "Selasar",
        "koordinat": null
      },
      {
        "id": 1381,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 2,
        "kodeRuangan": "077.3.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1382,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 3,
        "kodeRuangan": "077.3.03",
        "namaRuangan": "Gedung Serbaguna",
        "koordinat": null
      },
      {
        "id": 1383,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 4,
        "kodeRuangan": "077.3.04",
        "namaRuangan": "Musholla",
        "koordinat": null
      },
      {
        "id": 1384,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 5,
        "kodeRuangan": "077.3.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1385,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 6,
        "kodeRuangan": "077.3.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1386,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 7,
        "kodeRuangan": "077.3.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1387,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 8,
        "kodeRuangan": "077.3.08",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1388,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 9,
        "kodeRuangan": "077.3.09",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1389,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 10,
        "kodeRuangan": "077.3.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1390,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 11,
        "kodeRuangan": "077.3.11",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1391,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 12,
        "kodeRuangan": "077.3.12",
        "namaRuangan": "Ruang Lab. PLTS",
        "koordinat": null
      },
      {
        "id": 1392,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 13,
        "kodeRuangan": "077.3.13",
        "namaRuangan": "Toilet Pria",
        "koordinat": null
      },
      {
        "id": 1393,
        "kodeGedung": "077",
        "namaGedung": "Gedung Elektro",
        "lantai": 3,
        "ruangan": 14,
        "kodeRuangan": "077.3.14",
        "namaRuangan": "Toilet Wanita",
        "koordinat": null
      }
    ]
  },
  "190": {
    "kodeGedung": "190",
    "namaGedung": "Gedung Kuliah Bersama H. Anif",
    "namaSingkat": "Kuliah Bersama H. Anif",
    "sheetName": "FIP",
    "totalLantai": 1,
    "daftarLantai": [
      1
    ],
    "totalRuangan": 10,
    "koordinat": null,
    "ruangan": [
      {
        "id": 1394,
        "kodeGedung": "190",
        "namaGedung": "Gedung Kuliah Bersama H. Anif",
        "lantai": 1,
        "ruangan": 1,
        "kodeRuangan": "190.1.01",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1395,
        "kodeGedung": "190",
        "namaGedung": "Gedung Kuliah Bersama H. Anif",
        "lantai": 1,
        "ruangan": 2,
        "kodeRuangan": "190.1.02",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1396,
        "kodeGedung": "190",
        "namaGedung": "Gedung Kuliah Bersama H. Anif",
        "lantai": 1,
        "ruangan": 3,
        "kodeRuangan": "190.1.03",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1397,
        "kodeGedung": "190",
        "namaGedung": "Gedung Kuliah Bersama H. Anif",
        "lantai": 1,
        "ruangan": 4,
        "kodeRuangan": "190.1.04",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1398,
        "kodeGedung": "190",
        "namaGedung": "Gedung Kuliah Bersama H. Anif",
        "lantai": 1,
        "ruangan": 5,
        "kodeRuangan": "190.1.05",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1399,
        "kodeGedung": "190",
        "namaGedung": "Gedung Kuliah Bersama H. Anif",
        "lantai": 1,
        "ruangan": 6,
        "kodeRuangan": "190.1.06",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1400,
        "kodeGedung": "190",
        "namaGedung": "Gedung Kuliah Bersama H. Anif",
        "lantai": 1,
        "ruangan": 7,
        "kodeRuangan": "190.1.07",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1401,
        "kodeGedung": "190",
        "namaGedung": "Gedung Kuliah Bersama H. Anif",
        "lantai": 1,
        "ruangan": 8,
        "kodeRuangan": "190.1.08",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1402,
        "kodeGedung": "190",
        "namaGedung": "Gedung Kuliah Bersama H. Anif",
        "lantai": 1,
        "ruangan": 9,
        "kodeRuangan": "190.1.09",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      },
      {
        "id": 1403,
        "kodeGedung": "190",
        "namaGedung": "Gedung Kuliah Bersama H. Anif",
        "lantai": 1,
        "ruangan": 10,
        "kodeRuangan": "190.1.10",
        "namaRuangan": "Ruang Kuliah",
        "koordinat": null
      }
    ]
  }
};

/**
 * Ambil daftar ruangan berdasarkan kode gedung
 * @param {string} kodeGedung - Contoh: '001', '002', dst.
 * @returns {Array} Array ruangan milik gedung tersebut
 */
export function getRuanganByGedung(kodeGedung) {
  const kode = String(kodeGedung).trim();
  return dataRuangan.filter(r => r.kodeGedung === kode);
}

/**
 * Ambil daftar ruangan berdasarkan kode gedung dan lantai
 * @param {string} kodeGedung - Contoh: '001', '002', dst.
 * @param {number|string} lantai - Nomor lantai
 * @returns {Array} Array ruangan pada lantai dan gedung tersebut
 */
export function getRuanganByLantai(kodeGedung, lantai) {
  const kode = String(kodeGedung).trim();
  const lt = Number(lantai);
  return dataRuangan.filter(r => r.kodeGedung === kode && r.lantai === lt);
}

/**
 * Ambil metadata satu gedung berdasarkan kode gedung
 * @param {string} kodeGedung - Contoh: '001', '002', dst.
 * @returns {Object|null} Objek informasi gedung
 */
export function getGedungByKode(kodeGedung) {
  const kode = String(kodeGedung).trim();
  return daftarGedung.find(g => g.kodeGedung === kode) || null;
}

/**
 * Cari ruangan berdasarkan kata kunci (nama ruangan atau kode ruangan)
 * @param {string} keyword - Kata kunci pencarian
 * @returns {Array} Array ruangan yang cocok
 */
export function cariRuangan(keyword) {
  if (!keyword) return [];
  const q = String(keyword).toLowerCase().trim();
  return dataRuangan.filter(r =>
    r.namaRuangan.toLowerCase().includes(q) ||
    r.kodeRuangan.toLowerCase().includes(q) ||
    r.namaGedung.toLowerCase().includes(q)
  );
}

// Browser Window Global Compatibility
if (typeof window !== 'undefined') {
  window.dataRuangan = dataRuangan;
  window.daftarGedung = daftarGedung;
  window.dataGedung = dataGedung;
  window.getRuanganByGedung = getRuanganByGedung;
  window.getRuanganByLantai = getRuanganByLantai;
  window.getGedungByKode = getGedungByKode;
  window.cariRuangan = cariRuangan;
}

// CommonJS compatibility (Node.js)
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = {
    dataRuangan,
    daftarGedung,
    dataGedung,
    getRuanganByGedung,
    getRuanganByLantai,
    getGedungByKode,
    cariRuangan,
    default: dataRuangan
  };
}

// Default export untuk ES Module
export default dataRuangan;
