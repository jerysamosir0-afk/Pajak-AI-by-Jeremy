'use client';

import { useState, useRef } from 'react';
import {
  Calculator,
  MessageSquare,
  FileText,
  ChevronRight,
  Shield,
  Zap,
  BookOpen,
  Bot,
  Home,
} from 'lucide-react';
import { CalculatorSection } from '@/components/pajak-ai/calculator';
import {
  ConsultationSection,
  type ConsultationHandle,
} from '@/components/pajak-ai/consultation';

type View = 'home' | 'hitung' | 'konsultasi';

export default function HomePage() {
  const [view, setView] = useState<View>('home');
  const consultationRef = useRef<ConsultationHandle>(null);

  const goToKonsultasi = (question?: string) => {
    setView('konsultasi');
    if (question) {
      // Wait for the chat component to mount before sending
      setTimeout(() => {
        consultationRef.current?.ask(question);
      }, 250);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA]">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setView('home')}
            className="flex items-center gap-2"
            aria-label="Kembali ke beranda Pajak AI by Jeremy"
          >
            <div className="w-8 h-8 bg-merah rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-display font-bold text-tinta text-lg leading-none">
              Pajak<span className="text-merah">AI</span>
            </span>
            <span className="hidden sm:inline-flex items-center text-[10px] font-semibold tracking-wide text-merah bg-merah-muda px-1.5 py-0.5 rounded-md uppercase">
              by Jeremy
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-gray-600">
            <NavBtn
              active={view === 'home'}
              onClick={() => setView('home')}
              icon={<Home size={15} />}
              label="Beranda"
            />
            <NavBtn
              active={view === 'hitung'}
              onClick={() => setView('hitung')}
              icon={<Calculator size={15} />}
              label="Kalkulator"
            />
            <NavBtn
              active={view === 'konsultasi'}
              onClick={() => setView('konsultasi')}
              icon={<MessageSquare size={15} />}
              label="Konsultasi AI"
            />
          </div>

          <button
            onClick={() => setView('konsultasi')}
            className="bg-merah text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold hover:bg-merah-gelap transition-colors"
          >
            Mulai Gratis
          </button>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden border-t border-gray-100 flex">
          <MobileNavBtn
            active={view === 'home'}
            onClick={() => setView('home')}
            icon={<Home size={16} />}
            label="Beranda"
          />
          <MobileNavBtn
            active={view === 'hitung'}
            onClick={() => setView('hitung')}
            icon={<Calculator size={16} />}
            label="Kalkulator"
          />
          <MobileNavBtn
            active={view === 'konsultasi'}
            onClick={() => setView('konsultasi')}
            icon={<MessageSquare size={16} />}
            label="Konsultasi"
          />
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-1">
        {view === 'home' && <LandingView onNavigate={setView} />}
        {view === 'hitung' && (
          <CalculatorSection onAskAI={(q) => goToKonsultasi(q)} />
        )}
        {view === 'konsultasi' && (
          <ConsultationSection ref={consultationRef} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-400">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="font-display font-bold text-tinta">
              Pajak<span className="text-merah">AI</span>
            </span>
            <span className="text-[10px] font-semibold tracking-wide text-merah bg-merah-muda px-1.5 py-0.5 rounded-md uppercase">
              by Jeremy
            </span>
          </div>
          <p className="max-w-2xl mx-auto">
            Informasi ini bersifat edukatif. Untuk kepastian hukum, konsultasikan ke
            Konsultan Pajak terdaftar atau Kantor Pelayanan Pajak (KPP) terdekat.
          </p>
          <p className="mt-2">© 2024 Pajak AI by Jeremy · Dibuat untuk UMKM Indonesia</p>
        </div>
      </footer>
    </div>
  );
}

/* ============== Sub components ============== */

function NavBtn({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
        active
          ? 'text-merah bg-merah-muda'
          : 'hover:text-merah hover:bg-merah-muda/50'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function MobileNavBtn({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex flex-col items-center gap-0.5 py-2 text-xs font-medium transition-colors ${
        active ? 'text-merah bg-merah-muda' : 'text-gray-500'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function LandingView({
  onNavigate,
}: {
  onNavigate: (v: View) => void;
}) {
  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-12 md:pt-16 pb-16 md:pb-20">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-merah-muda text-merah px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            <Zap size={14} />
            Gratis untuk UMKM &amp; Freelancer
          </div>

          <div className="inline-flex items-center gap-1.5 mb-4">
            <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
              by Jeremy
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl font-bold text-tinta leading-tight mb-5">
            Pahami Pajak Indonesia
            <br />
            <span className="text-merah">tanpa pusing</span>
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Pajak AI by Jeremy membantu UMKM dan freelancer menghitung PPh 21, PPh
            Badan, dan PPN secara akurat. Didukung AI dengan database hukum pajak
            Indonesia terbaru (UU HPP 2021 + PMK 2024).
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => onNavigate('konsultasi')}
              className="bg-merah text-white px-6 py-3 rounded-xl font-semibold text-base hover:bg-merah-gelap transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <MessageSquare size={18} />
              Konsultasi dengan AI
              <ChevronRight size={16} />
            </button>
            <button
              onClick={() => onNavigate('hitung')}
              className="bg-white text-tinta border border-gray-200 px-6 py-3 rounded-xl font-semibold text-base hover:border-merah hover:text-merah transition-colors flex items-center justify-center gap-2"
            >
              <Calculator size={18} />
              Kalkulator Pajak
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-tinta py-10">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-6 text-center">
          {[
            { angka: '0,5%', label: 'PPh Final UMKM' },
            { angka: 'Rp 500 jt', label: 'Threshold bebas PPh OP' },
            { angka: '11%', label: 'Tarif PPN 2024' },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-display font-bold text-2xl md:text-3xl text-merah">
                {s.angka}
              </div>
              <div className="text-gray-400 text-xs md:text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-20">
        <h2 className="font-display text-2xl font-bold text-tinta text-center mb-2">
          Apa yang bisa Pajak AI by Jeremy bantu?
        </h2>
        <p className="text-gray-500 text-center mb-12">
          Semua kebutuhan pajak dasar UMKM dalam satu tempat
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <Calculator size={22} />,
              title: 'Kalkulator PPh 21',
              desc: 'Hitung pajak gaji karyawan dengan tepat. Input gaji, tunjangan, status PTKP — hasil langsung keluar dengan breakdown lapisan tarif.',
              onClick: () => onNavigate('hitung'),
              tag: 'Gratis',
            },
            {
              icon: <MessageSquare size={22} />,
              title: 'Konsultasi AI Pajak',
              desc: 'Tanya langsung ke AI tentang kewajiban pajak Anda. Didukung model AI dengan database hukum pajak Indonesia terbaru.',
              onClick: () => onNavigate('konsultasi'),
              tag: 'AI Powered',
            },
            {
              icon: <FileText size={22} />,
              title: 'Panduan SPT',
              desc: 'Pahami cara lapor SPT Tahunan, deadline, dan sanksi keterlambatan. Panduan step-by-step yang mudah dipahami.',
              onClick: () => onNavigate('konsultasi'),
              tag: 'Panduan',
            },
          ].map((f) => (
            <button
              onClick={f.onClick}
              key={f.title}
              className="text-left bg-white rounded-2xl p-6 border border-gray-100 hover:border-merah hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 bg-merah-muda rounded-xl flex items-center justify-center text-merah mb-4 group-hover:bg-merah group-hover:text-white transition-colors">
                {f.icon}
              </div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-display font-semibold text-tinta">{f.title}</h3>
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                  {f.tag}
                </span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Trust section */}
      <section className="bg-white py-14">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-display text-xl font-bold text-tinta text-center mb-10">
            Mengapa percaya Pajak AI by Jeremy?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen size={20} />,
                title: 'Database Hukum Terbaru',
                desc: 'Berdasarkan UU HPP No.7/2021, PMK 168/2023, dan PER-2/PJ/2024',
              },
              {
                icon: <Shield size={20} />,
                title: 'Data Anda Aman',
                desc: 'Tidak ada data yang disimpan di server. Semua kalkulasi dilakukan langsung di browser.',
              },
              {
                icon: <Zap size={20} />,
                title: 'Selalu Update',
                desc: 'Database pajak diperbarui mengikuti regulasi terbaru dari Direktorat Jenderal Pajak.',
              },
            ].map((t) => (
              <div key={t.title} className="text-center">
                <div className="w-10 h-10 bg-merah-muda rounded-xl flex items-center justify-center text-merah mx-auto mb-3">
                  {t.icon}
                </div>
                <h3 className="font-semibold text-tinta mb-1">{t.title}</h3>
                <p className="text-gray-500 text-sm">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="bg-merah rounded-3xl p-8 md:p-10 text-white">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center">
              <Bot size={26} />
            </div>
          </div>
          <h2 className="font-display text-2xl font-bold mb-3">
            Siap urus pajak dengan mudah?
          </h2>
          <p className="text-red-100 mb-6 text-sm">
            Gratis. Tanpa daftar. Langsung pakai.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => onNavigate('hitung')}
              className="bg-white text-merah px-6 py-3 rounded-xl font-semibold hover:bg-red-50 transition-colors"
            >
              Hitung Pajak Sekarang
            </button>
            <button
              onClick={() => onNavigate('konsultasi')}
              className="border border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
            >
              Tanya AI Pajak
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
