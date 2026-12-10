// by Teague and Chasen
"use client";

// shows an entry's photos inside its map popup.
// popup content only after pin is clicked so photos only load opened popups

import { useState, useEffect } from "react";
import Image from "next/image";

import getEntryPhotos from "@/lib/getEntryPhotos";

import type { PhotoProps } from "@/type/PhotoProps";

import * as styled from "@/components/styled-components/styledComponents";

export default function EntryPhotos({
                                        entryId
                                    }: {
    entryId: string
}) {

    const [photos, setPhotos] = useState<PhotoProps[]>([]);
    const [error, setError] = useState("");

    // only runs again if the entry changes
    useEffect(() => {

        async function loadPhotos() {

            try {

                setPhotos(await getEntryPhotos(entryId));

            } catch {

                setError("Unable to load photos.");

            }
        }

        loadPhotos();

    }, [entryId]);

    return (
        <styled.StyledEntryPhotos>

            {error && <p>{error}</p>}

            {photos.map((photo, index) => (

                <Image
                    key={photo.photoId}
                    src={photo.dataUrl}
                    alt={`Photo ${index + 1}`}
                    width={120}
                    height={90}
                    unoptimized
                />

            ))}

        </styled.StyledEntryPhotos>
    );
}
