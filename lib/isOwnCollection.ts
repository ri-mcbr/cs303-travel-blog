// written by Teague
// true if the collection exists and belongs to this user
import { ObjectId } from "mongodb";
import { getCollection, COLLECTIONS_COLLECTION } from "@/db";

export default async function isOwnCollection(userId: string, collectionId: string): Promise<boolean> {
    if (!ObjectId.isValid(collectionId)) {
        return false;
    }

    const collectionsCollection = await getCollection(COLLECTIONS_COLLECTION);
    const data = await collectionsCollection.findOne({
        _id: new ObjectId(collectionId),
        authorId: userId,
    });

    return data !== null;
}
