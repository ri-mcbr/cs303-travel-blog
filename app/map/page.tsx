"use client";

import { useState } from "react";

import type { CollectionProps, CollectionStateProps } from "@/type/CollectionProps";

import dummyCollections from "@/dummy/dummyCollections.json";
import dummyEntries from "@/dummy/dummyEntries.json";

const blockClass = "flex flex-col bg-sky-200 gap-2";
const textClass = "text-neutral-900 text-base font-normal truncate";
const buttonClass = "max-w-full bg-taupe-400 rounded border-none hover:bg-taupe-500 p-1 my-2 text-taupe-100";

export default function MapPage() {

    // initialize collections with visibilities set to true
    const [collections, setCollections] = useState<CollectionStateProps[]>(() =>
        // TODO: replace dummyCollections with actual data
        dummyCollections.map((collection: CollectionProps) => ({
            ...collection,
            isVisible: true,
        }))
    );

    // handler to toggle a single collection visibility
    const toggleCollection = (id: string) => {
        setCollections((prev) =>
            prev.map((col) =>
                col._id === id ? { ...col, isVisible: !col.isVisible } : col
            )
        );
    };

    // handler to set all collection visibilities to the same boolean
    const setAllCollectionVisibilities = (status: boolean) => {
        setCollections((prev) =>
            prev.map((col) => ({ ...col, isVisible: status }))
        );
    };

    //check if all or no collections are visible
    const noneVisible = collections.every((c) => !c.isVisible);
    const allVisible = collections.every((c) => c.isVisible);

    // get list of visible collections
    const getVisibleCollectionIds = new Set<string>(
        collections.filter((c) => c.isVisible).map((c) => c._id)
    );
    const getVisibleCollections = collections.every((c) => c.isVisible);

    return (
        <div className="flex flex-1 bg-taupe-200">
            <div className="flex flex-col flex-1 h-screen max-w-75 bg-taupe-100 border-2 border-r-taupe-400 shadow-xl p-4">
                <div className={blockClass}>
                    {/* navigation */}
                </div>
                <span className="border border-taupe-400 mx-4"/>
                <div className={`${blockClass} min-h-0`}>
                    {/* collections and visibility */}

                    <button
                        type="button"
                        onClick={() => setAllCollectionVisibilities(noneVisible)}
                        className={buttonClass}
                    >
                        { noneVisible ? "Show all" : "Hide all" }
                    </button>

                    <div className="flex flex-col gap-2 overflow-y-auto min-h-0 pr-2">
                        {/* scrolling list */}
                        {collections.map((collection: CollectionStateProps) => (
                        <label key={collection._id} className="flex flex-row gap-2">
                            <input
                                type="checkbox"
                                checked={collection.isVisible}
                                onChange={() => toggleCollection(collection._id)}
                                className="h-4 w-4 appearance-none rounded shadow border border-neutral-500 checked:bg-sky-500 checked:border-none my-auto"
                            />
                            <p className={textClass}>{collection.name}</p>
                        </label>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}