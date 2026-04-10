'use server';

import { connectToDatabase } from '@/database/mongoose';
import { Alert, type AlertItem } from '@/database/models/alert.model';
import { revalidatePath } from 'next/cache';

export async function createAlert(email: string, data: Partial<AlertItem>) {
    if(!email) return { success: false, error: 'Unauthorized' };
    try {
        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if (!db) throw new Error('DB connection failed');
        const user = await db.collection('user').findOne({ email });
        if (!user) return { success: false, error: 'User not found' };

        const userId = (user.id as string) || String(user._id || '');

        await Alert.create({
            ...data,
            userId,
        });

        revalidatePath('/watchlist');
        return { success: true };
    } catch (err) {
        console.error('createAlert error:', err);
        return { success: false, error: 'Failed to create alert' };
    }
}

export async function getAlerts(email: string) {
    if(!email) return [];
    try {
        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if (!db) return [];
        const user = await db.collection('user').findOne({ email });
        if (!user) return [];

        const userId = (user.id as string) || String(user._id || '');
        return await Alert.find({ userId }).sort({ createdAt: -1 }).lean();
    } catch (err) {
        console.error('getAlerts error:', err);
        return [];
    }
}

export async function deleteAlert(email: string, alertId: string) {
    if(!email) return { success: false, error: 'Unauthorized' };
    try {
        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if (!db) throw new Error('DB connection failed');
        const user = await db.collection('user').findOne({ email });
        if (!user) return { success: false, error: 'User not found' };

        const userId = (user.id as string) || String(user._id || '');
        await Alert.deleteOne({ _id: alertId, userId });

        revalidatePath('/watchlist');
        return { success: true };
    } catch (err) {
        console.error('deleteAlert error:', err);
        return { success: false, error: 'Failed to delete alert' };
    }
}
