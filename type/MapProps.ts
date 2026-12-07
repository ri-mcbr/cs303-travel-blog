import type { Dispatch, SetStateAction } from "react";
import type { EntryProps, EntryPropsFull } from "@/type/EntryProps";
import type { CollectionProps, CollectionStateProps } from "@/type/CollectionProps";
import type { LocationProps } from "@/type/LocationProps";

export type CollectionPanelProps = {
    collections: CollectionStateProps[];
    setCollections: Dispatch<SetStateAction<CollectionStateProps[]>>;
}

export type MapPageClientProps = {
    inputCollections: CollectionProps[];
    inputEntries: EntryProps[];
    locations: LocationProps[];
    userName: string;
}

export type MapProps = {
    entries: EntryPropsFull[];
    collections: CollectionStateProps[];
}

export type MapClientProps = {
    inputEntries: EntryProps[];
    locations: LocationProps[];
    collections: CollectionStateProps[];
}