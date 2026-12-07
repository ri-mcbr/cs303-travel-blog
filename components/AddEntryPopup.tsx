// written by Chasen

"use client"

import { useState } from "react";

import type { AddEntryPopupProps } from "@/type/PopupProps";

const textStyle = "text-neutral-900";
const inputStyle = "block w-full rounded border";

export default function AddEntryPopup({ collections }: AddEntryPopupProps) {

    const [query, setQuery] = useState("");
    const [locationId, setLocationId] = useState("");

    const searchTerm = query.trim().toLowerCase();
    const matchingLocations: any[] = [];

    return (
        <form
            //onSubmit={() => createNewEntry()}
            className="flex flex-col w-lg rounded-sm bg-taupe-100 border-2 border-taupe-400 gap-2 p-2"
        >
            <p className="text-sm text-mauve-500">Create new entry</p>

            <label className={textStyle}>
                Search locations
                <input
                    required
                    type="text"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value)
                        setLocationId("");
                    }}
                    placeholder="Search for Boston, New York..."
                    className={inputStyle}/>
            </label>

            {/* Use select and option to select an option from a list */}
            <label className={textStyle}>
                Location
                <select
                    required
                    value={locationId}
                    onChange={(e) => {setLocationId(e.target.value)}}
                    className={inputStyle}
                >
                    <option value="">
                        {matchingLocations.length > 0 ? "Select a location" : "No matching locations"}
                    </option>
                    {matchingLocations.map((location) => (
                        <option key={location._id} value={location._id}>
                            {location.placeName}
                        </option>
                    ))}
                </select>
            </label>

            <div className="flex flex-row justify-between">

                <label className={textStyle}>
                    Date
                    <input type="date" name="visitDate" className={inputStyle}/>
                </label>

                <label className={textStyle}>
                    Collection
                    <select name="collectionId" className={inputStyle}>
                        <option value="">No collection</option>
                        {collections.map((collection) => (
                            <option key={collection._id} value={collection._id}>{collection.name}</option>
                        ))}
                    </select>
                </label>

            </div>

            <label className={textStyle}>
                Description
                <textarea name="description" rows={3} className={inputStyle}/>
            </label>

            <button
                type="submit"
                disabled={!locationId}
                className="rounded-sm bg-mauve-500 hover:bg-mauve-400 text-taupe-100 px-2 cursor-pointer"
            >
                Save
            </button>

        </form>
    )
}