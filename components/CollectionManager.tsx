// written by Riley
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import CollectionEditor from "@/components/CollectionEditor";
import deleteCollection from "@/lib/deleteCollection";

import type { CollectionProps } from "@/type/CollectionProps";

import * as styled from "@/components/styled-components/styledComponents";

export default function CollectionManager({
                                              collections
                                          }: {
    collections: CollectionProps[]
}) {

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
        <styled.StyledSection>

            <styled.StyledButton
                type="button"
                onClick={() => setCreating(true)}
            >
                + New collection
            </styled.StyledButton>

            {error !== "" ? (
                <styled.StyledFormError role="alert">
                    {error}
                </styled.StyledFormError>
            ) : null}

            {collections.length === 0 ? (

                <styled.StyledEmptyMessage>
                    No collections yet. Create one to organize your entries.
                </styled.StyledEmptyMessage>

            ) : (

                collections.map((collection) => (
                    <styled.StyledCard key={collection._id}>

                        <styled.StyledCollectionHeading>

                            <styled.StyledCollectionColor
                                style={{
                                    backgroundColor: collection.color
                                }}
                            />

                            <h2>{collection.name}</h2>

                        </styled.StyledCollectionHeading>

                        {collection.description !== "" ? (
                            <p>{collection.description}</p>
                        ) : (
                            <p>No description</p>
                        )}

                        <styled.StyledCollectionActions>

                            <styled.StyledButton
                                type="button"
                                onClick={() => setEditingCollection(collection)}
                            >
                                Edit
                            </styled.StyledButton>

                            <styled.StyledDangerButton
                                type="button"
                                onClick={() => handleDelete(collection)}
                                disabled={deletingId === collection._id}
                            >
                                {deletingId === collection._id
                                    ? "Deleting..."
                                    : "Delete"}
                            </styled.StyledDangerButton>

                        </styled.StyledCollectionActions>

                    </styled.StyledCard>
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

        </styled.StyledSection>
    );
}
