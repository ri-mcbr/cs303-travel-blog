"use server";
// test-data by Chasen, database version by Teague;
// returns the signed-in user's collections
import { getCollection, COLLECTIONS_COLLECTION } from "@/db";
import getUserId from "@/lib/getUserId";
import type { CollectionProps } from "@/type/CollectionProps";

export default async function getAllCollections(): Promise<CollectionProps[]> {
    const userId = await getUserId();
    if (!userId) {
        return [];
    }

    const collectionsCollection = await getCollection(COLLECTIONS_COLLECTION);
    const data = await collectionsCollection.find({ authorId: userId }).toArray();

    const collections: CollectionProps[] = data.map((c) => ({
        _id: c._id.toHexString(),
        authorId: c.authorId,
        name: c.name,
        description: c.description,
        color: c.color,
        createdAt: c.createdAt,
        updatedAt: c.updatedAt,
    }));

    return collections;
}
