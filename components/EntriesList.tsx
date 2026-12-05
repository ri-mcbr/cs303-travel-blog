// written by Teague
"use client";
import { useState } from "react";
import styled from "styled-components";
import EntryEditor from "@/components/EntryEditor";
import getEntryPhotos from "@/lib/getEntryPhotos";
import type { EntryPropsFull } from "@/type/EntryProps";
import type { CollectionProps } from "@/type/CollectionProps";
import type { PhotoProps } from "@/type/PhotoProps";

const StyledEntriesList = styled.section`
    display: flex;
    flex-direction: column;
    gap: 1.5vw;
    font-size: calc(10px + 0.5vw);
`;

const StyledButton = styled.button`
    align-self: flex-start;
    padding: calc(6px + 0.3vw) calc(12px + 0.5vw);
    border: none;
    border-radius: 0.5vw;
    background-color: #111827;
    color: white;
    font-size: calc(10px + 0.5vw);
    cursor: pointer;

    &:hover {
        background-color: teal;
    }
`;

const StyledEntries = styled.ul`
    display: flex;
    flex-direction: column;
    gap: 1.5vw;
    padding: 0;
    list-style: none;
`;

const StyledEntry = styled.li`
    display: flex;
    flex-direction: column;
    gap: calc(4px + 0.3vw);
    padding: calc(12px + 1vw);
    background-color: white;
    border: 1px solid gray;
    border-radius: 1vw;

    & h2 {
        font-size: calc(14px + 0.6vw);
        color: #111827;
    }

    & p:first-of-type {
        color: darkslategray;
    }
`;

export default function EntriesList({ entries, collections }: { entries: EntryPropsFull[], collections: CollectionProps[] }) {
    // true while the editor is open for a brand new entry
    const [creating, setCreating] = useState(false);
    // the entry open in the editor, or null when nothing is being edited
    const [editingEntry, setEditingEntry] = useState<EntryPropsFull | null>(null);
    // that entry's photos, loaded when Edit is clicked
    const [editingPhotos, setEditingPhotos] = useState<PhotoProps[]>([]);
    // id of the entry whose photos are loading, so its button can say "Opening..."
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
        <StyledEntriesList>
            <StyledButton type="button" onClick={() => setCreating(true)}>+ New entry</StyledButton>

            {entries.length === 0 ? <p>No entries found.</p> : null}

            <StyledEntries>
                {entries.map((entry) => (
                    <StyledEntry key={entry._id}>
                        <h2>{entry.placeName}</h2>
                        {/* visitDate looks like "2026-04-10T07:15", swapping the T for a space makes it readable */}
                        <p>{entry.visitDate ? `Visited ${entry.visitDate.replace("T", " ")}` : "No visit date"} &middot; {getCollectionName(entry.collectionId)}</p>
                        <p>{shortDescription(entry.description)}</p>
                        <p>{entry.photos ? entry.photos.length : 0} photo(s)</p>
                        <StyledButton type="button" onClick={() => openEditor(entry)} disabled={openingId === entry._id}>
                            {openingId === entry._id ? "Opening..." : "Edit"}
                        </StyledButton>
                    </StyledEntry>
                ))}
            </StyledEntries>

            {creating ? (
                <EntryEditor existingPhotos={[]} collections={collections} onClose={closeEditor}/>
            ) : null}
            {editingEntry ? (
                <EntryEditor entry={editingEntry} existingPhotos={editingPhotos} collections={collections} onClose={closeEditor}/>
            ) : null}
        </StyledEntriesList>
    );
}
