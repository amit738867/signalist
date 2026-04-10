'use server';

import {connectToDatabase} from "@/database/mongoose";

export const getAllUsersForNewsEmail = async () => {
    try {
        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if(!db) throw new Error('Mongoose connection not connected');

        const users = await db.collection('user').find(
            { email: { $exists: true, $ne: null }},
            { projection: { _id: 1, id: 1, email: 1, name: 1, country:1 }}
        ).toArray();

        return users.filter((user) => user.email && user.name).map((user) => ({
            id: user.id || user._id?.toString() || '',
            email: user.email,
            name: user.name
        }))
    } catch (e) {
        console.error('Error fetching users for news email:', e)
        return []
    }
}

export const updateUserProfile = async (email: string, data: Partial<SignUpFormData>) => {
    if(!email) return { success: false, error: 'Unauthorized' };
    try {
        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if(!db) throw new Error('Mongoose connection not connected');

        await db.collection('user').updateOne(
            { email },
            { $set: { ...data, updatedAt: new Date() } }
        );

        return { success: true };
    } catch (e) {
        console.error('updateUser error:', e);
        return { success: false, error: 'Failed' };
    }
}
