// written by Chasen

import getAllCollections from "@/lib/getAllCollections";
import getAllEntries from "@/lib/getAllEntries";
import getAllLocations from "@/lib/getAllLocations";
import CollectionsVisibilityList from "@/components/CollectionsVisibilityList";
import MapClient from "@/components/MapClient";

const blockClass = "flex flex-col bg-sky-200 gap-2 my-2";
const textClass = "text-neutral-900 text-base font-normal truncate";

export default async function MapPage() {

    const inputCollections = await getAllCollections();
    const inputEntries = await getAllEntries();
    const inputLocations = await getAllLocations();

    return (
        <div className="flex flex-1 bg-taupe-200">
            <div className="flex flex-col flex-1 h-screen max-w-75 bg-taupe-100 border-2 border-r-taupe-400 shadow-xl p-4">
                <div className={blockClass}>
                    {/* navigation */}
                </div>
                <span className="border border-taupe-400 mx-4"/>
                <div className={`${blockClass} min-h-0`}>
                    <CollectionsVisibilityList inputCollections={inputCollections}/>
                </div>
            </div>
            <div className="flex flex-col flex-1 w-auto bg-rose-500">
                <MapClient inputEntries={inputEntries} inputLocations={inputLocations}/>
            </div>
        </div>
    )
}