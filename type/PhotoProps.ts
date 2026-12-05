// written by Teague

// item from an entry's photos list 
export type PhotoRef = {
    photoId: string,
    storageKey: string,
    order: number,
    caption: string | null,
}

// photo loaded for display
export type PhotoProps = {
    photoId: string,
    dataUrl: string,
}
