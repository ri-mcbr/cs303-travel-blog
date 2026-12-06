// written by Chasen
"use client"

import "leaflet/dist/leaflet.css";
import { CircleMarker, MapContainer, Popup, TileLayer } from "react-leaflet";

import type { MapProps } from "@/type/MapProps";
import type { EntryPropsFull } from "@/type/EntryProps";
import type { CollectionStateProps } from "@/type/CollectionProps";

const textClass = "text-neutral-900 m-0! p-0!";
const greyText = "text-mauve-400 m-0! p-0!";

export default function TravelMap({ entries, collections }: MapProps) {

    // map collection IDs to collections
    const collectionData= new Map<string, CollectionStateProps>(
        collections.map((collection) => [collection._id, collection] as const)
    );

    // one pin per location: map locationIds to a list of entries; if no visible entries, do not include
    const entriesByLocation = new Map<string, EntryPropsFull[]>();
    for (const entry of entries) {

        // do not include entries that are not visible
        const { collectionId } = entry;
        if (collectionId && !collectionData.get(collectionId)?.isVisible) {
            continue;
        }

        // add entry to its associated location
        const location = entriesByLocation.get(entry.locationId)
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
            style={{ height: "100%", width: "100%" }}
        >
            <TileLayer
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            {Array.from(entriesByLocation, ([locationId, [firstEntry, ... otherEntries]]) => {
                // for each location, do the following:
                // the array of entries is cast to [firstEntry, ... otherEntries]

                if (!firstEntry) {
                    return null;
                }

                const { lat, lng } = firstEntry.coordinates;

                // get the color of the first entry's collection
                const thisCollection = firstEntry.collectionId ? collectionData.get(firstEntry.collectionId) : undefined;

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
                            minWidth={320}
                            maxWidth={320}
                            maxHeight={540}
                            className="[&_.leaflet-popup-content]:mx-3! [&_.leaflet-popup-content]:my-2!"
                        >
                            <div className="flex flex-col border-b border-mauve-400 pb-2">
                                <h2 className="text-lg m-0 font-semibold">{firstEntry.placeName}</h2>
                                <p className={greyText}>{firstEntry.coordinates.lat + " " + firstEntry.coordinates.lng}</p>
                            </div>
                            <div className="flex flex-col gap-4">
                                {/* list of entries within pin popup */}
                                {[firstEntry, ... otherEntries].map((entry) => (
                                    <div key={entry._id} className="flex flex-col border-t border-mauve-400 pt-4! gap-2">
                                        <div className="flex flex-row gap-2">
                                            {entry.visitDate != null && <p className={greyText}>{entry.visitDate}</p>}
                                            {entry.collectionId &&
                                                <p className={greyText}>
                                                    {collectionData.get(entry.collectionId)?.name ?? "Unknown collection"}
                                                </p>
                                            }
                                        </div>
                                        {entry.description && <p className={textClass}>{entry.description}</p>}
                                        {entry.photos && <div className="flex flex-row gap-1">
                                            {entry.photos.map(photo => (
                                                <div
                                                    key={photo.photoId}
                                                    className="border p-1"
                                                >
                                                    <img/>
                                                    <p className={textClass}>{photo.caption}</p>
                                                </div>
                                            ))}
                                        </div>}
                                        <button>View</button>
                                    </div>
                                ))}
                            </div>
                        </Popup>
                    </CircleMarker>
                )
            })}
        </MapContainer>
    )
}