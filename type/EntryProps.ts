// written by Chasen

import type { LocationProps } from "@/type/LocationProps";

export type EntryProps = {
    _id: string,
    authorId: string,
    locationId: string,
    visitDate: string | null,
    description?: string,
    photos?: {
        photoId: string,
        storageKey: string,
        order: number,
        caption: string | null,
    }[],
    collectionId: string | null,
    createdAt: string,
    updatedAt: string,
}

// Omit leaves out LocationProps' _id field when merging
export type EntryPropsFull = EntryProps & Omit<LocationProps, "_id">;