// written by Chasen

import getAllCollections from "@/lib/getAllCollections";
import getAllEntries from "@/lib/getAllEntries";
import getAllLocations from "@/lib/getAllLocations";
import MapPageClient from "@/components/MapPageClient";

export default async function MapPage() {

    const inputCollections = await getAllCollections();
    const inputEntries = await getAllEntries();
    const locations = await getAllLocations();

    return (
        <MapPageClient inputCollections={inputCollections} inputEntries={inputEntries} locations={locations}/>
    )
}