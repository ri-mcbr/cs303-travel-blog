"use server";
// written by Teague
// loads an entry's photos to be displayed
import { ObjectId } from "mongodb";
import { getCollection, ENTRIES_COLLECTION, PHOTOS_COLLECTION } from "@/db";
import getUserId from "@/lib/getUserId";
import type { PhotoProps, PhotoRef } from "@/type/PhotoProps";

export default async function getEntryPhotos(entryId: string): Promise<PhotoProps[]> {
    const userId = await getUserId();
    if (!userId || !ObjectId.isValid(entryId)) {
        return [];
    }

    const entriesCollection = await getCollection(ENTRIES_COLLECTION);
    const entry = await entriesCollection.findOne({ _id: new ObjectId(entryId), authorId: userId });
    if (!entry) {
        return [];
    }

    const photosCollection = await getCollection(PHOTOS_COLLECTION);
    const photoRefs: PhotoRef[] = entry.photos;
    const photos: PhotoProps[] = [];

    // load each photo in order
    for (const photoRef of photoRefs) {
        const data = await photosCollection.findOne({ _id: new ObjectId(photoRef.photoId), authorId: userId });
        if (data) {
            photos.push({ photoId: photoRef.photoId, dataUrl: data.dataUrl });
        }
    }

    return photos;
}
