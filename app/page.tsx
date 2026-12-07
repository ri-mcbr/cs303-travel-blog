// written by Riley
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";


export default async function HomePage() {
  // if session, go to dashboard; otherwise, login
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (session) {
    redirect("/dashboard");
  }
  redirect("/login");
}