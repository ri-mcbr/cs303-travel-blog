// written by Chasen

import type { EntryProps, EntryPropsFull } from "@/type/EntryProps";
import dynamic from "next/dynamic";

import getAllLocations from "@/lib/getAllLocations";

const TravelMapClient = dynamic(() => import("././TravelMap"), {
    ssr: false,
});

export default async function MapClient({ inputEntries }: { inputEntries: EntryProps[] }) {

    // add location names, coordinates to props
    const entries: EntryPropsFull[] = [];
    const locations = await getAllLocations();

    // update fields for each input entry
    for (const inputEntry of inputEntries) {

        // get location data for the entry
        const location = locations.find((location) => location._id === inputEntry.locationId);

        // no location found -> skip
        if (!location) {
            continue;
        }

        // add entry to list
        entries.push({
            ...inputEntry,
            placeName: location.placeName,
            coordinates: location.coordinates,
        })
    }

    return (<TravelMapClient entries={entries}/>);
}