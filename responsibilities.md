# Travel Blog Division of Labor

| Team member | First-release ownership | First deliverable |
| --- | --- | --- |
| `Person 1`  | Accounts, sessions, and collections | Sign in and create a collection |
| `Person 2` | MongoDB setup, entry editor, and photos | Save and reopen a private entry with a photo |
| `Person 3` | Google Maps, location search, and map browsing | Search for a place and open an entry from a pin |

## `Person 1` — Accounts and collections

- Build username and password signup, Google sign-in, and sign-out. Own the Express authentication routes, session setup, sign-in screens, and Account page.
- Provide shared middleware for identifying the signed-in user. Write tests with two accounts to check that requests for another user’s entries, photos, or collections are rejected. Own the protected photo delivery route using storage references from `Person 2`. `Person 2` applies ownership checks to the entry routes, and `Person 3` applies them to the map feed.
- Build collection creation and listing, including the MongoDB collection records and routes. Own the collection picker in the entry editor and the Home checkboxes and **View all** control. Pass selected collection IDs to the map through the agreed filter interface.
- Verify that both sign-in methods work and that collection filters show the right entries. **View all** should include entries without a collection.

## `Person 2` — Entry management and storage

- Set up the shared MongoDB connection and local database configuration. Own the entry model and indexes, including the location ID, coordinates, optional visit date and time, optional description, and ordered photo references.
- Build the entry create, read, update, and delete routes and the Entries page. Add search by location or visit date and time. Own the shared editor used on Home and Entries, including validation messages and delete confirmation.
- Handle photo upload, storage, and cleanup. Give `Person 1` the storage references needed for the photo delivery route. Use the signed-in user to authorize entry requests. Integrate the location picker from `Person 3` and the collection picker from `Person 1`.
- Verify that entries survive a refresh, optional fields can be left blank, photos keep their order, and edits and deletions update the saved record.

## `Person 3` — TravelMap and location browsing

- Build the Home map and its location search using Google Maps. Own the map setup and the reusable location picker for the entry editor. Return the selected location ID, display name, and coordinates to the editor.
- Build the marker feed using `Person 2`’s entry model and `Person 1`’s session middleware. Group the signed-in user’s matching entries by location. Support filtering by collection and visit date.
- Build the location popup with place information, entry previews, scrollable photos, and an **Add entry** button for the selected location. Open the full post through `Person 2`’s entry details endpoint and launch the shared editor for adding or editing entries.
- Verify that multiple entries at the same place appear together, adding or editing an entry refreshes the map, and users can still browse entries through the Entries page if the map fails.

## Handoffs

| Teammates | Agree on before integration |
| --- | --- |
| `Person 1` and `Person 2` | Session user ID, ownership checks, photo storage references, and how the editor assigns a collection. Verify the collection belongs to the same user as the entry. |
| `Person 2` and `Person 3` | Location fields, marker and entry response shapes, and how Home opens the shared editor and refreshes after a change. `Person 3` can begin with sample entries while the backend is being built. |
| `Person 1` and `Person 3` | How collection checkboxes update the marker query and how the map handles a signed-out visitor. |

## Shared integration test

1. Sign in, create a collection, and use Home to add two entries at the same place. Give one entry a photo and a visit date, and leave the other entry undated.
2. Confirm both entries appear under the same location. Try the collection and visit-date filters, then edit an entry from the Entries page and verify the update on Home.
3. Sign in as a second user. Verify that the first user’s pins, entries, photos, and collections stay private. Return to the original account and confirm a deleted entry disappears from both pages.