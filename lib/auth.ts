import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import client from "@/db";

export const auth = betterAuth({
    baseURL: {
        allowedHosts: [
            "travel-blog.com",
            "www.travel-blog.com",
            "*.vercel.app",
        ],
        protocol: "https",
        fallback: "https://travel-blog.com",
    },

    appName: "Travel Blog",

    database: mongodbAdapter(client.db(), {
        client,
    }),

    emailAndPassword: {
        enabled: true,
        minPasswordLength: 8,
        maxPasswordLength: 128,
        requireEmailVerification: false,
    },
});