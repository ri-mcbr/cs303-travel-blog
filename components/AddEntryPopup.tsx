// written by Chasen (non-functional, do not use)

"use client";

import { useState } from "react";

import type { AddEntryPopupProps } from "@/type/PopupProps";

import * as styled from "@/components/styled-components/styledComponents";

export default function AddEntryPopup({ collections }: AddEntryPopupProps) {

    const [query, setQuery] = useState("");
    const [locationId, setLocationId] = useState("");

    const matchingLocations: any[] = [];

    return (
        <styled.StyledPopupForm
            // onSubmit={() => createNewEntry()}
        >
            <styled.StyledHeading2>
                Create new entry
            </styled.StyledHeading2>

            <styled.StyledFieldLabel>
                Search locations

                <styled.StyledFieldInput
                    required
                    type="text"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setLocationId("");
                    }}
                    placeholder="Search for Boston, New York..."
                />
            </styled.StyledFieldLabel>

            <styled.StyledFieldLabel>
                Location

                <styled.StyledFieldSelect
                    required
                    value={locationId}
                    onChange={(e) => {
                        setLocationId(e.target.value);
                    }}
                >
                    <option value="">
                        {matchingLocations.length > 0
                            ? "Select a location"
                            : "No matching locations"}
                    </option>

                    {matchingLocations.map((location) => (
                        <option
                            key={location._id}
                            value={location._id}
                        >
                            {location.placeName}
                        </option>
                    ))}
                </styled.StyledFieldSelect>
            </styled.StyledFieldLabel>

            <styled.StyledPopupRow>
                <styled.StyledFieldLabel>
                    Date

                    <styled.StyledFieldInput
                        type="date"
                        name="visitDate"
                    />
                </styled.StyledFieldLabel>

                <styled.StyledFieldLabel>
                    Collection

                    <styled.StyledFieldSelect name="collectionId">
                        <option value="">No collection</option>

                        {collections.map((collection) => (
                            <option
                                key={collection._id}
                                value={collection._id}
                            >
                                {collection.name}
                            </option>
                        ))}
                    </styled.StyledFieldSelect>
                </styled.StyledFieldLabel>
            </styled.StyledPopupRow>

            <styled.StyledFieldLabel>
                Description

                <styled.StyledFieldTextarea
                    name="description"
                    rows={3}
                />
            </styled.StyledFieldLabel>

            <styled.StyledButton
                type="submit"
                disabled={!locationId}
            >
                Save
            </styled.StyledButton>

        </styled.StyledPopupForm>
    );
}
