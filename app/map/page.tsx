// written by Chasen
// some edits by Riley
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import getAllCollections from "@/lib/getAllCollections";
import getAllEntries from "@/lib/getAllEntries";
import getAllLocations from "@/lib/getAllLocations";
import MapPageClient from "@/components/MapPageClient";


export const metadata = {
    title: "Map"
};

export default async function DashboardPage() {
    // retrieves current user's session
    const session = await auth.api.getSession({
        headers: await headers()
    });

    // reroute if not logged in
    if (!session) {
        redirect("/login");
    }

    // retrieves map data
    const inputCollections = await getAllCollections();
    const inputEntries = await getAllEntries();
    const locations = await getAllLocations();

    return (
        <MapPageClient
            inputCollections={inputCollections}
            inputEntries={inputEntries}
            locations={locations}
            userName={session.user.name}
        />
    );
}