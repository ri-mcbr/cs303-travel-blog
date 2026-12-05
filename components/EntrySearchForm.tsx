// written by Teague
import Link from "next/link";
import styled from "styled-components";

const StyledSearchForm = styled.form`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: calc(6px + 0.5vw);
    margin-bottom: 2vw;
    padding: calc(10px + 1vw);
    background-color: white;
    border: 1px solid gray;
    border-radius: 1vw;
    font-size: calc(10px + 0.5vw);

    & label {
        font-weight: bold;
        color: darkslategray;
    }

    & input {
        padding: calc(4px + 0.3vw);
        border: 1px solid gray;
        border-radius: 0.5vw;
    }

    & button {
        padding: calc(4px + 0.3vw) calc(10px + 0.5vw);
        border: none;
        border-radius: 0.5vw;
        background-color: #111827;
        color: white;
        cursor: pointer;
    }

    & a {
        color: teal;
        font-weight: bold;
    }
`;

export default function EntrySearchForm({ search, date }: { search?: string, date?: string }) {
    return (
        <StyledSearchForm action="/entries">
            <label htmlFor="search">Place</label>
            <input id="search" name="search" type="text" placeholder="e.g. Boston" defaultValue={search}/>
            <label htmlFor="date">Visit date</label>
            <input id="date" name="date" type="date" defaultValue={date}/>
            <button type="submit">Search</button>
            <Link href="/entries">Clear</Link>
        </StyledSearchForm>
    );
}
