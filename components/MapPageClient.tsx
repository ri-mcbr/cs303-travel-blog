"use client";

import { useState } from "react";

import type { MapPageClientProps } from "@/type/MapProps";

import type {
    CollectionProps,
    CollectionStateProps
} from "@/type/CollectionProps";

import CollectionsVisibilityList from "@/components/CollectionsVisibilityList";
import MapClient from "@/components/MapClient";

import * as styled from "@/components/styled-components/styledComponents";

export default function MapPageClient({
                                          inputCollections,
                                          inputEntries,
                                          locations
                                      }: MapPageClientProps) {

    // initialize collections with visibilities set to true
    const [collections, setCollections] = useState<CollectionStateProps[]>(() =>
        inputCollections.map((collection: CollectionProps) => ({
            ...collection,
            isVisible: true,
        }))
    );

    return (
        <styled.StyledMapPage>

            <styled.StyledMapSidebar>

                <styled.StyledMapDivider />

                <CollectionsVisibilityList
                    collections={collections}
                    setCollections={setCollections}
                />

            </styled.StyledMapSidebar>

            <styled.StyledMapContainer>

                <MapClient
                    inputEntries={inputEntries}
                    locations={locations}
                    collections={collections}
                />

            </styled.StyledMapContainer>

        </styled.StyledMapPage>
    );
}
