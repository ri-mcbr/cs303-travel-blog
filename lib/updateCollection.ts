// written by Riley
"use server";

import { ObjectId } from "mongodb";
import { getCollection, COLLECTIONS_COLLECTION } from "@/db";
import getUserId from "@/lib/getUserId";
import isOwnCollection from "@/lib/isOwnCollection";

type CollectionInput = {
    name: string;
    description: string;
    color: string;
};

export default async function updateCollection(collectionId: string, input: CollectionInput): Promise<string> {
    const userId = await getUserId();
    if (!userId) {
        return "Please log in first";
    }

    if (!ObjectId.isValid(collectionId) || !(await isOwnCollection(userId, collectionId))) {
        return "Collection not found";
    }

    // validate input on the server
    if (input.name.trim() === "") {
        return "Please enter a collection name";
    }
    if (input.name.trim().length > 100) {
        return "Collection name too long (100 characters max)";
    }
    if (input.description.length > 1000) {
        return "Description too long (1000 characters max)";
    }
    if (!/^#[0-9A-Fa-f]{6}$/.test(input.color)) {
        return "Please select a valid collection color";
    }

    const collectionsCollection = await getCollection(COLLECTIONS_COLLECTION);

    const res = await collectionsCollection.updateOne(
        {
            _id: new ObjectId(collectionId),
            authorId: userId,
        },
        {
            $set: {
                name: input.name.trim(),
                description: input.description.trim(),
                color: input.color,
                updatedAt: new Date().toISOString(),
            }
        }
    );

    if (res.matchedCount === 0) {
        return "Collection not found";
    }

    return "";
}