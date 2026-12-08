// written by Chasen
"use client";

import "leaflet/dist/leaflet.css";

import {
    CircleMarker,
    MapContainer,
    Popup,
    TileLayer
} from "react-leaflet";

import type { MapProps } from "@/type/MapProps";
import type { EntryPropsFull } from "@/type/EntryProps";
import type { CollectionStateProps } from "@/type/CollectionProps";

import EntryPhotos from "@/components/EntryPhotos";

import * as styled from "@/components/styled-components/styledComponents";

export default function TravelMap({
                                      entries,
                                      collections
                                  }: MapProps) {

    // map collection IDs to collections
    const collectionData = new Map<string, CollectionStateProps>(
        collections.map((collection) => [
            collection._id,
            collection
        ] as const)
    );

    // one pin per location:
    // map locationIds to a list of entries;
    // if no visible entries, do not include
    const entriesByLocation = new Map<string, EntryPropsFull[]>();

    for (const entry of entries) {

        // do not include entries that are not visible
        const { collectionId } = entry;

        if (collectionId && !collectionData.get(collectionId)?.isVisible) {
            continue;
        }

        // add entry to its associated location
        const location = entriesByLocation.get(entry.locationId);

        if (!location) {

            entriesByLocation.set(entry.locationId, [entry]);

        } else {

            location.push(entry);

        }

    }

    return (
        <MapContainer
            center={[30, 15]}
            zoom={2}
            style={{
                height: "100%",
                width: "100%"
            }}
        >

            <TileLayer
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            {Array.from(
                entriesByLocation,
                ([locationId, [firstEntry, ...otherEntries]]) => {

                    // for each location, do the following:
                    // the array of entries is cast to [firstEntry, ...otherEntries]

                    if (!firstEntry) {
                        return null;
                    }

                    const { lat, lng } = firstEntry.coordinates;

                    // get the color of the first entry's collection
                    const thisCollection = firstEntry.collectionId
                        ? collectionData.get(firstEntry.collectionId)
                        : undefined;

                    // create a pin
                    return (
                        <CircleMarker
                            key={locationId}
                            center={[lat, lng]}
                            radius={8}
                            pathOptions={{
                                color: "white",
                                fillColor: thisCollection?.color ?? "blue",
                                fillOpacity: 1,
                            }}
                        >

                            <Popup
                                className="[&_.leaflet-popup-content]:mx-3! [&_.leaflet-popup-content]:my-2!"
                                maxWidth={300}
                                maxHeight={400}
                            >

                                <styled.StyledMapPopup>

                                    <styled.StyledMapPopupHeader>

                                        <h2>
                                            {firstEntry.placeName}
                                        </h2>

                                        <p>
                                            {firstEntry.coordinates.lat}{" "}
                                            {firstEntry.coordinates.lng}
                                        </p>

                                    </styled.StyledMapPopupHeader>

                                    <styled.StyledMapPopupEntries>

                                        {/* list of entries within pin popup */}

                                        {[firstEntry, ...otherEntries].map((entry) => (

                                            <styled.StyledMapPopupEntry key={entry._id}>

                                                <styled.StyledMapPopupMeta>

                                                    {entry.visitDate != null && (
                                                        <p>
                                                            {entry.visitDate}
                                                        </p>
                                                    )}

                                                    {entry.collectionId && (
                                                        <p>
                                                            {collectionData.get(entry.collectionId)?.name ?? "Unknown collection"}
                                                        </p>
                                                    )}

                                                </styled.StyledMapPopupMeta>

                                                {entry.description && (
                                                    <p>
                                                        {entry.description}
                                                    </p>
                                                )}

                                                {entry.photos && entry.photos.length > 0 && (
                                                    <EntryPhotos entryId={entry._id} />
                                                )}

                                                {/*
                                                <button type="button">
                                                    View
                                                </button>
                                                */}

                                            </styled.StyledMapPopupEntry>

                                        ))}

                                    </styled.StyledMapPopupEntries>

                                </styled.StyledMapPopup>

                            </Popup>

                        </CircleMarker>
                    );

                }
            )}

        </MapContainer>
    );
}
