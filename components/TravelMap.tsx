// written by Chasen
"use client"

import "leaflet/dist/leaflet.css";
import { CircleMarker, MapContainer, Popup, TileLayer } from "react-leaflet";

import type { EntryPropsFull } from "@/type/EntryProps";

export default function TravelMap({entries}: {entries: EntryPropsFull[]}) {

    // one pin per location: map locationIds to a list of entries
    const entriesByLocation = new Map<string, EntryPropsFull[]>();
    for (const entry of entries) {
        const location = entriesByLocation.get(entry.locationId)
        if (!location) {
            entriesByLocation.set(entry.locationId, [entry]);
        } else {
            location.push(entry);
        }
    }

    return (
        <MapContainer
            center={[42.3501, -71.1031]}
            zoom={18}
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

                // create a pin
                return (
                    <CircleMarker
                        key={locationId}
                        center={[lat, lng]}
                        radius={8}
                        pathOptions={{ color: "white", fillColor: "blue", fillOpacity: 1 }}
                    >
                        <Popup>
                            <strong>{firstEntry.placeName}</strong>
                            <div className="">
                                {/* list of entries within pin popup */}
                                {[firstEntry, ... otherEntries].map((entry) => (
                                    <div key={entry._id} className="">
                                        <p>details here</p>
                                    </div>
                                ))}
                            </div>
                        </Popup>
                    </CircleMarker>
                )
            })}

            <CircleMarker
                center={[42.3501, -71.1031]}
                radius={8}
                pathOptions={{ color: "white", fillColor: "red", fillOpacity: 1 }}
            >
                <Popup>
                    <strong>BU Center for Computing & Data Sciences</strong>
                    <br />
                    665 Commonwealth Ave
                </Popup>
            </CircleMarker>
        </MapContainer>
    )
}