# Travel Blog Website Design Specification

A map-based travel journal where users pin places they have visited, record when they were there, and add photos and notes. Each user has a personal map. Visitors can browse entries the author has chosen to publish.

## Product Design

### First release

| Feature | Required behavior |
| --- | --- |
| User accounts | Users may sign up with a unique username and password or Google account. They should be able to sign in and out. |
| Travel entries | Authors may create, edit, and delete entries. Entries require a pin location and should accept an optional visit date/time, description, and zero or more photos. |
| Interactive map | Users should be shown each accessible entry as a dot or pin. Activating it opens any information provided by the author. |
| Collections | Entries may be grouped trip/collection. Add filters by collection or visit date.
|

### Screens and navigation

**Home Page:** Includes the map populated with accessable pins and a search bar, the page navigation menu, the collection filter menu, and a popup menu that displays entry summaries. 

Locations: When a location/pin is selected, a popup menu should display information about that location (provided by the map api) and previews of any accessible entries for that location. There should also be a button to add a new entry (+). 

Entry previews: Each preview should include (when availible) the visit date/time, written description (partial), and a scrollable array of photos (may be small). There should also be button that opens a popup for the full post. 

Entry popup: Include all information from the entry preview in an easily viewable, visually appealing format. 

Navigation menu: Account, Home (map), Entries (database)

Collection filter menu: Include a checkbox for each collection to toggle the accessibility for its associated entries. At the top, there should be a "view all" button that sets all collections to visible. 

**Account Page:** Include basic information for the user's account. Include a "sign out" button. 

**Entry Database Page:** Display summaries for all entries created by the author. Clicking on an entry should bring up an editing popup. There should be a search bar at the top that allows users to search by location or date/time. 

Editing popup: Includes input for location (search?), date/time (calendar?), description (text), photos (import) and collection (dropdown). There should be a "save" button, a "cancel" button, and a "delete entry" button, which will prompt an "are you sure?" popup. 

### Primary user flow

Sign up/sign in -> open the home page/map -> select a location and add an entry -> view/edit/delete entries from either the home page or the entry database page

## Application Architecture

### NodeJS and MongoDB

Use Node.js with Express to serve the Home, Account, and Entries pages and expose JSON endpoints for the map, entry editor, and collection filters. The browser uses Google Maps for location search and place details, and the Express API for the user’s journal data. Connect Express to MongoDB using the official Node.js driver.

| MongoDB collection | What it stores |
| --- | --- |
| `users` | Unique username, password hash for password-based accounts, and Google account ID for Google sign-in. |
| `entries` | Author ID, location ID, optional visit date/time, optional description, ordered photo references, and optional collection ID. |
| `sessions` | Server-side login sessions and their expiration times. The browser receives a session cookie. |
|

Use a shared location ID to group entries for the same place. The map can show one pin at that location and list the matching entry previews in its popup. Store photo files in private object storage and keep their references in MongoDB. Use a persistent session store so a server restart does not end every login session.

### TravelMap provider

Use Google Maps JavaScript API for the first release. Enable it in a billing-enabled Google Cloud project and configure a map ID for advanced markers. Restrict the browser key to approved website origins and required APIs, and use separate keys for development and production. Apple MapKit JS is an alternative if the team has Apple Developer access and can configure a Maps token. Keep the entry data independent of the selected provider.

### Page and data routes

| Method and route | Purpose |
| --- | --- |
| `GET /` | Open the Home map. After sign-in, load the user’s pins and collection filters. |
| `GET /account` | Show the signed-in user’s account information and sign-out button. |
| `GET /entries` | Show the author’s entries with location and visit date filters. |
| `POST /api/auth/signup` | Create a username-and-password account and start a session. |
| `POST /api/auth/login` | Sign in with a username and password. |
| `POST /api/auth/google` | Verify the Google sign-in credential and start a session. |
| `POST /api/auth/logout` | End the session. |
| `GET /api/map/markers` | Return pins for the signed-in user. Accept collection and visit date filters. |
| `GET /api/entries` | Return the user’s entry summaries. Accept location and visit date filters. The location popup can pass a location ID to request previews for one place. |
| `GET /api/entries/:id` | Return the full entry and ordered photo links for the entry popup or editor. |
| `POST /api/entries` | Create an entry, with optional photos. |
| `PATCH /api/entries/:id` | Update an entry, its photos, or its collection. |
| `DELETE /api/entries/:id` | Delete an entry after the author confirms in the interface. |
| `GET /api/entries/:id/photos/:photoId` | Serve a photo after checking access to its parent entry. |
| `GET /api/collections` | Return the user’s collections for the filter menu and entry editor. |
| `POST /api/collections` | Create a named collection. |
|

View all clears the collection filter so unfiled entries appear too. Entries without a visit date appear during normal browsing and are excluded when a visit date filter is active.

### TravelMap data loading

Return the entry ID, place name, coordinates, and visit timestamp in the marker response. Fetch the description and photo gallery when an entry is selected. If the map service fails to load, keep the chronological list and entry pages usable.

### Authorization and privacy

- First-release access. Entries, photos, and collections are private to their author. Require sign-in to create or retrieve journal data. If publishing is added later, only entries the author explicitly publishes appear on their public map.

- Server-side ownership checks. Determine the current user from the session and scope database queries to that user. Apply the same ownership check to pins, previews, full entries, photos, edits, and deletions. Return `401` for unauthenticated API requests and `404` when the requested resource is missing or belongs to another user. Collection checkboxes only filter what the map displays.

- Password and Google sign-in. Store local passwords as Argon2id hashes. Verify Google ID tokens on the server and identify the Google account using the verified `sub` claim. Both sign-in methods create the same kind of application session. OWASP Cheat Sheet Series

- Session protection. Use HTTPS in production and set the session cookie to `HttpOnly`, `Secure`, and `SameSite=Lax`. Protect requests that change data from CSRF and invalidate the server-side session on sign-out.

### Optional enhancements in priority order

| Feature | Required behavior |
| --- | --- |
| Show more | Reveal decimal coordinates and a link to open the location in the map provider.
| Publishing | Start entries as private. Authors can publish or unpublish an entry. A public profile map displays only published entries. |
| Easier browsing | Add place autocomplete for creation and marker clustering for maps with many entries.
| AI and chat features | :)
|

### Implementation references

- [MongoDB backend setup](https://www.mongodb.com/docs/languages/python/django-mongodb/current/get-started/)
- [MongoDB compatibility](https://www.mongodb.com/docs/drivers/compatibility/?driver-language=python&python-driver-framework=django)
- [Google Maps advanced markers](https://developers.google.com/maps/documentation/javascript/advanced-markers/start)
- [Google Maps API key restrictions](https://developers.google.com/maps/api-security-best-practices)
- [Apple MapKit JS tokens](https://developer.apple.com/documentation/mapkitjs/creating-a-maps-token)
