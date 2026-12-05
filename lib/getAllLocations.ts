"use server";
// test-data by Chasen, database version by Teague;
// returns the locations that the signed in user has entries at,
// locations get made by findOrCreateLocation upon entry saving
import { getCollection, ENTRIES_COLLECTION, LOCATIONS_COLLECTION } from "@/db";
import getUserId from "@/lib/getUserId";
import type { LocationProps } from "@/type/LocationProps";

export default async function getAllLocations(): Promise<LocationProps[]> {
    const userId = await getUserId();
    if (!userId) {
        return [];
    }

    // ids of written about places
    const entriesCollection = await getCollection(ENTRIES_COLLECTION);
    const entries = await entriesCollection.find({ authorId: userId }).toArray();
    const usedLocationIds: string[] = entries.map((e) => e.locationId);

    const locationsCollection = await getCollection(LOCATIONS_COLLECTION);
    const data = await locationsCollection.find().toArray();
    const locations: LocationProps[] = [];
    for (const l of data) {
        const id = l._id.toHexString();
        if (usedLocationIds.includes(id)) {
            locations.push({ _id: id, placeName: l.placeName, coordinates: l.coordinates });
        }
    }

    return locations;
}
