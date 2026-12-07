import { useState, useEffect } from "react";
import Image from "next/image";
import getEntryPhotos from "@/lib/getEntryPhotos";

export default function EntryPhotos(entryId: string) {

    const [photos, setPhotos] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadPhotos() {
            try {
                const result = await getEntryPhotos(entryId);
                setPhotos(result);
            } catch {
                setError("Unable to load photos.");
            }
        }
        loadPhotos();
    })

    return (
        <>
            <div className="flex flex-row gap-1">
                {photos.map(photo => (
                    <div
                        key={photo.photoId}
                        className="border p-1"
                    >
                        <Image
                            src={photo.dataUrl}
                            alt={`Photo ${photo.photoId}`}
                            height="90"
                        />
                        {/*<p className={textClass}>{photo.caption}</p>*/}
                    </div>
                ))}
            </div>
        </>
    )
}