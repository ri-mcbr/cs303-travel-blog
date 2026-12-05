"use server";
// written by Teague
// deletes one of the signed in user's entries and its photos
import { ObjectId } from "mongodb";
import { getCollection, ENTRIES_COLLECTION, PHOTOS_COLLECTION } from "@/db";
import getUserId from "@/lib/getUserId";

export default async function deleteEntry(entryId: string): Promise<string> {
    const userId = await getUserId();
    if (!userId) {
        return "Please log in first";
    }
    if (!ObjectId.isValid(entryId)) {
        return "Entry not found";
    }

    const entriesCollection = await getCollection(ENTRIES_COLLECTION);
    const res = await entriesCollection.deleteOne({ _id: new ObjectId(entryId), authorId: userId });
    if (res.deletedCount === 0) {
        return "Entry not found";
    }

    const photosCollection = await getCollection(PHOTOS_COLLECTION);
    await photosCollection.deleteMany({ entryId: entryId, authorId: userId });

    return "";
}
