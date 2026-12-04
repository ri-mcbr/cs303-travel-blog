import dummyCollections from "@/dummy/dummyCollections.json";
// import getCollection, { POSTS_COLLECTION } from "@/db";
// import { getRedisClient } from "@/redis";
import type { CollectionProps } from "@/type/CollectionProps";

// const CACHE_KEY = "all_posts";

export default async function getAllPosts(): Promise<CollectionProps[]> {

    const collections = await dummyCollections;

    // const redis = await getRedisClient();
    // const cached = await redis.get(CACHE_KEY);
    //
    // if (cached) {
    //     console.log("Cache Hit");
    //     return JSON.parse(cached);
    // }
    //
    // console.log("Cache Miss");
    //
    // const postsCollection = await getCollection("POSTS_COLLECTION");
    // const data = await postsCollection.find().toArray();
    //
    // const posts: PostProps[] = data.map((p) => ({
    //     id: p._id.toHexString(),
    //     title: p.title,
    //     content: p.content,
    //     upvotes: p.upvotes,
    //     downvotes: p.downvotes,
    // }));
    //
    // const reversed = posts.reverse();
    //
    // await redis.set(CACHE_KEY, JSON.stringify(reversed), {
    //     EX: 60,
    // });
    //
    // return reversed;

    return collections;
}