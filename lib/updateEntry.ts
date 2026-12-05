"use server";
// written by Teague
// saves changes to one of the signed in user's entries
import { ObjectId } from "mongodb";
import { getCollection, ENTRIES_COLLECTION } from "@/db";
import getUserId from "@/lib/getUserId";
import checkEntryInput from "@/lib/checkEntryInput";
import isOwnCollection from "@/lib/isOwnCollection";
import findOrCreateLocation from "@/lib/findOrCreateLocation";
import type { EntryInput } from "@/type/EntryInput";

export default async function updateEntry(entryId: string, input: EntryInput): Promise<string> {
    const userId = await getUserId();
    if (!userId) {
        return "Please log in first";
    }
    if (!ObjectId.isValid(entryId)) {
        return "Entry not found";
    }

    const inputError = checkEntryInput(input);
    if (inputError !== "") {
        return inputError;
    }
    if (input.collectionId !== "" && !(await isOwnCollection(userId, input.collectionId))) {
        return "That collection doesn't exist";
    }

    const locationId = await findOrCreateLocation(input.placeName.trim(), input.lat, input.lng);

    const entriesCollection = await getCollection(ENTRIES_COLLECTION);
    const res = await entriesCollection.updateOne(
        { _id: new ObjectId(entryId), authorId: userId },
        {
            $set: {
                locationId: locationId,
                visitDate: input.visitDate === "" ? null : input.visitDate,
                description: input.description.trim(),
                collectionId: input.collectionId === "" ? null : input.collectionId,
                updatedAt: new Date().toISOString(),
            }
        }
    );
    if (res.matchedCount === 0) {
        return "Entry not found";
    }

    return "";
}
