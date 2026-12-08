// written by Riley

"use client";

import { useState } from "react";

import createCollection from "@/lib/createCollection";
import updateCollection from "@/lib/updateCollection";

import type { CollectionProps } from "@/type/CollectionProps";

import * as styled from "@/components/styled-components/styledComponents";

type CollectionEditorProps = {
    collection?: CollectionProps;
    onClose: () => void;
};

export default function CollectionEditor({
                                             collection,
                                             onClose
                                         }: CollectionEditorProps) {

    const [name, setName] = useState(collection?.name ?? "");
    const [description, setDescription] = useState(collection?.description ?? "");
    const [color, setColor] = useState(collection?.color ?? "#2A9D8F");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    async function save() {

        setError("");

        if (name.trim() === "") {
            setError("Please enter a collection name");
            return;
        }

        if (name.trim().length > 100) {
            setError("Collection name too long (100 characters max)");
            return;
        }

        if (description.length > 1000) {
            setError("Description too long (1000 characters max)");
            return;
        }

        setSaving(true);

        try {

            if (collection) {

                const message = await updateCollection(collection._id, {
                    name,
                    description,
                    color,
                });

                if (message !== "") {
                    setError(message);
                    return;
                }

            } else {

                const result = await createCollection({
                    name,
                    description,
                    color,
                });

                if (result.error !== "") {
                    setError(result.error);
                    return;
                }

            }

            onClose();

        } catch (err) {

            console.error(err);
            setError("Something went wrong, please try again");

        } finally {

            setSaving(false);

        }
    }

    return (
        <styled.StyledEditorOverlay>
            <section>

                <h2>
                    {collection ? "Edit collection" : "New collection"}
                </h2>

                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        save();
                    }}
                >
                    <label htmlFor="collectionName">
                        Collection name
                    </label>

                    <input
                        id="collectionName"
                        type="text"
                        placeholder="e.g. Japan Spring 2026"
                        maxLength={100}
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <label htmlFor="collectionDescription">
                        Description (optional)
                    </label>

                    <textarea
                        id="collectionDescription"
                        maxLength={1000}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <label htmlFor="collectionColor">
                        Map marker color
                    </label>

                    <input
                        id="collectionColor"
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                    />

                    {error !== "" ? (
                        <p role="alert">
                            {error}
                        </p>
                    ) : null}

                    <button
                        type="submit"
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "Save"}
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                    >
                        Cancel
                    </button>

                </form>

            </section>
        </styled.StyledEditorOverlay>
    );
}
