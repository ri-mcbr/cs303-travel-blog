// written by Chasen

"use client";

import type { CollectionStateProps } from "@/type/CollectionProps";
import type { CollectionPanelProps } from "@/type/MapProps";

import * as styled from "@/components/styled-components/styledComponents";

// import AddCollectionPopup from "@/components/AddCollectionPopup";

export default function CollectionsVisibilityList({
                                                      collections,
                                                      setCollections
                                                  }: CollectionPanelProps) {

    // handler to toggle a single collection visibility
    const toggleCollection = (id: string) => {

        setCollections((prev) =>
            prev.map((col) =>
                col._id === id
                    ? { ...col, isVisible: !col.isVisible }
                    : col
            )
        );

    };

    // handler to set all collection visibilities to the same boolean
    const setAllCollectionVisibilities = (status: boolean) => {

        setCollections((prev) =>
            prev.map((col) => ({
                ...col,
                isVisible: status
            }))
        );

    };

    // check if all or no collections are visible
    const noneVisible = collections.every((c) => !c.isVisible);

    return (
        <styled.StyledVisibilityPanel>

            {collections.length > 0 ? (

                <>
                    <styled.StyledVisibilityList>

                        {collections.map((collection: CollectionStateProps) => (

                            <styled.StyledVisibilityItem key={collection._id}>

                                <input
                                    type="checkbox"
                                    checked={collection.isVisible}
                                    onChange={() => toggleCollection(collection._id)}
                                    style={{
                                        accentColor: collection.color
                                    }}
                                />

                                <p>{collection.name}</p>

                            </styled.StyledVisibilityItem>

                        ))}

                    </styled.StyledVisibilityList>

                    <styled.StyledVisibilityButton
                        type="button"
                        onClick={() => setAllCollectionVisibilities(noneVisible)}
                    >
                        {noneVisible ? "Show all" : "Hide all"}
                    </styled.StyledVisibilityButton>

                </>

            ) : (

                <styled.StyledEmptyMessage>
                    No collections to show
                </styled.StyledEmptyMessage>

            )}

        </styled.StyledVisibilityPanel>
    );
}
