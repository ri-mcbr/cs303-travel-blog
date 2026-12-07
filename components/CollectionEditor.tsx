// written by Riley
"use client";

import { useState } from "react";
import styled from "styled-components";
import createCollection from "@/lib/createCollection";
import updateCollection from "@/lib/updateCollection";
import type { CollectionProps } from "@/type/CollectionProps";

type CollectionEditorProps = {
    collection?: CollectionProps;
    onClose: () => void;
};

const StyledEditorOverlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    z-index: 2000;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    padding: 2vw;
    background-color: rgba(0, 0, 0, 0.5);
    font-size: calc(10px + 0.5vw);

    & section {
        width: 100%;
        max-width: 600px;
        padding: calc(14px + 1.5vw);
        background-color: white;
        border-radius: 1vw;
    }

    & h2 {
        margin-bottom: 1.5vw;
        font-size: calc(14px + 0.8vw);
        color: #111827;
    }

    & form {
        display: flex;
        flex-direction: column;
        gap: calc(6px + 0.5vw);
    }

    & label {
        font-weight: bold;
        color: darkslategray;
    }

    & input, & textarea {
        width: 100%;
        padding: calc(5px + 0.4vw);
        border: 1px solid gray;
        border-radius: 0.5vw;
        font-size: calc(10px + 0.5vw);
    }

    & input[type="color"] {
        height: 45px;
        padding: 3px;
        cursor: pointer;
    }

    & textarea {
        resize: vertical;
    }

    & button {
        padding: calc(6px + 0.3vw);
        border: none;
        border-radius: 0.5vw;
        background-color: #111827;
        color: white;
        font-size: calc(10px + 0.5vw);
        cursor: pointer;

        &:hover {
            background-color: teal;
        }

        &:disabled {
            cursor: not-allowed;
            opacity: 0.5;
        }
    }

    & p[role="alert"] {
        color: red;
    }

    @media screen and (max-width: 600px) {
        padding: 0;

        & section {
            border-radius: 0;
        }
    }
`;

export default function CollectionEditor({ collection, onClose }: CollectionEditorProps) {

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
        <StyledEditorOverlay>
            <section>
                <h2>{collection ? "Edit collection" : "New collection"}</h2>

                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        save();
                    }}
                >
                    <label htmlFor="collectionName">Collection name</label>
                    <input
                        id="collectionName"
                        type="text"
                        placeholder="e.g. Japan Spring 2026"
                        maxLength={100}
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <label htmlFor="collectionDescription">Description (optional)</label>
                    <textarea
                        id="collectionDescription"
                        maxLength={1000}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <label htmlFor="collectionColor">Map marker color</label>
                    <input
                        id="collectionColor"
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                    />

                    {error !== "" ? (
                        <p role="alert">{error}</p>
                    ) : null}

                    <button type="submit" disabled={saving}>
                        {saving ? "Saving..." : "Save"}
                    </button>

                    <button type="button" onClick={onClose} disabled={saving}>
                        Cancel
                    </button>
                </form>
            </section>
        </StyledEditorOverlay>
    );
}