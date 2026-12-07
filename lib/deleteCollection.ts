// written by Riley
"use server";

import { ObjectId } from "mongodb";
import { getCollection, COLLECTIONS_COLLECTION, ENTRIES_COLLECTION } from "@/db";
import getUserId from "@/lib/getUserId";

export default async function deleteCollection(collectionId: string): Promise<string> {
    const userId = await getUserId();
    if (!userId) {
        return "Please log in first";
    }

    if (!ObjectId.isValid(collectionId)) {
        return "Collection not found";
    }

    const collectionsCollection = await getCollection(COLLECTIONS_COLLECTION);
    const entriesCollection = await getCollection(ENTRIES_COLLECTION);

    // confirm that the collection belongs to the signed-in user
    const collection = await collectionsCollection.findOne({
        _id: new ObjectId(collectionId),
        authorId: userId,
    });

    if (!collection) {
        return "Collection not found";
    }

    // remove the collection association without deleting its entries
    await entriesCollection.updateMany(
        {
            authorId: userId,
            collectionId: collectionId,
        },
        {
            $set: {
                collectionId: null,
                updatedAt: new Date().toISOString(),
            }
        }
    );

    // delete the collection itself
    const res = await collectionsCollection.deleteOne({
        _id: collection._id,
        authorId: userId,
    });

    if (res.deletedCount === 0) {
        return "Collection could not be deleted";
    }

    return "";
}