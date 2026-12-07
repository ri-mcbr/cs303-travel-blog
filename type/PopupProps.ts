// written by Chasen

import type { CollectionStateProps } from "@/type/CollectionProps";

export type AddEntryPopupProps = {
    collections: CollectionStateProps[];
}

export type LocationSearchResultProps = {
    id: string;
    placeName: string;
    coordinates: {
        lat: number;
        lng: number;
    }
}