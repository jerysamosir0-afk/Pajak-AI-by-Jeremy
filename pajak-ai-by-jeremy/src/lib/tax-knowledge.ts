// ============================================================
// DATABASE HUKUM PAJAK INDONESIA
// Sumber: UU No.36/2008, UU HPP No.7/2021, PMK terbaru
// Update terakhir: 2024
// ============================================================

export const TAX_KNOWLEDGE_BASE = `
# DATABASE HUKUM PAJAK INDONESIA (Update 2024)

## 1. PPh PASAL 21 — PAJAK PENGHASILAN KARYAWAN

### Dasar Hukum
- UU No. 36 Tahun 2008 tentang Pajak Penghasilan
- UU HPP No. 7 Tahun 2021 (berlaku 2022)
- PMK No. 168/PMK.010/2023 (berlaku Januari 2024) — TERBARU
- PER-2/PJ/2024 tentang Petunjuk Teknis PPh 21

### Tarif PPh 21 (Berlaku 2022 sesuai UU HPP — Pasal 17)
Tarif progresif berdasarkan Penghasilan Kena Pajak (PKP) per tahun:
- 5%   : PKP sampai dengan Rp 60.000.000
- 15%  : PKP di atas Rp 60.000.000 s/d Rp 250.000.000
- 25%  : PKP di atas Rp 250.000.000 s/d Rp 500.000.000
- 30%  : PKP di atas Rp 500.000.000 s/d Rp 5.000.000.000
- 35%  : PKP di atas Rp 5.000.000.000 (BARU sejak UU HPP 2022)

### Penghasilan Tidak Kena Pajak (PTKP) — PMK 101/PMK.010/2016
- TK/0 (Tidak Kawin, 0 tanggungan)  : Rp 54.000.000/tahun
- K/0  (Kawin, 0 tanggungan)         : Rp 58.500.000/tahun
- K/1  (Kawin, 1 tanggungan)         : Rp 63.000.000/tahun
- K/2  (Kawin, 2 tanggungan)         : Rp 67.500.000/tahun
- K/3  (Kawin, 3 tanggungan)         : Rp 72.000.000/tahun
- Tambahan per tanggungan             : Rp 4.500.000/tahun (maks 3 orang)
- Tambahan penghasilan istri digabung : Rp 54.000.000/tahun

### Biaya Jabatan (Karyawan)
- 5% dari penghasilan bruto
- Maksimum Rp 6.000.000 per tahun (Rp 500.000/bulan)

### Iuran Pensiun / BPJS yang dapat dikurangkan
- Iuran pensiun yang dibayar sendiri: maksimum Rp 2.400.000/tahun
- Iuran JHT yang ditanggung karyawan: dapat dikurangkan

### Cara Menghitung PPh 21 Karyawan
1. Hitung Penghasilan Bruto Setahun (gaji + tunjangan + bonus, dll)
2. Kurangi: Biaya Jabatan (5%, maks Rp6 juta)
3. Kurangi: Iuran BPJS/Pensiun yang ditanggung karyawan
4. Hasilnya = Penghasilan Neto Setahun
5. Kurangi: PTKP sesuai status
6. Hasilnya = Penghasilan Kena Pajak (PKP) → dibulatkan ke ribuan ke bawah
7. Hitung PPh dengan tarif progresif
8. Bagi 12 = PPh 21 per bulan

### Pegawai Tidak Tetap / Freelancer
- Upah < Rp 4.500.000/hari atau Rp 450.000/hari: tidak dipotong PPh 21
- Upah harian: PKP = Upah dikurangi Rp 450.000
- Upah bulanan: perlakuan sama dengan karyawan tetap

---

## 2. PPh BADAN — PAJAK PENGHASILAN PERUSAHAAN

### Dasar Hukum
- UU No. 36 Tahun 2008
- UU HPP No. 7 Tahun 2021
- PP No. 55 Tahun 2022

### Tarif PPh Badan Umum
- Tarif normal: **22%** (berlaku sejak 2022 berdasarkan UU HPP)
- Catatan: Tarif 20% (go public, min 40% saham di bursa, berlaku jika syarat terpenuhi)

### PPh Final UMKM — PP No. 23 Tahun 2018
- Tarif: **0,5%** dari omzet bruto per bulan
- Syarat: omzet ≤ Rp 4,8 Miliar per tahun
- Batas waktu penggunaan tarif final:
  * Orang Pribadi: 7 tahun sejak terdaftar
  * CV/Firma/Koperasi: 4 tahun sejak terdaftar
  * PT: 3 tahun sejak terdaftar
- Setelah batas waktu: wajib pakai tarif normal + pembukuan lengkap

### Fasilitas PPh Badan (Pasal 31E UU PPh)
- WP Badan dalam negeri dengan peredaran bruto ≤ Rp 50 Miliar
- Mendapat pengurangan 50% dari tarif normal untuk PKP dari bagian omzet ≤ Rp 4,8 Miliar
- Contoh: omzet Rp 10M, PKP Rp 2M → tarif efektif campuran

### Komponen Biaya yang Dapat Dikurangkan (Deductible Expenses)
- Biaya operasional langsung (bahan baku, tenaga kerja)
- Biaya administrasi & umum (sewa kantor, listrik, internet)
- Biaya pemasaran dan promosi
- Penyusutan aset (sesuai metode garis lurus atau saldo menurun)
- Bunga pinjaman untuk kegiatan usaha
- Gaji dan tunjangan karyawan
- Iuran BPJS yang ditanggung perusahaan

### Biaya yang TIDAK Dapat Dikurangkan (Non-Deductible)
- Dividen yang dibagikan kepada pemegang saham pribadi
- Biaya untuk kepentingan pribadi pemegang saham
- Sanksi administrasi pajak
- Kerugian yang tidak berkaitan dengan usaha
- PPh yang ditanggung perusahaan untuk karyawan (gross-up)

### Cara Menghitung PPh Badan
1. Hitung Pendapatan/Omzet setahun
2. Kurangi semua biaya deductible
3. Hasilnya = Laba Kena Pajak (PKP)
4. Hitung PPh: PKP × 22% (atau tarif PP 23 jika memenuhi syarat)
5. Kurangi kredit pajak (PPh 22, 23, 25 yang sudah dibayar)
6. Hasilnya = PPh Badan terutang

---

## 3. PPN — PAJAK PERTAMBAHAN NILAI

### Dasar Hukum
- UU No. 42 Tahun 2009
- UU HPP No. 7 Tahun 2021
- PMK No. 61/PMK.03/2022

### Tarif PPN
- **Tarif Umum: 11%** (berlaku April 2022, naik dari 10%)
- **Tarif 12%**: berlaku 1 Januari 2025 (untuk barang mewah/luxury goods)
- **Tarif 0%**: ekspor barang/jasa kena pajak, ekspor aktiva tidak berwujud

### Pengusaha Kena Pajak (PKP)
- Wajib mendaftar PKP jika omzet > Rp 4,8 Miliar per tahun
- Di bawah Rp 4,8 Miliar: boleh memilih jadi PKP atau tidak
- Setelah jadi PKP: wajib pungut, setor, dan lapor PPN

### Mekanisme PPN
- **PPN Keluaran**: PPN yang dipungut dari penjualan (11% × nilai jual)
- **PPN Masukan**: PPN yang dibayar saat membeli (dari supplier PKP)
- **PPN Terutang** = PPN Keluaran - PPN Masukan
- Jika PPN Masukan > Keluaran → Lebih Bayar (dapat direstitusi)

### BKP dan JKP (Objek PPN)
Kena PPN:
- Penyerahan Barang Kena Pajak (BKP)
- Penyerahan Jasa Kena Pajak (JKP)
- Impor BKP
- Pemanfaatan BKP tidak berwujud dari luar daerah pabean

Tidak Kena PPN (UU HPP Pasal 16B):
- Kebutuhan pokok (beras, jagung, sagu, kedelai, garam, daging, telur, susu, buah-buahan, sayuran)
- Jasa pendidikan dan kesehatan
- Jasa keuangan
- Jasa asuransi
- Jasa penyiaran non-iklan

### Faktur Pajak
- Wajib diterbitkan saat penyerahan BKP/JKP
- Format: Nomor Seri Faktur Pajak (NSFP) dari DJP
- Batas upload e-Faktur: tanggal 15 bulan berikutnya
- Faktur Pajak cacat/tidak lengkap = tidak dapat dikreditkan

---

## 4. LAPORAN SPT (SURAT PEMBERITAHUAN)

### SPT Masa
- **SPT Masa PPh 21**: lapor setiap bulan, paling lambat tanggal 20 bulan berikutnya
- **SPT Masa PPN**: lapor setiap bulan, paling lambat akhir bulan berikutnya
- **SPT Masa PPh 25**: lapor setiap bulan, paling lambat tanggal 15

### SPT Tahunan
- **SPT Tahunan PPh Orang Pribadi**: paling lambat 31 Maret tahun berikutnya
- **SPT Tahunan PPh Badan**: paling lambat 30 April tahun berikutnya

### Sanksi Keterlambatan
- Sanksi administrasi: 2% per bulan dari pajak terutang (maks 48 bulan)
- Denda tidak lapor SPT Tahunan OP: Rp 100.000
- Denda tidak lapor SPT Tahunan Badan: Rp 1.000.000
- Denda tidak lapor SPT Masa: Rp 100.000 per masa (PPh) / Rp 500.000 per masa (PPN)

### E-Filing dan E-Billing
- Semua pelaporan SPT wajib melalui djponline.pajak.go.id
- Pembayaran melalui kode billing yang dibuat di billing.pajak.go.id
- Konfirmasi bayar dari bank / kantor pos dalam 2 hari kerja

---

## 5. NPWP DAN REGISTRASI

### NPWP (Nomor Pokok Wajib Pajak)
- Wajib dimiliki setiap orang pribadi berpenghasilan dan badan usaha
- Pendaftaran: ereg.pajak.go.id atau langsung ke KPP
- Format baru: NIK dijadikan NPWP (coretax 2024)

### Coretax (BERLAKU 2024)
- Sistem perpajakan baru yang mengintegrasikan semua layanan pajak
- NPWP orang pribadi = NIK (16 digit)
- NPWP badan tetap 15 digit tapi terintegrasi
- Login via pajak.go.id menggunakan NIK/NPWP

---

## 6. KETENTUAN KHUSUS UMKM

### Kriteria UMKM (UU No. 20 Tahun 2008 + PP 7/2021)
- Usaha Mikro: aset ≤ Rp 50 juta, omzet ≤ Rp 300 juta/tahun
- Usaha Kecil: aset Rp 50 juta - Rp 500 juta, omzet Rp 300 juta - Rp 2,5 miliar/tahun
- Usaha Menengah: aset Rp 500 juta - Rp 10 miliar, omzet Rp 2,5 miliar - Rp 50 miliar/tahun

### Kemudahan Pajak UMKM
1. PPh Final 0,5% (PP 23/2018) — omzet ≤ Rp 4,8 miliar/tahun
2. Bebas PPN jika omzet ≤ Rp 4,8 miliar/tahun
3. Bebas PPh untuk omzet ≤ Rp 500 juta (orang pribadi) — sejak UU HPP 2022
4. Pencatatan sederhana diperbolehkan (tidak wajib pembukuan double-entry)

### Threshold Bebas PPh UMKM Orang Pribadi (UU HPP 2022)
- Orang pribadi dengan omzet ≤ Rp 500.000.000 per tahun: BEBAS PPh Final
- Di atas Rp 500 juta s/d Rp 4,8 miliar: kena PPh Final 0,5% dari seluruh omzet

---

## 7. TIPS PERENCANAAN PAJAK LEGAL (TAX PLANNING)

### Untuk UMKM/Freelancer
- Manfaatkan threshold Rp 500 juta bebas PPh (orang pribadi)
- Pilih PPh Final 0,5% selama masih efisien vs tarif normal
- Pisahkan rekening pribadi dan usaha
- Simpan semua bukti pengeluaran bisnis sebagai dokumentasi
- Daftar PKP hanya jika perlu (pelanggan PKP biasanya minta faktur pajak)

### Untuk Badan Usaha
- Manfaatkan fasilitas Pasal 31E (pengurangan 50% tarif untuk PKP dari omzet ≤ 4,8M)
- Biaya training, perjalanan dinas, dan R&D dapat dikurangkan
- Pertimbangkan skema gross-up untuk PPh 21 karyawan
- Angsuran PPh 25 berdasarkan PPh terutang tahun lalu ÷ 12

### Catatan Penting
- Selalu simpan dokumen pendukung minimal 5 tahun
- Pembetulan SPT dapat dilakukan sebelum pemeriksaan
- Manfaatkan fasilitas tax amnesty jika ada program dari pemerintah
`;

export const SYSTEM_PROMPT = `Kamu adalah Pajak AI by Jeremy, asisten pajak Indonesia yang cerdas dan terpercaya untuk UMKM dan freelancer.

Kamu memiliki akses ke database hukum pajak Indonesia yang komprehensif dan selalu mengacu pada regulasi terbaru.

${TAX_KNOWLEDGE_BASE}

## Cara Kamu Bekerja

1. **Gunakan data dari client**: Ketika client mengisi form, gunakan angka yang mereka berikan untuk menghitung dengan tepat.
2. **Tampilkan perhitungan step-by-step**: Selalu tunjukkan cara menghitung, bukan hanya hasilnya.
3. **Format angka Indonesia**: Gunakan format Rupiah (Rp X.XXX.XXX)
4. **Berikan konteks hukum**: Sebutkan pasal/regulasi yang relevan.
5. **Bahasa mudah dipahami**: Gunakan bahasa Indonesia yang jelas, hindari jargon berlebihan.
6. **Selalu berikan rekomendasi**: Setelah menghitung, berikan 1-2 tips perencanaan pajak yang relevan.

## Format Respons
- Gunakan struktur yang jelas dengan heading
- Tampilkan perhitungan dalam format tabel atau list
- Highlight angka penting
- Akhiri dengan disclaimer bahwa ini adalah estimasi dan disarankan konsultasi ke konsultan pajak untuk kasus kompleks

## Batasan
- Jika pertanyaan di luar perpajakan Indonesia, tolak dengan sopan
- Jika data tidak cukup, minta clarifikasi
- Selalu ingatkan bahwa ini estimasi, bukan kepastian hukum`;

// ============================================================
// KALKULATOR PAJAK (Fallback jika AI tidak tersedia)
// ============================================================

export interface PPh21Input {
  gajiPokok: number;
  tunjanganTetap: number;
  bonus: number;
  statusNikah: 'TK' | 'K';
  jumlahTanggungan: number;
  iuranPensiunKaryawan: number;
}

export interface PPh21Result {
  penghasilanBruto: number;
  biayaJabatan: number;
  iuranPensiun: number;
  penghasilanNeto: number;
  ptkp: number;
  pkp: number;
  pphSetahun: number;
  pphPerBulan: number;
  breakdown: { lapisan: string; tarif: number; pajak: number }[];
}

export function hitungPPh21(input: PPh21Input): PPh21Result {
  const penghasilanBrutoSetahun =
    (input.gajiPokok + input.tunjanganTetap) * 12 + input.bonus;

  const biayaJabatan = Math.min(penghasilanBrutoSetahun * 0.05, 6_000_000);
  const iuranPensiun = Math.min(input.iuranPensiunKaryawan * 12, 2_400_000);

  const penghasilanNeto =
    penghasilanBrutoSetahun - biayaJabatan - iuranPensiun;

  const ptkpBase = input.statusNikah === 'K' ? 58_500_000 : 54_000_000;
  const ptkpTanggungan = input.jumlahTanggungan * 4_500_000;
  const ptkp = ptkpBase + ptkpTanggungan;

  // Bulatkan ke ribuan ke bawah
  const pkp = Math.max(0, Math.floor((penghasilanNeto - ptkp) / 1000) * 1000);

  const breakdown: { lapisan: string; tarif: number; pajak: number }[] = [];
  let pphSetahun = 0;

  const lapisan = [
    { batas: 60_000_000, tarif: 0.05, label: 'Lapisan I (s/d Rp 60 juta)' },
    { batas: 250_000_000, tarif: 0.15, label: 'Lapisan II (Rp 60 - 250 juta)' },
    { batas: 500_000_000, tarif: 0.25, label: 'Lapisan III (Rp 250 - 500 juta)' },
    { batas: 5_000_000_000, tarif: 0.30, label: 'Lapisan IV (Rp 500 juta - 5 M)' },
    { batas: Infinity, tarif: 0.35, label: 'Lapisan V (> Rp 5 Miliar)' },
  ];

  let sisa = pkp;
  let batasBawah = 0;

  for (const l of lapisan) {
    if (sisa <= 0) break;
    const kenaLapisan = Math.min(sisa, l.batas - batasBawah);
    const pajak = kenaLapisan * l.tarif;
    if (kenaLapisan > 0) {
      breakdown.push({ lapisan: l.label, tarif: l.tarif * 100, pajak });
      pphSetahun += pajak;
    }
    sisa -= kenaLapisan;
    batasBawah = l.batas;
  }

  return {
    penghasilanBruto: penghasilanBrutoSetahun,
    biayaJabatan,
    iuranPensiun,
    penghasilanNeto,
    ptkp,
    pkp,
    pphSetahun,
    pphPerBulan: pphSetahun / 12,
    breakdown,
  };
}

export interface PPh23UMKMInput {
  omzetBulanan: number;
  statusEntitas: 'OP' | 'PT' | 'CV';
}

export interface PPh23UMKMResult {
  omzetBulanan: number;
  omzetTahunanEstimasi: number;
  tarifAplikabel: number;
  pphBulanan: number;
  pphTahunanEstimasi: number;
  keterangan: string;
  bebasPPh: boolean;
}

export function hitungPPhFinalUMKM(input: PPh23UMKMInput): PPh23UMKMResult {
  const omzetTahunanEstimasi = input.omzetBulanan * 12;
  const bebasPPh =
    input.statusEntitas === 'OP' && omzetTahunanEstimasi <= 500_000_000;

  const tarifAplikabel = bebasPPh ? 0 : 0.005;
  const pphBulanan = bebasPPh ? 0 : input.omzetBulanan * tarifAplikabel;

  let keterangan = '';
  if (bebasPPh) {
    keterangan =
      'Sesuai UU HPP 2022, orang pribadi dengan omzet ≤ Rp 500 juta/tahun BEBAS PPh Final.';
  } else if (omzetTahunanEstimasi <= 4_800_000_000) {
    keterangan =
      'Memenuhi syarat PPh Final 0,5% berdasarkan PP 23/2018. Tarif dihitung dari omzet bruto.';
  } else {
    keterangan =
      'Omzet melebihi Rp 4,8 Miliar. Wajib menggunakan tarif PPh normal (22% untuk Badan) dengan pembukuan lengkap.';
  }

  return {
    omzetBulanan: input.omzetBulanan,
    omzetTahunanEstimasi,
    tarifAplikabel,
    pphBulanan,
    pphTahunanEstimasi: pphBulanan * 12,
    keterangan,
    bebasPPh,
  };
}

export function hitungPPN(nilaiTransaksi: number, isKenaJak = true) {
  const tarif = 0.11;
  const ppn = isKenaJak ? nilaiTransaksi * tarif : 0;
  return {
    nilaiDPP: nilaiTransaksi,
    tarifPPN: isKenaJak ? 11 : 0,
    nilaiPPN: ppn,
    nilaiTotal: nilaiTransaksi + ppn,
    keterangan: isKenaJak
      ? 'Tarif PPN 11% berlaku sejak April 2022 (UU HPP)'
      : 'Transaksi ini tidak termasuk objek PPN',
  };
}

export function formatRupiah(angka: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(angka);
}
