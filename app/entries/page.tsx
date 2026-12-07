// written by Teague
// Entries page: lists the signed in user's entries with a place/date search, also opens EntryEditor
import { redirect } from "next/navigation";
import styled from "styled-components";
import getUserId from "@/lib/getUserId";
import getAllEntries from "@/lib/getAllEntries";
import getAllLocations from "@/lib/getAllLocations";
import getAllCollections from "@/lib/getAllCollections";
import EntrySearchForm from "@/components/EntrySearchForm";
import EntriesList from "@/components/EntriesList";
import CollectionManager from "@/components/CollectionManager";
import type { EntryPropsFull } from "@/type/EntryProps";

export const metadata = {
    title: "Entries"
};

const StyledEntriesPage = styled.main`
    width: 100%;
    max-width: 900px;
    margin: 0 auto;
    padding: 3vw 2vw;

    & h1 {
        margin-bottom: 1.5vw;
        font-size: calc(18px + 1vw);
        color: #111827;
    }
`;

export default async function EntriesPage({ searchParams }: { searchParams: Promise<{ search?: string, date?: string }> }) {
    // send signed out visitors to login page 
    const userId = await getUserId();
    if (!userId) {
        redirect("/login");
    }

    const { search, date } = await searchParams;
    const entries = await getAllEntries();
    const locations = await getAllLocations();
    const collections = await getAllCollections();

    // give each entry its place name and coordinates,
    // only keep the entries that match the search
    const shownEntries: EntryPropsFull[] = [];
    for (const entry of entries) {
        const location = locations.find((l) => l._id === entry.locationId);
        if (!location) {
            continue;
        }

        // ignores upper/lower case
        if (search && !location.placeName.toLowerCase().includes(search.toLowerCase())) {
            continue;
        }

        if (date && (entry.visitDate === null || !entry.visitDate.startsWith(date))) {
            continue;
        }

        shownEntries.push({
            ...entry,
            placeName: location.placeName,
            coordinates: location.coordinates,
        });
    }

    return (
        <StyledEntriesPage>
            <h1>My Entries</h1>

            {/* **& BEGIN: Collection management */}
            <h2>My Collections</h2>
            <CollectionManager collections={collections} />
            {/* **& END: Collection management */}

            <h2>My Posts</h2>
            <EntrySearchForm search={search} date={date}/>
            <EntriesList entries={shownEntries} collections={collections}/>
        </StyledEntriesPage>
    );
}
