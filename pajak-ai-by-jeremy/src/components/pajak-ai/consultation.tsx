'use client';

import {
  useState,
  useRef,
  useEffect,
  useImperativeHandle,
  forwardRef,
} from 'react';
import {
  Send,
  Bot,
  User,
  RefreshCcw,
  Lightbulb,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface ConsultationHandle {
  ask: (question: string) => void;
}

const QUICK_QUESTIONS = [
  'Gaji saya Rp 7 juta/bulan, belum kawin. Berapa PPh 21 saya?',
  'Omzet toko saya Rp 30 juta/bulan sebagai orang pribadi. Kena pajak berapa?',
  'Apa itu PTKP dan bagaimana cara menghitungnya?',
  'Kapan saya wajib daftar PKP dan mulai pungut PPN?',
  'Apa saja yang bisa dikurangkan dari penghasilan kena pajak perusahaan?',
  'Bagaimana cara lapor SPT Tahunan untuk freelancer?',
];

export const ConsultationSection = forwardRef<ConsultationHandle>(
  function ConsultationSection(_props, ref) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const bottomRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, [messages, loading]);

    const sendMessage = async (text?: string) => {
      const userMessage = (text ?? input).trim();
      if (!userMessage || loading) return;

      setInput('');
      setError('');
      const newMessages: Message[] = [
        ...messages,
        { role: 'user', content: userMessage },
      ];
      setMessages(newMessages);
      setLoading(true);

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: newMessages }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || 'Gagal menghubungi server');
        }

        setMessages([
          ...newMessages,
          { role: 'assistant', content: data.message },
        ]);
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : 'Terjadi kesalahan';
        setError(errMsg);
        setMessages(messages);
      } finally {
        setLoading(false);
        // refocus input
        setTimeout(() => inputRef.current?.focus(), 50);
      }
    };

    // Expose an imperative API so the parent page can prefill & send a question
    useImperativeHandle(
      ref,
      () => ({
        ask: (question: string) => {
          sendMessage(question);
        },
      }),
      [messages, loading]
    );

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    };

    return (
      <div className="max-w-3xl mx-auto px-4 py-6 flex flex-col min-h-[calc(100vh-9rem)]">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-merah rounded-xl flex items-center justify-center shrink-0">
              <Bot size={20} className="text-white" />
            </div>
            <div>
              <h2 className="font-display font-bold text-tinta text-lg md:text-xl leading-tight">
                AI Konsultan Pajak
              </h2>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                <span className="text-xs text-gray-500">
                  Online · UU HPP 2021 + PMK 2024
                </span>
              </div>
            </div>
          </div>
          {messages.length > 0 && (
            <button
              onClick={() => {
                setMessages([]);
                setError('');
              }}
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-merah transition-colors px-2 py-1 rounded-lg hover:bg-merah-muda"
              aria-label="Mulai ulang percakapan"
            >
              <RefreshCcw size={13} />
              <span className="hidden sm:inline">Mulai ulang</span>
            </button>
          )}
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto pajak-scroll bg-white/60 rounded-2xl border border-gray-100 p-4 md:p-5 min-h-[300px]">
          {/* Empty state */}
          {messages.length === 0 && (
            <div className="fade-in">
              <div className="text-center mb-6 pt-2">
                <div className="w-14 h-14 bg-merah rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Bot size={26} className="text-white" />
                </div>
                <h3 className="font-display font-bold text-tinta text-lg mb-1.5">
                  Halo! Saya Pajak AI by Jeremy
                </h3>
                <p className="text-gray-500 text-sm max-w-md mx-auto">
                  Tanya apa saja soal pajak Indonesia — PPh 21, PPN, SPT, UMKM.
                  Saya siap bantu dengan referensi hukum terbaru.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb size={14} className="text-merah" />
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                    Pertanyaan Populer
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-2">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="text-left p-3 bg-white border border-gray-100 rounded-xl text-sm text-gray-700 hover:border-merah hover:text-merah hover:shadow-sm transition-all leading-snug"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 fade-in ${
                  msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    msg.role === 'user'
                      ? 'bg-tinta text-white'
                      : 'bg-merah text-white'
                  }`}
                  aria-hidden
                >
                  {msg.role === 'user' ? <User size={15} /> : <Bot size={15} />}
                </div>

                {/* Bubble */}
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    msg.role === 'user'
                      ? 'bg-tinta text-white text-sm leading-relaxed'
                      : 'bg-white border border-gray-100 shadow-sm'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                  ) : (
                    <div className="prose-pajak">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Loading */}
            {loading && (
              <div className="flex gap-3 fade-in">
                <div className="w-8 h-8 rounded-lg bg-merah flex items-center justify-center shrink-0">
                  <Bot size={15} className="text-white" />
                </div>
                <div className="bg-white border border-gray-100 shadow-sm rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-gray-400 text-xs">Sedang menganalisis</span>
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className="w-1.5 h-1.5 bg-merah rounded-full typing-dot"
                          style={{ animationDelay: `${i * 0.2}s` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700 fade-in">
                <strong>Error:</strong> {error}
                <button
                  onClick={() => setError('')}
                  className="ml-2 underline text-xs hover:text-red-900"
                >
                  Tutup
                </button>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="mt-3 bg-white border border-gray-100 rounded-2xl p-3 shadow-sm">
          <div className="flex gap-2 items-end">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Tanya tentang pajak Indonesia..."
              rows={1}
              className="flex-1 border-0 resize-none text-sm focus:outline-none focus:ring-0 max-h-32 bg-transparent px-2 py-2.5 text-tinta placeholder:text-gray-400"
              style={{ minHeight: '44px' }}
              disabled={loading}
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="bg-merah text-white w-11 h-11 rounded-xl flex items-center justify-center hover:bg-merah-gelap transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
              aria-label="Kirim pesan"
            >
              <Send size={17} />
            </button>
          </div>
          <p className="text-xs text-gray-400 text-center mt-1.5">
            Jawaban bersifat edukatif · Konsultasikan ke konsultan pajak terdaftar untuk kepastian hukum
          </p>
        </div>
      </div>
    );
  }
);
