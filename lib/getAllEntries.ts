"use server";
// test-data by Chasen, database version by Teague;
// returns every entry written by the signed in user with newest first
import { getCollection, ENTRIES_COLLECTION } from "@/db";
import getUserId from "@/lib/getUserId";
import type { EntryProps } from "@/type/EntryProps";

export default async function getAllEntries(): Promise<EntryProps[]> {
    const userId = await getUserId();
    if (!userId) {
        return [];
    }

    const entriesCollection = await getCollection(ENTRIES_COLLECTION);
    const data = await entriesCollection.find({ authorId: userId }).toArray();

    // turn database documents into EntryProps
    const entries: EntryProps[] = data.map((e) => ({
        _id: e._id.toHexString(),
        authorId: e.authorId,
        locationId: e.locationId,
        visitDate: e.visitDate,
        description: e.description,
        photos: e.photos,
        collectionId: e.collectionId,
        createdAt: e.createdAt,
        updatedAt: e.updatedAt,
    }));

    return entries.reverse();
}
