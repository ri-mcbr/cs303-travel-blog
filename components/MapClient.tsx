// written by Chasen
"use client";

import type { EntryProps, EntryPropsFull } from "@/type/EntryProps";
import type { LocationProps } from "@/type/LocationProps";
import dynamic from "next/dynamic";


const TravelMapClient = dynamic(() => import("././TravelMap"), {
    ssr: false,
});

export default function MapClient({ inputEntries, inputLocations }: { inputEntries: EntryProps[], inputLocations: LocationProps[] }) {

    // add location names, coordinates to props
    const entries: EntryPropsFull[] = [];
    const locations = inputLocations;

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