// written by Teague
import { getCollection, LOCATIONS_COLLECTION } from "@/db";

export default async function findOrCreateLocation(placeName: string, lat: number, lng: number): Promise<string> {
    const locationsCollection = await getCollection(LOCATIONS_COLLECTION);

    const existing = await locationsCollection.findOne({
        placeName: placeName,
        "coordinates.lat": lat,
        "coordinates.lng": lng,
    });
    if (existing) {
        return existing._id.toHexString();
    }

    const res = await locationsCollection.insertOne({
        placeName: placeName,
        coordinates: { lat: lat, lng: lng },
    });
    return res.insertedId.toHexString();
}
