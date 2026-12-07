// written by Riley
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styled from "styled-components";
import CollectionEditor from "@/components/CollectionEditor";
import deleteCollection from "@/lib/deleteCollection";
import type { CollectionProps } from "@/type/CollectionProps";

const StyledManager = styled.section`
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

    &:disabled {
        cursor: not-allowed;
        opacity: 0.5;
    }
`;

const StyledCollection = styled.div`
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

    & p {
        color: darkslategray;
    }
`;

const StyledActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: calc(6px + 0.5vw);

    & button {
        padding: calc(5px + 0.3vw) calc(10px + 0.5vw);
        border: none;
        border-radius: 0.5vw;
        background-color: #111827;
        color: white;
        cursor: pointer;

        &:hover {
            background-color: teal;
        }

        &:disabled {
            cursor: not-allowed;
            opacity: 0.5;
        }
    }

    & button:last-child {
        background-color: #991b1b;

        &:hover {
            background-color: #b91c1c;
        }
    }
`;

export default function CollectionManager({ collections }: { collections: CollectionProps[] }) {

    const router = useRouter();

    const [creating, setCreating] = useState(false);
    const [editingCollection, setEditingCollection] = useState<CollectionProps | null>(null);
    const [deletingId, setDeletingId] = useState("");
    const [error, setError] = useState("");

    function closeEditor() {
        setCreating(false);
        setEditingCollection(null);
        router.refresh();
    }

    async function handleDelete(collection: CollectionProps) {
        const confirmed = window.confirm(
            `Delete "${collection.name}"? Its entries will be kept but moved to "No collection".`
        );

        if (!confirmed) {
            return;
        }

        setError("");
        setDeletingId(collection._id);

        try {
            const message = await deleteCollection(collection._id);

            if (message !== "") {
                setError(message);
                return;
            }

            router.refresh();
        } catch (err) {
            console.error(err);
            setError("Something went wrong, please try again");
        } finally {
            setDeletingId("");
        }
    }

    return (
        <StyledManager>
            <StyledButton
                type="button"
                onClick={() => setCreating(true)}
            >
                + New collection
            </StyledButton>

            {error !== "" ? (
                <p role="alert" style={{ color: "red" }}>{error}</p>
            ) : null}

            {collections.length === 0 ? (
                <p>No collections yet. Create one to organize your entries.</p>
            ) : (
                collections.map((collection) => (
                    <StyledCollection key={collection._id}>
                        <div className="flex flex-row items-center gap-2">
                            <span
                                className="w-4 h-4 rounded-full border border-gray-400 shrink-0"
                                style={{ backgroundColor: collection.color }}
                            />
                            <h2>{collection.name}</h2>
                        </div>

                        {collection.description !== "" ? (
                            <p>{collection.description}</p>
                        ) : (
                            <p>No description</p>
                        )}

                        <StyledActions>
                            <button
                                type="button"
                                onClick={() => setEditingCollection(collection)}
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDelete(collection)}
                                disabled={deletingId === collection._id}
                            >
                                {deletingId === collection._id ? "Deleting..." : "Delete"}
                            </button>
                        </StyledActions>
                    </StyledCollection>
                ))
            )}

            {creating ? (
                <CollectionEditor onClose={closeEditor} />
            ) : null}

            {editingCollection ? (
                <CollectionEditor
                    collection={editingCollection}
                    onClose={closeEditor}
                />
            ) : null}
        </StyledManager>
    );
}