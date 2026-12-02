import { MongoClient } from "mongodb";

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