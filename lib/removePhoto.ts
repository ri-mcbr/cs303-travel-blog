"use server";
// written by Teague
// removes one photo from an entry and deletes the photo itself
import { ObjectId } from "mongodb";
import { getCollection, ENTRIES_COLLECTION, PHOTOS_COLLECTION } from "@/db";
import getUserId from "@/lib/getUserId";
import type { PhotoRef } from "@/type/PhotoProps";

export default async function removePhoto(entryId: string, photoId: string): Promise<string> {
    const userId = await getUserId();
    if (!userId) {
        return "Please log in first";
    }
    if (!ObjectId.isValid(entryId) || !ObjectId.isValid(photoId)) {
        return "Photo not found";
    }

    const entriesCollection = await getCollection(ENTRIES_COLLECTION);
    const entry = await entriesCollection.findOne({ _id: new ObjectId(entryId), authorId: userId });
    if (!entry) {
        return "Entry not found";
    }

    // keep all photos except the removed one
    const oldPhotos: PhotoRef[] = entry.photos;
    const photos: PhotoRef[] = [];
    for (const photo of oldPhotos) {
        if (photo.photoId !== photoId) {
            photo.order = photos.length;
            photos.push(photo);
        }
    }
    await entriesCollection.updateOne(
        { _id: entry._id },
        { $set: { photos: photos, updatedAt: new Date().toISOString() } }
    );

    const photosCollection = await getCollection(PHOTOS_COLLECTION);
    await photosCollection.deleteOne({ _id: new ObjectId(photoId), authorId: userId });

    return "";
}
