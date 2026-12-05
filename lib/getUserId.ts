// written by Teague
// returns the signed in user's id or null (if nobody is signed in)
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function getUserId(): Promise<string | null> {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if (!session) {
        return null;
    }
    return session.user.id;
}
