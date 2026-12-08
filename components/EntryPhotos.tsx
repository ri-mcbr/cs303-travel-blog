"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styled from "styled-components";
import getEntryPhotos from "@/lib/getEntryPhotos";
import type { PhotoProps } from "@/type/PhotoProps";

const StyledEntryPhotos = styled.div`
    display: flex;
    flex-direction: row;
    gap: 4px;
    overflow-x: auto;

    & img {
        height: 90px;
        width: auto;
        padding: 4px;
        border: 1px solid gray;
    }
`;


export default function EntryPhotos({ entryId }: { entryId: string }) {

    const [photos, setPhotos] = useState<PhotoProps[]>([]);
    const [error, setError] = useState("");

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
        <StyledEntryPhotos>
            {error && <p>{error}</p>}
            {photos.map((photo, index) => (
                <Image key={photo.photoId} src={photo.dataUrl} alt={`Photo ${index + 1}`} width={120} height={90} unoptimized/>
            ))}
        </StyledEntryPhotos>
    );
}