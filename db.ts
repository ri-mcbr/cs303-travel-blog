import { MongoClient, Collection } from "mongodb";

const MONGO_URI = process.env.MONGO_URI as string;

if (!MONGO_URI) {
    throw new Error("MONGO_URI environment variable is undefined");
}

let client: MongoClient | null = null;

function connect(): MongoClient {
    if (!client) {
        client = new MongoClient(MONGO_URI);
    }

    return client;
}

const mongoClient = connect();

export default mongoClient;
// added by Teague
export const ENTRIES_COLLECTION = "entries";
export const LOCATIONS_COLLECTION = "locations";
export const PHOTOS_COLLECTION = "photos";
export const COLLECTIONS_COLLECTION = "collections";

// uses the database in MONGO_URI
export async function getCollection(collectionName: string): Promise<Collection> {
    return mongoClient.db().collection(collectionName);
}
