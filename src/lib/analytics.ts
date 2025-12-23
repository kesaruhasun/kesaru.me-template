import { BetaAnalyticsDataClient } from '@google-analytics/data';

const propertyId = process.env.GA_PROPERTY_ID;

const analyticsDataClient = new BetaAnalyticsDataClient({
    credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    },
});

export async function getWeeklyStats() {
    if (!propertyId) {
        throw new Error('GA_PROPERTY_ID not set');
    }

    const [response] = await analyticsDataClient.runReport({
        property: `properties/${propertyId}`,
        dateRanges: [
            {
                startDate: '7daysAgo',
                endDate: 'today',
            },
        ],
        metrics: [
            { name: 'activeUsers' },
            { name: 'screenPageViews' },
        ],
    });

    const activeUsers = response.rows?.[0]?.metricValues?.[0]?.value || '0';
    const pageViews = response.rows?.[0]?.metricValues?.[1]?.value || '0';

    return {
        activeUsers,
        pageViews,
    };
}
