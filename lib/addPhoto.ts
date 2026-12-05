"use server";
// written by Teague
// adds one photo to the end of an entry's photo list
import { ObjectId } from "mongodb";
import { getCollection, ENTRIES_COLLECTION, PHOTOS_COLLECTION } from "@/db";
import getUserId from "@/lib/getUserId";
import { MAX_PHOTO_SIZE } from "@/lib/maxPhotoSize";
import type { PhotoRef } from "@/type/PhotoProps";

export default async function addPhoto(entryId: string, formData: FormData): Promise<string> {
    const userId = await getUserId();
    if (!userId) {
        return "Please log in first";
    }
    if (!ObjectId.isValid(entryId)) {
        return "Entry not found";
    }

    const photo = formData.get("photo");
    if (!(photo instanceof File)) {
        return "No photo was sent";
    }
    if (!photo.type.startsWith("image/")) {
        return "Photos must be image files";
    }
    if (photo.size > MAX_PHOTO_SIZE) {
        return "Each photo must be 3 MB or smaller";
    }

    const entriesCollection = await getCollection(ENTRIES_COLLECTION);
    const entry = await entriesCollection.findOne({ _id: new ObjectId(entryId), authorId: userId });
    if (!entry) {
        return "Entry not found";
    }

    // convert file bytes to data URL (for image src)
    const bytes = Buffer.from(await photo.arrayBuffer());
    const dataUrl = `data:${photo.type};base64,${bytes.toString("base64")}`;

    const photosCollection = await getCollection(PHOTOS_COLLECTION);
    const res = await photosCollection.insertOne({
        authorId: userId,
        entryId: entryId,
        dataUrl: dataUrl,
    });
    if (!res.acknowledged) {
        return "DB insert failure";
    }

    const photoId = res.insertedId.toHexString();
    const photos: PhotoRef[] = entry.photos;
    photos.push({
        photoId: photoId,
        storageKey: photoId,
        order: photos.length,
        caption: null,
    });
    await entriesCollection.updateOne(
        { _id: entry._id },
        { $set: { photos: photos, updatedAt: new Date().toISOString() } }
    );

    return "";
}
