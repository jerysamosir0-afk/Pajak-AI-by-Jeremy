import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { SYSTEM_PROMPT } from '@/lib/tax-knowledge';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            'GEMINI_API_KEY belum dikonfigurasi. Tambahkan di file .env.local (dev) atau di Vercel Environment Variables (production). Dapatkan gratis di https://aistudio.google.com/app/apikey',
        },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { error: 'Body request tidak valid.' },
        { status: 400 }
      );
    }

    const messages: ChatMessage[] = Array.isArray(body.messages)
      ? body.messages
      : [];
    const context: string | undefined = body.context;

    if (messages.length === 0) {
      return NextResponse.json(
        { error: 'Tidak ada pesan yang dikirim.' },
        { status: 400 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: GEMINI_MODEL,
      systemInstruction:
        SYSTEM_PROMPT + (context ? `\n\n## Data Client\n${context}` : ''),
    });

    // Convert OpenAI-style history to Gemini format. The last message is sent
    // separately via sendMessage; the rest becomes the chat history.
    const history = messages.slice(0, -1).map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({ history });
    const lastMessage = messages[messages.length - 1];
    const result = await chat.sendMessage(lastMessage.content);
    const text = (await result.response.text())?.trim();

    if (!text) {
      return NextResponse.json(
        { error: 'AI tidak memberikan respons. Coba lagi sebentar.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ message: text, provider: 'gemini' });
  } catch (error) {
    console.error('PajakAI Chat API Error:', error);

    let errorMessage = 'Terjadi kesalahan tak terduga.';
    let status = 500;

    if (error instanceof Error) {
      errorMessage = error.message;
      // Detect common Gemini errors and give helpful hints
      if (errorMessage.includes('429') || errorMessage.includes('quota')) {
        errorMessage =
          'Kuota Gemini API habis atau free tier belum aktif. Coba lagi nanti atau aktifkan billing di Google Cloud Console.';
        status = 429;
      } else if (
        errorMessage.includes('API key not valid') ||
        errorMessage.includes('PERMISSION_DENIED')
      ) {
        errorMessage =
          'GEMINI_API_KEY tidak valid. Periksa kembali key Anda di https://aistudio.google.com/app/apikey';
        status = 401;
      } else if (errorMessage.includes('location is not supported')) {
        errorMessage =
          'Region server belum didukung Gemini API. Gunakan region US/EU di Vercel.';
        status = 400;
      }
    }

    return NextResponse.json({ error: errorMessage }, { status });
  }
}
