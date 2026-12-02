// Riley
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

// the [...all] directory catches all auth routes: better-auth can then handle
// req's for stuff like login, registration, and sign-out via GET and POST.

export const { GET, POST } = toNextJsHandler(auth);