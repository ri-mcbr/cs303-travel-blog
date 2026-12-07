// written by Chasen

import type { CollectionStateProps } from "@/type/CollectionProps";
import type { CollectionPanelProps } from "@/type/MapProps.ts";

//import AddCollectionPopup from "@/components/AddCollectionPopup";

export default function CollectionsVisibilityList({ collections, setCollections }: CollectionPanelProps) {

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
    // const allVisible = collections.every((c) => c.isVisible);
    //
    // // get list of visible collections
    // const getVisibleCollectionIds = new Set<string>(
    //     collections.filter((c) => c.isVisible).map((c) => c._id)
    // );
    // const getVisibleCollections = collections.every((c) => c.isVisible);

    return (
        <>
            <div className="flex flex-row w-full justify-between gap-2 py-2">
                {/*
                <h2 className="text-xl">Collections</h2>
                {/* use popover to make button toggle a popup /}
                <button
                    type="button"
                    popoverTarget="add_collection_popup"
                    className="h-8 w-8 rounded-full bg-green-500 hover:bg-green-400  text-taupe-100 ml-auto mr-0 cursor-pointer"
                >
                    +
                </button>
                <div
                    id="add_collection_popup"
                    popover="auto"
                    style={{
                        // anchor set to the map in MapPageClient.tsx, fixes position relative to map
                        position: "fixed",
                        margin: 0,
                        top: "calc(anchor(--travel-map top) + 8px)",
                        left: "calc(anchor(--travel-map left) + 8px)",
                        right: "auto",
                        bottom: "auto",
                    }}
                >
                    <AddCollectionPopup/>
                </div>
                */}
            </div>
            { collections.length > 0 ?
                <>
                    <div className="flex flex-col gap-2 overflow-y-auto min-h-0 pr-2">
                        {/* scrolling list */}
                        {collections.map((collection: CollectionStateProps) => (
                            <label key={collection._id} className="flex flex-row gap-2">
                                <input
                                    type="checkbox"
                                    checked={collection.isVisible}
                                    onChange={() => toggleCollection(collection._id)}
                                    style={{ accentColor: collection.color }}
                                    className="h-4 w-4 rounded shadow border border-neutral-500 checked:bg-sky-500 checked:border-none my-auto"
                                />
                                <p className="text-neutral-900 text-base font-normal truncate">{collection.name}</p>
                            </label>
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={() => setAllCollectionVisibilities(noneVisible)}
                        className="max-w-full bg-taupe-400 rounded border-none hover:bg-taupe-500 p-1 text-taupe-100 cursor-pointer"
                    >
                        { noneVisible ? "Show all" : "Hide all" }
                    </button>
                </>
            :
                <>
                    <p className="w-full text-center text-xs text-mauve-500">No collections to show</p>
                </>
            }
        </>
    )
}