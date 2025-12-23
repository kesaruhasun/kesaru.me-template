import { NextRequest, NextResponse } from 'next/server';
import { sendTelegramMessage } from '@/lib/telegram';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
    try {
        // Optional: Verify Vercel Signature if you want to be secure
        // const signature = req.headers.get('x-vercel-signature');
        // if (!verifySignature(signature, body)) ... 

        // For simplicity/demo, we might just trust the secret in query param or body
        // But let's check for a simple secret query param for now

        const { searchParams } = new URL(req.url);
        const secret = searchParams.get('secret');

        // Simple security check
        if (secret !== process.env.DEPLOY_WEBHOOK_SECRET) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await req.json();
        // Vercel webhook payload structure varies, but usually has deployment info
        // For a generic webhook we assume some JSON body

        const deploymentUrl = body.url || 'Unknown URL';
        const projectName = body.name || 'Website';

        const message = `🚀 **Deployment Successful!**\n\nProject: ${projectName}\nURL: https://${deploymentUrl}`;

        await sendTelegramMessage(message);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Webhook error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
