"use server";
// written by Teague
// saves a new entry for the signed in user
import { getCollection, ENTRIES_COLLECTION } from "@/db";
import getUserId from "@/lib/getUserId";
import checkEntryInput from "@/lib/checkEntryInput";
import isOwnCollection from "@/lib/isOwnCollection";
import findOrCreateLocation from "@/lib/findOrCreateLocation";
import type { EntryInput } from "@/type/EntryInput";

export default async function createEntry(input: EntryInput): Promise<{ error: string, entryId: string }> {
    const userId = await getUserId();
    if (!userId) {
        return { error: "Please log in first", entryId: "" };
    }

    // check again on server
    const inputError = checkEntryInput(input);
    if (inputError !== "") {
        return { error: inputError, entryId: "" };
    }
    if (input.collectionId !== "" && !(await isOwnCollection(userId, input.collectionId))) {
        return { error: "That collection doesn't exist", entryId: "" };
    }

    const locationId = await findOrCreateLocation(input.placeName.trim(), input.lat, input.lng);
    const now = new Date().toISOString();

    const entriesCollection = await getCollection(ENTRIES_COLLECTION);
    const res = await entriesCollection.insertOne({
        authorId: userId,
        locationId: locationId,
        visitDate: input.visitDate === "" ? null : input.visitDate,
        description: input.description.trim(),
        photos: [],
        collectionId: input.collectionId === "" ? null : input.collectionId,
        createdAt: now,
        updatedAt: now,
    });
    if (!res.acknowledged) {
        return { error: "DB insert failure", entryId: "" };
    }

    return { error: "", entryId: res.insertedId.toHexString() };
}
