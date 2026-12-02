import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import client from "@/db";

export const auth = betterAuth({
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