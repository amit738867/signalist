'use server';

import { connectToDatabase } from '@/database/mongoose';
import { Watchlist } from '@/database/models/watchlist.model';
import { revalidatePath } from 'next/cache';

export async function getWatchlistSymbolsByEmail(email: string): Promise<string[]> {
  if (!email) return [];

  try {
    const mongoose = await connectToDatabase();
    const db = mongoose.connection.db;
    if (!db) throw new Error('MongoDB connection not found');

    const user = await db.collection('user').findOne<{ _id?: unknown; id?: string; email?: string }>({ email });

    if (!user) return [];

    const userId = (user.id as string) || String(user._id || '');
    if (!userId) return [];

    const items = await Watchlist.find({ userId }, { symbol: 1 }).lean();
    return items.map((i) => String(i.symbol));
  } catch (err) {
    console.error('getWatchlistSymbolsByEmail error:', err);
    return [];
  }
}

export async function toggleWatchlist(email: string, symbol: string, company: string) {
    if (!email || !symbol) return { success: false, error: 'Missing information' };

    try {
        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if (!db) throw new Error('MongoDB connection not found');

        let user = await db.collection('user').findOne<{ _id?: unknown; id?: string; email?: string }>({ email });
        
        // If user document is missing in MongoDB, initialize it immediately
        if (!user) {
            const newUser = {
                email,
                id: email.split('@')[0] + "_" + Math.random().toString(36).slice(2, 6), // temporary fallback ID
                createdAt: new Date(),
                updatedAt: new Date()
            };
            const ins = await db.collection('user').insertOne(newUser);
            user = { ...newUser, _id: ins.insertedId };
        }

        const userId = (user.id as string) || String(user._id || '');
        
        const existing = await Watchlist.findOne({ userId, symbol: symbol.toUpperCase() });

        if (existing) {
            await Watchlist.deleteOne({ _id: existing._id });
            revalidatePath(`/stocks/${symbol}`);
            revalidatePath('/watchlist');
            return { success: true, added: false };
        } else {
            await Watchlist.create({
                userId,
                symbol: symbol.toUpperCase(),
                company,
                addedAt: new Date()
            });
            revalidatePath(`/stocks/${symbol}`);
            revalidatePath('/watchlist');
            return { success: true, added: true };
        }
    } catch (err) {
        console.error('toggleWatchlist error:', err);
        return { success: false, error: 'Failed to update watchlist' };
    }
}

export async function checkInWatchlist(email: string, symbol: string) {
    if(!email || !symbol) return false;
    try {
        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if (!db) return false;

        const user = await db.collection('user').findOne<{ _id?: unknown; id?: string; email?: string }>({ email });
        if (!user) return false;

        const userId = (user.id as string) || String(user._id || '');
        const exists = await Watchlist.findOne({ userId, symbol: symbol.toUpperCase() });
        return !!exists;
    } catch {
        return false;
    }
}

export async function getFullWatchlist(email: string) {
    if(!email) return [];
    try {
        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if (!db) return [];

        const user = await db.collection('user').findOne<{ _id?: unknown; id?: string; email?: string }>({ email });
        if (!user) return [];

        const userId = (user.id as string) || String(user._id || '');
        return await Watchlist.find({ userId }).sort({ addedAt: -1 }).lean();
    } catch (err) {
        console.error('getFullWatchlist error:', err);
        return [];
    }
}
