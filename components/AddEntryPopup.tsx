// written by Chasen

import { useState, type FormEvent } from "react";

import type { AddEntryPopupProps, LocationSearchResultProps } from "@/type/PopupProps";
import updateEntry from "@/lib/updateEntry";

const textStyle = "text-neutral-900";
const inputStyle = "block w-full rounded border";

export default function AddEntryPopup({ collections }: AddEntryPopupProps) {

    const [query, setQuery] = useState("");
    const [selectedResultId, setSelectedResultId] = useState("");
    const [matchingLocations, setMatchingLocations] = useState<LocationSearchResultProps[]>([]);

    // for tracking ongoing actions and errors
    const [hasSearched, setHasSearched] = useState(false);
    const [isSearching, setIsSearching] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    // fetch locations with search query
    async function searchLocations() {
        const term = query.trim();
        // do not search if no query or any other actions ongoing
        if (!term || isSearching || isSaving) {
            return;
        }

        setIsSearching(true);
        setHasSearched(false);
        setError("");
        setSelectedResultId("");
        setMatchingLocations([]);

        try {
            // Nominatim API: https://nominatim.org/release-docs/latest/api/Overview/
            const response = await fetch(`/api/locations/search?q=${encodeURIComponent(term)}`);
            if (!response.ok) {
                throw new Error("Location search failed");
            }

            const jsonData: LocationSearchResultProps[] = await response.json();
            setMatchingLocations(jsonData);
        } catch {
            setError("Location search failed. Try again.");
        } finally {
            setIsSearching(false);
        }
    }

    // handle submit: save to database
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {

        // prevents the browser from submitting form and navigating away
        event.preventDefault();

        // do not submit multiple saves
        if (isSaving) {
            return;
        }

        const form = event.currentTarget;
        const location = matchingLocations.find(
            (result) => result.id === selectedResultId
        )

        if (!location) {
            setError("Location is a required field.");
            return;
        }

        const data = new FormData(form);
        const date = String(data.get("visitDate") ?? "");
        const collectionId = String(data.get("collectionId") ?? "");
        const description = String(data.get("description") ?? "").trim();

        // all information is valid -> save
        setError("");
        setIsSaving(true);

        try {

            await updateEntry({
                location,
                visitDate: date ? new Date(date) : null,
                collectionId: collectionId || null,
                ...(description ? {description} : {}),
            })

            form.reset();
            setQuery("");
            setSelectedResultId("");
            setMatchingLocations([]);
            setHasSearched(false);

            // closes the popup by accessing parent
            form.closest<HTMLElement>("[popover]")?.hidePopover();

        } catch {
            setError("Could not save entry. Try again.");
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col w-lg rounded-sm bg-taupe-100 border-2 border-taupe-400 gap-2 p-2"
        >
            <p className="text-sm text-mauve-500">Create new entry</p>

            <div className="flex flex-row">

                <label className={textStyle}>
                    Search locations
                    <input
                        required
                        type="text"
                        value={query}
                        disabled={isSearching || isSaving}
                        onChange={(e) => {
                            setQuery(e.target.value)
                            setSelectedResultId("");
                            setMatchingLocations([]);
                            setHasSearched(false);
                            setError("");
                        }}
                        placeholder="Search for Boston, New York..."
                        className={inputStyle}/>
                </label>

                <button
                    type="button"
                    onClick={searchLocations}
                    disabled={!query.trim() || isSearching || isSaving}
                    className=""
                >
                    Search
                </button>

            </div>

            {/* Use select and option to select an option from a list */}
            <label className={textStyle}>
                Location
                <select
                    required
                    value={selectedResultId}
                    disabled={isSearching || isSaving || matchingLocations.length === 0}
                    onChange={(e) => setSelectedResultId(e.target.value)}
                    className={inputStyle}
                >
                    <option value="">
                        {matchingLocations.length > 0 ? "Showing search results for " + {query} : "No matching locations for " + {query}}
                    </option>
                    {matchingLocations.map((location) => (
                        <option key={location.id} value={location.id}>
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

            {error && <p className="text-sm text-red-500">{error}</p>}

            <button
                type="submit"
                disabled={!selectedResultId || isSaving}
                className="rounded-sm bg-mauve-500 hover:bg-mauve-400 text-taupe-100 px-2 cursor-pointer"
            >
                Save
            </button>

        </form>
    )
}