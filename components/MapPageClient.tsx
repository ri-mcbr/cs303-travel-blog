"use client"

import { useState } from "react";

import type { MapPageClientProps } from "@/type/MapProps";
import type { CollectionProps, CollectionStateProps } from "@/type/CollectionProps";
import CollectionsVisibilityList from "@/components/CollectionsVisibilityList";
import MapClient from "@/components/MapClient";

const blockClass = "flex flex-col bg-sky-200 gap-2 my-2";

export default function MapPageClient({ inputCollections, inputEntries, locations }: MapPageClientProps) {

    // initialize collections with visibilities set to true
    const [collections, setCollections] = useState<CollectionStateProps[]>(() =>
        inputCollections.map((collection: CollectionProps) => ({
            ...collection,
            isVisible: true,
        }))
    );

    return (
        <div className="flex flex-1 bg-taupe-200">
            <div className="flex flex-col flex-1 h-screen max-w-75 bg-taupe-100 border-2 border-r-taupe-400 shadow-xl p-4">
                <div className={blockClass}>
                    {/* navigation */}
                </div>
                <span className="border border-taupe-400 mx-4"/>
                <div className={`${blockClass} min-h-0`}>
                    <CollectionsVisibilityList collections={collections} setCollections={setCollections}/>
                </div>
            </div>
            <div className="flex flex-col flex-1 w-auto bg-rose-500">
                <MapClient inputEntries={inputEntries} locations={locations} collections={collections}/>
            </div>
        </div>
    )
}