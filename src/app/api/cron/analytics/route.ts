import { NextResponse } from 'next/server';
import { getWeeklyStats } from '@/lib/analytics';
import { sendTelegramMessage } from '@/lib/telegram';

export async function GET(req: Request) {
    // Check for cron secret if needed (Vercel invokes with Authorization header usually)
    const authHeader = req.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
        // return new NextResponse('Unauthorized', { status: 401 }); 
        // Allow unprotected for now or check Vercel specific logic
    }

    try {
        const stats = await getWeeklyStats();

        const message = `📊 **Weekly Analytics Report**\n\n` +
            `👥 Active Users: ${stats.activeUsers}\n` +
            `👀 Page Views: ${stats.pageViews}\n\n` +
            `Keep creating great content!`;

        await sendTelegramMessage(message);

        return NextResponse.json({ success: true, stats });
    } catch (error) {
        console.error('Analytics cron error:', error);
        // Don't fail the cron hard, just log
        return NextResponse.json({ error: 'Failed to generate report' }, { status: 500 });
    }
}
