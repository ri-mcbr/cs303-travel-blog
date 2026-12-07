// written by Riley
"use server";

import { getCollection, COLLECTIONS_COLLECTION } from "@/db";
import getUserId from "@/lib/getUserId";

type CollectionInput = {
    name: string;
    description: string;
    color: string;
};

export default async function createCollection(input: CollectionInput): Promise<{ error: string, collectionId: string }> {
    const userId = await getUserId();
    if (!userId) {
        return { error: "Please log in first", collectionId: "" };
    }

    // validate input on the server
    if (input.name.trim() === "") {
        return { error: "Please enter a collection name", collectionId: "" };
    }
    if (input.name.trim().length > 100) {
        return { error: "Collection name too long (100 characters max)", collectionId: "" };
    }
    if (input.description.length > 1000) {
        return { error: "Description too long (1000 characters max)", collectionId: "" };
    }
    if (!/^#[0-9A-Fa-f]{6}$/.test(input.color)) {
        return { error: "Please select a valid collection color", collectionId: "" };
    }

    const now = new Date().toISOString();

    const collectionsCollection = await getCollection(COLLECTIONS_COLLECTION);
    const res = await collectionsCollection.insertOne({
        authorId: userId,
        name: input.name.trim(),
        description: input.description.trim(),
        color: input.color,
        createdAt: now,
        updatedAt: now,
    });

    if (!res.acknowledged) {
        return { error: "DB insert failure", collectionId: "" };
    }

    return { error: "", collectionId: res.insertedId.toHexString() };
}