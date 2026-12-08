// written by Teague
"use client";

import { useState } from "react";

import EntryEditor from "@/components/EntryEditor";
import getEntryPhotos from "@/lib/getEntryPhotos";

import type { EntryPropsFull } from "@/type/EntryProps";
import type { CollectionProps } from "@/type/CollectionProps";
import type { PhotoProps } from "@/type/PhotoProps";

import * as styled from "@/components/styled-components/styledComponents";

export default function EntriesList({
                                        entries,
                                        collections
                                    }: {
    entries: EntryPropsFull[],
    collections: CollectionProps[]
}) {

    // true while the editor is open for a brand new entry
    const [creating, setCreating] = useState(false);

    // the entry open in the editor, or null when nothing is being edited
    const [editingEntry, setEditingEntry] = useState<EntryPropsFull | null>(null);

    // that entry's photos, loaded when Edit is clicked
    const [editingPhotos, setEditingPhotos] = useState<PhotoProps[]>([]);

    // id of the entry whose photos are loading
    const [openingId, setOpeningId] = useState("");

    async function openEditor(entry: EntryPropsFull) {

        setOpeningId(entry._id);

        try {

            setEditingPhotos(await getEntryPhotos(entry._id));
            setEditingEntry(entry);

        } catch (err) {

            console.error(err);

        } finally {

            setOpeningId("");

        }
    }

    function closeEditor() {

        setCreating(false);
        setEditingEntry(null);
        setEditingPhotos([]);

    }

    // show the collection's name instead of its id
    function getCollectionName(collectionId: string | null): string {

        for (const collection of collections) {

            if (collection._id === collectionId) {
                return collection.name;
            }

        }

        return "No collection";
    }

    // the summary only shows the first 150 characters of the description
    function shortDescription(description: string | undefined): string {

        if (!description) {
            return "No description";
        }

        if (description.length > 150) {
            return `${description.slice(0, 150)}...`;
        }

        return description;
    }

    return (
        <styled.StyledSection>

            <styled.StyledButton
                type="button"
                onClick={() => setCreating(true)}
            >
                + New entry
            </styled.StyledButton>

            {entries.length === 0 ? (
                <styled.StyledEmptyMessage>
                    No entries found.
                </styled.StyledEmptyMessage>
            ) : null}

            <styled.StyledEntries>

                {entries.map((entry) => (

                    <styled.StyledEntry key={entry._id}>

                        <h2>{entry.placeName}</h2>

                        <styled.StyledEntryMeta>
                            {entry.visitDate
                                ? `Visited ${entry.visitDate.replace("T", " ")}`
                                : "No visit date"}
                            {" · "}
                            {getCollectionName(entry.collectionId)}
                        </styled.StyledEntryMeta>

                        <p>
                            {shortDescription(entry.description)}
                        </p>

                        <styled.StyledEntryMeta>
                            {entry.photos ? entry.photos.length : 0} photo(s)
                        </styled.StyledEntryMeta>

                        <styled.StyledEntryActions>

                            <styled.StyledButton
                                type="button"
                                onClick={() => openEditor(entry)}
                                disabled={openingId === entry._id}
                            >
                                {openingId === entry._id
                                    ? "Opening..."
                                    : "Edit"}
                            </styled.StyledButton>

                        </styled.StyledEntryActions>

                    </styled.StyledEntry>

                ))}

            </styled.StyledEntries>

            {creating ? (
                <EntryEditor
                    existingPhotos={[]}
                    collections={collections}
                    onClose={closeEditor}
                />
            ) : null}

            {editingEntry ? (
                <EntryEditor
                    entry={editingEntry}
                    existingPhotos={editingPhotos}
                    collections={collections}
                    onClose={closeEditor}
                />
            ) : null}

        </styled.StyledSection>
    );
}
