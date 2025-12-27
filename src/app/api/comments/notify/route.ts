import { NextResponse } from 'next/server';
import { sendTelegramMessage } from '@/lib/telegram';

export async function POST(req: Request) {
    try {
        const { title, author, message } = await req.json();

        if (!title || !message) {
            return NextResponse.json({ error: 'Missing title or message' }, { status: 400 });
        }

        const telegramText = `💬 *New Comment*\n\n📌 *Context*: _${title}_\n👤 *User*: ${author || "Anonymous"}\n\n"${message}"`;

        // Fire and forget (don't wait for Telegram to respond)
        await sendTelegramMessage(telegramText);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error in notification API:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
