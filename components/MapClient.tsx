// written by Chasen
// leaflet documentation: https://leafletjs.com/index.html
"use client";

import type { EntryPropsFull } from "@/type/EntryProps";
import type { MapClientProps } from "@/type/MapProps";

import dynamic from "next/dynamic";

const TravelMapClient = dynamic(() => import("././TravelMap"), {
    ssr: false,
});

export default function MapClient({
                                      inputEntries,
                                      locations,
                                      collections
                                  }: MapClientProps) {

    // add location names, coordinates to props
    const entries: EntryPropsFull[] = [];

    // update fields for each input entry
    for (const inputEntry of inputEntries) {

        // get location data for the entry
        const location = locations.find(
            (location) => location._id === inputEntry.locationId
        );

        // no location found -> skip
        if (!location) {
            continue;
        }

        // add entry to list
        entries.push({
            ...inputEntry,
            placeName: location.placeName,
            coordinates: location.coordinates,
        });

    }

    return (
        <TravelMapClient
            entries={entries}
            collections={collections}
        />
    );
}
