// written by Teague
// plain HTML form that loads /entries?search=...&date=..., Entries page does the filtering
import Link from "next/link";

import * as styled from "@/components/styled-components/styledComponents";

export default function EntrySearchForm({
                                            search,
                                            date
                                        }: {
    search?: string;
    date?: string;
}) {

    return (
        <styled.StyledSearchForm action="/entries">

            <label htmlFor="search">
                Place
            </label>

            <input
                id="search"
                name="search"
                type="text"
                placeholder="e.g. Boston"
                defaultValue={search}
            />

            <label htmlFor="date">
                Visit date
            </label>

            <input
                id="date"
                name="date"
                type="date"
                defaultValue={date}
            />

            <button type="submit">
                Search
            </button>

            <Link href="/entries">
                Clear
            </Link>

        </styled.StyledSearchForm>
    );
}
