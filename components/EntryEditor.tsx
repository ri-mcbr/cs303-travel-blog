// written by Teague
"use client";

// the shared popup for making, editing, and deleting an entry.

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import createEntry from "@/lib/createEntry";
import updateEntry from "@/lib/updateEntry";
import deleteEntry from "@/lib/deleteEntry";
import addPhoto from "@/lib/addPhoto";
import removePhoto from "@/lib/removePhoto";
import checkEntryInput from "@/lib/checkEntryInput";
import { MAX_PHOTO_SIZE } from "@/lib/maxPhotoSize";

import type { EntryPropsFull } from "@/type/EntryProps";
import type { EntryInput } from "@/type/EntryInput";
import type { CollectionProps } from "@/type/CollectionProps";
import type { PhotoProps } from "@/type/PhotoProps";

import * as styled from "@/components/styled-components/styledComponents";

type NewPhoto = {
    file: File;
    previewUrl: string;
};

type EntryEditorProps = {
    // the entry being edited
    entry?: EntryPropsFull;

    // the entry's saved photos
    existingPhotos: PhotoProps[];

    collections: CollectionProps[];

    // a place picked on the map by the location picker
    location?: {
        placeName: string;
        coordinates: {
            lat: number;
            lng: number;
        };
    };

    onClose: () => void;
};

export default function EntryEditor({
                                        entry,
                                        existingPhotos,
                                        collections,
                                        location,
                                        onClose
                                    }: EntryEditorProps) {

    const router = useRouter();

    let startPlace = "";
    let startLat = "";
    let startLng = "";

    if (entry) {

        startPlace = entry.placeName;
        startLat = String(entry.coordinates.lat);
        startLng = String(entry.coordinates.lng);

    } else if (location) {

        startPlace = location.placeName;
        startLat = String(location.coordinates.lat);
        startLng = String(location.coordinates.lng);

    }

    const [entryId, setEntryId] = useState(entry ? entry._id : "");
    const [placeName, setPlaceName] = useState(startPlace);
    const [lat, setLat] = useState(startLat);
    const [lng, setLng] = useState(startLng);

    const [visitDate, setVisitDate] = useState(
        entry && entry.visitDate ? entry.visitDate : ""
    );

    const [description, setDescription] = useState(
        entry && entry.description ? entry.description : ""
    );

    const [collectionId, setCollectionId] = useState(
        entry && entry.collectionId ? entry.collectionId : ""
    );

    const [keptPhotos, setKeptPhotos] = useState<PhotoProps[]>(existingPhotos);
    const [newPhotos, setNewPhotos] = useState<NewPhoto[]>([]);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [confirmingDelete, setConfirmingDelete] = useState(false);

    // adds the files picked in the file box to newPhotos
    function pickPhotos(fileInput: HTMLInputElement) {

        if (!fileInput.files) {
            return;
        }

        const picked: NewPhoto[] = [];

        for (const file of fileInput.files) {

            if (file.size > MAX_PHOTO_SIZE) {

                setError(`${file.name} is bigger than 3 MB, so it was skipped`);

            } else {

                picked.push({
                    file: file,
                    previewUrl: URL.createObjectURL(file)
                });

            }
        }

        setNewPhotos(newPhotos.concat(picked));

        // empty the file box
        fileInput.value = "";
    }

    async function save() {

        setError("");

        const input: EntryInput = {
            placeName: placeName,
            lat: parseFloat(lat),
            lng: parseFloat(lng),
            visitDate: visitDate,
            description: description,
            collectionId: collectionId,
        };

        const inputError = checkEntryInput(input);

        if (inputError !== "") {
            setError(inputError);
            return;
        }

        setSaving(true);

        try {

            let savedId = entryId;

            if (savedId === "") {

                const result = await createEntry(input);

                if (result.error !== "") {
                    setError(result.error);
                    return;
                }

                savedId = result.entryId;
                setEntryId(savedId);

            } else {

                const message = await updateEntry(savedId, input);

                if (message !== "") {
                    setError(message);
                    return;
                }

            }

            // remove photos that were removed in the editor
            const keptIds = keptPhotos.map((photo) => photo.photoId);

            for (const photo of existingPhotos) {

                if (!keptIds.includes(photo.photoId)) {

                    const message = await removePhoto(savedId, photo.photoId);

                    if (message !== "") {
                        setError(message);
                        return;
                    }

                }
            }

            // upload new photos one at a time
            for (let i = 0; i < newPhotos.length; i++) {

                const formData = new FormData();

                formData.append("photo", newPhotos[i].file);

                const message = await addPhoto(savedId, formData);

                if (message !== "") {

                    setNewPhotos(newPhotos.slice(i));
                    setError(message);

                    router.refresh();

                    return;
                }
            }

            router.refresh();
            onClose();

        } catch (err) {

            console.error(err);
            setError("Something went wrong, please try again");

        } finally {

            setSaving(false);

        }
    }

    async function confirmDelete() {

        setSaving(true);

        try {

            const message = await deleteEntry(entryId);

            if (message !== "") {

                setError(message);
                setConfirmingDelete(false);

                return;
            }

            router.refresh();
            onClose();

        } catch (err) {

            console.error(err);
            setError("Something went wrong, please try again");

        } finally {

            setSaving(false);

        }
    }

    return (
        <styled.StyledEditorOverlay>
            <section>

                <h2>
                    {entryId === "" ? "New entry" : "Edit entry"}
                </h2>

                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        save();
                    }}
                >

                    {location ? (

                        <p>
                            <strong>Place:</strong> {location.placeName}
                        </p>

                    ) : (

                        <>

                            <label htmlFor="placeName">
                                Place name
                            </label>

                            <input
                                id="placeName"
                                type="text"
                                placeholder="e.g. Boston Public Garden"
                                required
                                value={placeName}
                                onChange={(e) => setPlaceName(e.target.value)}
                            />

                            <label htmlFor="lat">
                                Latitude
                            </label>

                            <input
                                id="lat"
                                type="number"
                                step="any"
                                placeholder="e.g. 42.3541"
                                required
                                value={lat}
                                onChange={(e) => setLat(e.target.value)}
                            />

                            <label htmlFor="lng">
                                Longitude
                            </label>

                            <input
                                id="lng"
                                type="number"
                                step="any"
                                placeholder="e.g. -71.0704"
                                required
                                value={lng}
                                onChange={(e) => setLng(e.target.value)}
                            />

                        </>

                    )}

                    <label htmlFor="visitDate">
                        Visit date and time (optional)
                    </label>

                    <input
                        id="visitDate"
                        type="datetime-local"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                    />

                    <label htmlFor="description">
                        Description (optional)
                    </label>

                    <textarea
                        id="description"
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <label htmlFor="collection">
                        Collection
                    </label>

                    <select
                        id="collection"
                        value={collectionId}
                        onChange={(e) => setCollectionId(e.target.value)}
                    >
                        <option value="">No collection</option>

                        {collections.map((collection) => (
                            <option
                                key={collection._id}
                                value={collection._id}
                            >
                                {collection.name}
                            </option>
                        ))}

                    </select>

                    {/* actual file box is hidden, this label opens it and says "Add more" after photos are added */}
                    <label htmlFor="photos">
                        {keptPhotos.length + newPhotos.length > 0 ? "Add more photos" : "Choose photos"} (3 MB max each)
                    </label>

                    <input
                        id="photos"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => pickPhotos(e.target)}
                    />

                    <ul>

                        {keptPhotos.map((photo, index) => (

                            <li key={photo.photoId}>

                                <Image
                                    src={photo.dataUrl}
                                    alt={`Photo ${index + 1} of ${placeName}`}
                                    width={120}
                                    height={90}
                                    unoptimized
                                />

                                <button
                                    type="button"
                                    onClick={() => setKeptPhotos(
                                        keptPhotos.filter(
                                            (p) => p.photoId !== photo.photoId
                                        )
                                    )}
                                >
                                    Remove
                                </button>

                            </li>

                        ))}

                        {newPhotos.map((photo, index) => (

                            <li key={photo.previewUrl}>

                                <Image
                                    src={photo.previewUrl}
                                    alt={`New photo ${index + 1} of ${placeName}`}
                                    width={120}
                                    height={90}
                                    unoptimized
                                />

                                <button
                                    type="button"
                                    onClick={() => setNewPhotos(
                                        newPhotos.filter(
                                            (p) => p.previewUrl !== photo.previewUrl
                                        )
                                    )}
                                >
                                    Remove
                                </button>

                            </li>

                        ))}

                    </ul>

                    {error !== "" ? (
                        <p role="alert">
                            {error}
                        </p>
                    ) : null}

                    <button
                        type="submit"
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "Save"}
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                    >
                        Cancel
                    </button>

                    {entryId !== "" && !confirmingDelete ? (

                        <button
                            type="button"
                            onClick={() => setConfirmingDelete(true)}
                            disabled={saving}
                        >
                            Delete entry
                        </button>

                    ) : null}

                    {confirmingDelete ? (

                        <>

                            <p role="alert">
                                Delete this entry and its photos? This can&apos;t be undone.
                            </p>

                            <button
                                type="button"
                                onClick={confirmDelete}
                                disabled={saving}
                            >
                                Yes, delete it
                            </button>

                            <button
                                type="button"
                                onClick={() => setConfirmingDelete(false)}
                                disabled={saving}
                            >
                                No, keep it
                            </button>

                        </>

                    ) : null}

                </form>

            </section>
        </styled.StyledEditorOverlay>
    );
}
