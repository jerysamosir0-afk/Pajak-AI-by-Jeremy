'use client';

import { useState } from 'react';
import {
  Calculator,
  Info,
  ArrowRight,
} from 'lucide-react';
import {
  hitungPPh21,
  hitungPPhFinalUMKM,
  hitungPPN,
  formatRupiah,
  type PPh21Input,
} from '@/lib/tax-knowledge';

type Tab = 'pph21' | 'umkm' | 'ppn';

interface CalculatorProps {
  onAskAI: (question: string) => void;
}

export function CalculatorSection({ onAskAI }: CalculatorProps) {
  const [activeTab, setActiveTab] = useState<Tab>('pph21');

  // PPh 21 state
  const [pph21Input, setPph21Input] = useState<PPh21Input>({
    gajiPokok: 8_000_000,
    tunjanganTetap: 1_000_000,
    bonus: 0,
    statusNikah: 'TK',
    jumlahTanggungan: 0,
    iuranPensiunKaryawan: 0,
  });
  const [pph21Result, setPph21Result] = useState<ReturnType<typeof hitungPPh21> | null>(null);

  // UMKM state
  const [omzetBulanan, setOmzetBulanan] = useState(20_000_000);
  const [statusEntitas, setStatusEntitas] = useState<'OP' | 'PT' | 'CV'>('OP');
  const [umkmResult, setUmkmResult] = useState<ReturnType<typeof hitungPPhFinalUMKM> | null>(null);

  // PPN state
  const [nilaiTransaksi, setNilaiTransaksi] = useState(10_000_000);
  const [isKenaJak, setIsKenaJak] = useState(true);
  const [ppnResult, setPpnResult] = useState<ReturnType<typeof hitungPPN> | null>(null);

  const tabs: { id: Tab; label: string }[] = [
    { id: 'pph21', label: 'PPh 21 Karyawan' },
    { id: 'umkm', label: 'PPh Final UMKM' },
    { id: 'ppn', label: 'PPN' },
  ];

  const inputClass =
    'w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-merah focus:ring-1 focus:ring-merah bg-white text-tinta';
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1';

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-merah rounded-xl flex items-center justify-center shrink-0">
            <Calculator size={20} className="text-white" />
          </div>
          <div>
            <h2 className="font-display font-bold text-tinta text-xl md:text-2xl">
              Kalkulator Pajak
            </h2>
            <p className="text-gray-500 text-sm">
              Hitung pajak sesuai regulasi Indonesia terbaru
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white rounded-xl p-1 border border-gray-100 mb-6 shadow-sm">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-merah text-white shadow-sm'
                : 'text-gray-500 hover:text-tinta'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* ========== PPh 21 ========== */}
        {activeTab === 'pph21' && (
          <>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-display font-semibold text-tinta mb-4">
                Data Karyawan
              </h3>
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Gaji Pokok / Bulan (Rp)</label>
                  <input
                    type="number"
                    className={inputClass}
                    value={pph21Input.gajiPokok}
                    onChange={(e) =>
                      setPph21Input({ ...pph21Input, gajiPokok: Number(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Tunjangan Tetap / Bulan (Rp)</label>
                  <input
                    type="number"
                    className={inputClass}
                    value={pph21Input.tunjanganTetap}
                    onChange={(e) =>
                      setPph21Input({ ...pph21Input, tunjanganTetap: Number(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Bonus / THR Setahun (Rp)</label>
                  <input
                    type="number"
                    className={inputClass}
                    value={pph21Input.bonus}
                    onChange={(e) =>
                      setPph21Input({ ...pph21Input, bonus: Number(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Status Pernikahan</label>
                  <select
                    className={inputClass}
                    value={pph21Input.statusNikah}
                    onChange={(e) =>
                      setPph21Input({ ...pph21Input, statusNikah: e.target.value as 'TK' | 'K' })
                    }
                  >
                    <option value="TK">TK — Tidak Kawin</option>
                    <option value="K">K — Kawin</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Jumlah Tanggungan</label>
                  <select
                    className={inputClass}
                    value={pph21Input.jumlahTanggungan}
                    onChange={(e) =>
                      setPph21Input({ ...pph21Input, jumlahTanggungan: Number(e.target.value) })
                    }
                  >
                    {[0, 1, 2, 3].map((n) => (
                      <option key={n} value={n}>
                        {n} tanggungan
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>
                    Iuran Pensiun / BPJS JHT Karyawan / Bulan (Rp)
                  </label>
                  <input
                    type="number"
                    className={inputClass}
                    value={pph21Input.iuranPensiunKaryawan}
                    onChange={(e) =>
                      setPph21Input({ ...pph21Input, iuranPensiunKaryawan: Number(e.target.value) })
                    }
                  />
                </div>
                <button
                  onClick={() => setPph21Result(hitungPPh21(pph21Input))}
                  className="w-full bg-merah text-white py-3 rounded-xl font-semibold hover:bg-merah-gelap transition-colors"
                >
                  Hitung PPh 21
                </button>
              </div>
            </div>

            {/* PPh 21 Result */}
            <div>
              {pph21Result ? (
                <div className="bg-white rounded-2xl border border-gray-100 p-6 fade-in shadow-sm">
                  <h3 className="font-display font-semibold text-tinta mb-4">
                    Hasil Perhitungan
                  </h3>

                  <div className="bg-merah rounded-xl p-4 text-white mb-4">
                    <div className="text-sm opacity-80 mb-1">PPh 21 Per Bulan</div>
                    <div className="font-display font-bold text-2xl">
                      {formatRupiah(pph21Result.pphPerBulan)}
                    </div>
                    <div className="text-sm opacity-70 mt-1">
                      Setahun: {formatRupiah(pph21Result.pphSetahun)}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    {[
                      { label: 'Penghasilan Bruto (setahun)', nilai: pph21Result.penghasilanBruto, minus: false },
                      { label: 'Biaya Jabatan (5%, maks Rp6 jt)', nilai: pph21Result.biayaJabatan, minus: true },
                      { label: 'Iuran Pensiun/BPJS', nilai: pph21Result.iuranPensiun, minus: true },
                      { label: 'Penghasilan Neto', nilai: pph21Result.penghasilanNeto, minus: false },
                      {
                        label: `PTKP (${pph21Input.statusNikah}/${pph21Input.jumlahTanggungan})`,
                        nilai: pph21Result.ptkp,
                        minus: true,
                      },
                    ].map((row) => (
                      <div key={row.label} className="flex justify-between py-1.5 border-b border-gray-50">
                        <span className="text-gray-600">{row.label}</span>
                        <span className={`font-medium ${row.minus ? 'text-merah' : 'text-tinta'}`}>
                          {row.minus ? '− ' : ''}
                          {formatRupiah(row.nilai)}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between py-1.5 font-semibold border-b-2 border-gray-200">
                      <span>Penghasilan Kena Pajak (PKP)</span>
                      <span className="text-tinta">{formatRupiah(pph21Result.pkp)}</span>
                    </div>
                  </div>

                  {pph21Result.breakdown.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                        Perhitungan Tarif Progresif
                      </p>
                      {pph21Result.breakdown.map((b) => (
                        <div key={b.lapisan} className="flex justify-between text-sm py-1">
                          <span className="text-gray-500">
                            {b.lapisan} × {b.tarif}%
                          </span>
                          <span className="font-medium">{formatRupiah(b.pajak)}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 p-3 bg-merah-muda rounded-lg text-xs text-merah flex gap-2">
                    <Info size={14} className="shrink-0 mt-0.5" />
                    <span>
                      Berdasarkan UU HPP No.7/2021 dan PMK 168/PMK.010/2023. Ini adalah
                      estimasi — konsultasikan ke konsultan pajak untuk kasus kompleks.
                    </span>
                  </div>

                  <button
                    onClick={() =>
                      onAskAI(
                        `Jelaskan cara menghitung PPh 21 untuk karyawan dengan gaji pokok ${formatRupiah(
                          pph21Input.gajiPokok
                        )}/bulan, tunjangan ${formatRupiah(
                          pph21Input.tunjanganTetap
                        )}/bulan, status ${pph21Input.statusNikah}/${pph21Input.jumlahTanggungan}, hasil PPh 21 saya ${formatRupiah(
                          pph21Result.pphPerBulan
                        )}/bulan. Apakah sudah benar?`
                      )
                    }
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 text-sm font-semibold text-merah border border-merah/30 hover:bg-merah-muda rounded-xl py-2.5 transition-colors"
                  >
                    Tanya AI tentang hasil ini
                    <ArrowRight size={14} />
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-6 flex flex-col items-center justify-center min-h-[300px] text-center">
                  <Calculator size={40} className="text-gray-200 mb-3" />
                  <p className="text-gray-400 text-sm">
                    Isi data di kiri dan klik{' '}
                    <span className="font-semibold">Hitung PPh 21</span>
                  </p>
                </div>
              )}
            </div>
          </>
        )}

        {/* ========== UMKM ========== */}
        {activeTab === 'umkm' && (
          <>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-display font-semibold text-tinta mb-4">
                Data Usaha UMKM
              </h3>
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Omzet per Bulan (Rp)</label>
                  <input
                    type="number"
                    className={inputClass}
                    value={omzetBulanan}
                    onChange={(e) => setOmzetBulanan(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className={labelClass}>Jenis Entitas</label>
                  <select
                    className={inputClass}
                    value={statusEntitas}
                    onChange={(e) => setStatusEntitas(e.target.value as 'OP' | 'PT' | 'CV')}
                  >
                    <option value="OP">Orang Pribadi / Freelancer</option>
                    <option value="CV">CV / Firma / Koperasi</option>
                    <option value="PT">PT (Perseroan Terbatas)</option>
                  </select>
                </div>

                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-700">
                  <strong>Info:</strong> Orang Pribadi dengan omzet ≤ Rp 500 juta/tahun
                  BEBAS PPh sejak UU HPP 2022
                </div>

                <button
                  onClick={() => setUmkmResult(hitungPPhFinalUMKM({ omzetBulanan, statusEntitas }))}
                  className="w-full bg-merah text-white py-3 rounded-xl font-semibold hover:bg-merah-gelap transition-colors"
                >
                  Hitung PPh UMKM
                </button>
              </div>
            </div>

            <div>
              {umkmResult ? (
                <div className="bg-white rounded-2xl border border-gray-100 p-6 fade-in shadow-sm">
                  <h3 className="font-display font-semibold text-tinta mb-4">
                    Hasil Perhitungan
                  </h3>

                  <div
                    className={`rounded-xl p-4 text-white mb-4 ${
                      umkmResult.bebasPPh ? 'bg-green-600' : 'bg-merah'
                    }`}
                  >
                    <div className="text-sm opacity-80 mb-1">
                      {umkmResult.bebasPPh ? '🎉 BEBAS PPh Final!' : 'PPh Final / Bulan'}
                    </div>
                    <div className="font-display font-bold text-2xl">
                      {umkmResult.bebasPPh ? 'Rp 0' : formatRupiah(umkmResult.pphBulanan)}
                    </div>
                    <div className="text-sm opacity-70 mt-1">
                      Estimasi setahun: {formatRupiah(umkmResult.pphTahunanEstimasi)}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    {[
                      { label: 'Omzet per Bulan', nilai: umkmResult.omzetBulanan },
                      { label: 'Estimasi Omzet Setahun', nilai: umkmResult.omzetTahunanEstimasi },
                    ].map((row) => (
                      <div key={row.label} className="flex justify-between py-1.5 border-b border-gray-50">
                        <span className="text-gray-600">{row.label}</span>
                        <span className="font-medium">{formatRupiah(row.nilai)}</span>
                      </div>
                    ))}
                    <div className="flex justify-between py-1.5 border-b border-gray-100">
                      <span className="text-gray-600">Tarif PPh Final</span>
                      <span className="font-medium">
                        {umkmResult.bebasPPh ? '0% (Bebas)' : `${umkmResult.tarifAplikabel * 100}%`}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-merah-muda rounded-lg text-xs text-merah flex gap-2">
                    <Info size={14} className="shrink-0 mt-0.5" />
                    <span>{umkmResult.keterangan}</span>
                  </div>

                  <button
                    onClick={() =>
                      onAskAI(
                        `Saya punya usaha ${statusEntitas} dengan omzet ${formatRupiah(
                          omzetBulanan
                        )}/bulan. Hasil kalkulator: ${
                          umkmResult.bebasPPh
                            ? 'bebas PPh Final'
                            : `PPh Final ${formatRupiah(umkmResult.pphBulanan)}/bulan`
                        }. Beri saya tips perencanaan pajak yang relevan.`
                      )
                    }
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 text-sm font-semibold text-merah border border-merah/30 hover:bg-merah-muda rounded-xl py-2.5 transition-colors"
                  >
                    Tanya AI tentang hasil ini
                    <ArrowRight size={14} />
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-6 flex flex-col items-center justify-center min-h-[300px] text-center">
                  <Calculator size={40} className="text-gray-200 mb-3" />
                  <p className="text-gray-400 text-sm">
                    Isi data usaha dan klik <span className="font-semibold">Hitung PPh UMKM</span>
                  </p>
                </div>
              )}
            </div>
          </>
        )}

        {/* ========== PPN ========== */}
        {activeTab === 'ppn' && (
          <>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-display font-semibold text-tinta mb-4">
                Data Transaksi
              </h3>
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Nilai Transaksi / DPP (Rp)</label>
                  <input
                    type="number"
                    className={inputClass}
                    value={nilaiTransaksi}
                    onChange={(e) => setNilaiTransaksi(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className={labelClass}>Jenis Transaksi</label>
                  <select
                    className={inputClass}
                    value={isKenaJak ? 'kena' : 'tidak'}
                    onChange={(e) => setIsKenaJak(e.target.value === 'kena')}
                  >
                    <option value="kena">Barang/Jasa Kena Pajak (BKP/JKP)</option>
                    <option value="tidak">Bukan Objek PPN</option>
                  </select>
                </div>

                <div className="p-3 bg-merah-muda border border-merah/20 rounded-lg text-xs text-merah">
                  <strong>Tarif PPN saat ini 11%</strong> (berlaku sejak April 2022).
                  Tarif 12% berlaku Januari 2025 khusus barang mewah.
                </div>

                <button
                  onClick={() => setPpnResult(hitungPPN(nilaiTransaksi, isKenaJak))}
                  className="w-full bg-merah text-white py-3 rounded-xl font-semibold hover:bg-merah-gelap transition-colors"
                >
                  Hitung PPN
                </button>
              </div>
            </div>

            <div>
              {ppnResult ? (
                <div className="bg-white rounded-2xl border border-gray-100 p-6 fade-in shadow-sm">
                  <h3 className="font-display font-semibold text-tinta mb-4">
                    Hasil Perhitungan
                  </h3>

                  <div className="bg-merah rounded-xl p-4 text-white mb-4">
                    <div className="text-sm opacity-80 mb-1">Total Tagihan (termasuk PPN)</div>
                    <div className="font-display font-bold text-2xl">
                      {formatRupiah(ppnResult.nilaiTotal)}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    {[
                      { label: 'Nilai DPP', nilai: ppnResult.nilaiDPP },
                      { label: `PPN ${ppnResult.tarifPPN}%`, nilai: ppnResult.nilaiPPN },
                      { label: 'Total', nilai: ppnResult.nilaiTotal },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className={`flex justify-between py-1.5 border-b border-gray-50 ${
                          row.label === 'Total' ? 'font-semibold' : ''
                        }`}
                      >
                        <span className="text-gray-600">{row.label}</span>
                        <span className={row.label === 'Total' ? 'text-tinta' : 'font-medium'}>
                          {formatRupiah(row.nilai)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-merah-muda rounded-lg text-xs text-merah flex gap-2">
                    <Info size={14} className="shrink-0 mt-0.5" />
                    <span>{ppnResult.keterangan}</span>
                  </div>

                  <button
                    onClick={() =>
                      onAskAI(
                        `Jelaskan cara kerja PPN dengan transaksi ${formatRupiah(
                          nilaiTransaksi
                        )} (BKP/JKP). Kapan saya wajib daftar PKP dan apa keuntungannya?`
                      )
                    }
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 text-sm font-semibold text-merah border border-merah/30 hover:bg-merah-muda rounded-xl py-2.5 transition-colors"
                  >
                    Tanya AI tentang hasil ini
                    <ArrowRight size={14} />
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-6 flex flex-col items-center justify-center min-h-[300px] text-center">
                  <Calculator size={40} className="text-gray-200 mb-3" />
                  <p className="text-gray-400 text-sm">
                    Isi nilai transaksi dan klik <span className="font-semibold">Hitung PPN</span>
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
