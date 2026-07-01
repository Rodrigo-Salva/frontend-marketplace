'use server';

import { verifySession } from '@/app/lib/dal';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export async function getStatsAction() {
    const session = await verifySession();

    const res = await fetch(`${API_URL}/stats`, {
        headers: { Authorization: `Bearer ${session.token}` },
        cache: 'no-store',
    });

    return res.json();
}
