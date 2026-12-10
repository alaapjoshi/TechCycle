# TechCycle

> A mobile marketplace for finding reusable electronics, listing spare parts, and estimating their resale value.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) ![Expo](https://img.shields.io/badge/Expo-49-000020?style=flat&logo=expo&logoColor=white) ![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%2B%20Storage-DD2C00?style=flat&logo=firebase&logoColor=white) ![License](https://img.shields.io/badge/license-MIT-blue?style=flat)

![Project cover](docs/images/cover.png)

## About

TechCycle helps people reuse electronics by browsing spare parts, creating listings, and requesting resale price estimates. Alaap Joshi built it solo at PeddieHacks 2023 (project update dated August 19, 2023), where it won the Solo Prize (USA Address only); [Devpost](https://devpost.com/software/techcycle) lists Alaap Joshi as its sole creator. React Native provides the mobile interface, Firebase stores listings and photos, and a local Node.js service handles price requests so the OpenAI key never reaches the app.

## Features

- Shows Firestore listings in Trending, For You, and related-item carousels, with item detail screens.
- Creates listings with a photo, title, notes, condition, and price, saving the photo URL after upload.
- Estimates approximate device or part prices through a local OpenAI proxy, with loading and error feedback.
- Displays a map with fixed repair-shop markers in the Cupertino area.
- Keeps the private OpenAI key on the local server and out of the app bundle.

## Gallery

<table>
  <tr>
    <td width="50%"><img src="docs/images/gallery-1.png" alt="Home feed with Trending and For You carousels showing an OnePlus 9T speaker and an iPhone 7 digitizer" /><br /><sub>Home feed with Trending and For You carousels of spare parts</sub></td>
    <td width="50%"><img src="docs/images/gallery-2.png" alt="Item detail screen for an iPhone 6 camera module, condition Good, priced at 10 dollars, with a Buy Now button" /><br /><sub>Listing detail with photo, notes, condition, and asking price; checkout is a placeholder</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/gallery-3.png" alt="Price estimate screen with the query iPhone 11 Battery and resale ranges listed by condition" /><br /><sub>Price tab returning resale ranges by condition for an iPhone 11 battery</sub></td>
    <td width="50%"><img src="docs/images/gallery-4.png" alt="Native map near Apple Park with a red pin labeled Apple Park Repair Center" /><br /><sub>Map with a fixed repair-shop pin at Apple Park Repair Center</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/gallery-5.png" alt="Upload form filled with title iPhone 11 Battery, condition Like-new, notes, price 25 dollars, and a Choose Image button" /><br /><sub>Upload form with title, condition, notes, price, and photo picker</sub></td>
    <td width="50%"><img src="docs/images/gallery-6.png" alt="Diagram: Expo app connects to Firebase for listings and photos, and to a local Node.js server that calls the OpenAI Responses API" /><br /><sub>Architecture diagram: Firebase holds listings and photos; the local server holds the OpenAI key</sub></td>
  </tr>
</table>

Gallery images 1 to 4 are frames from the [original Devpost demo](https://www.youtube.com/watch?v=VKVpra67uo4), recorded in 2023; the current interface and price service differ. Image 5 is a local capture of the upload form, and image 6 is a diagram checked against the current source. [Image sources](docs/images/README.md)

## Tech Stack

| Layer | Technology |
|---|---|
| Mobile | JavaScript, React 18, React Native 0.72, Expo SDK 49 |
| Navigation and UI | React Navigation, React Native Reanimated, React Native Maps |
| Listings and photos | Firebase Firestore and Storage |
| Price service | Node.js built-in HTTP server, OpenAI Responses API |
| Tools | Expo CLI, Node.js test runner |

## Getting Started

### Prerequisites

- Node.js 20.12 or newer (the `server` script uses `--env-file`).
- Xcode and an iOS Simulator on macOS, or a compatible Android environment. The app targets Expo SDK 49, so the simulator or device must support SDK 49 development.
- A Firebase project with Firestore and Storage enabled and rules suitable for your own development data.
- Optional: an OpenAI API key with billing and access to the configured model, for price estimates.

### Installation

~~~bash
git clone https://github.com/alaapjoshi/TechCycle.git
cd TechCycle
npm ci
npm run setup
~~~

The setup wizard asks for the private OpenAI key without displaying it, then asks for Firebase's web app configuration, which you can find in your project's web app settings. It writes ignored `.env` and `server/.env` files; leave fields blank to configure later. The app opens without Firebase configured and explains what is missing.

Firebase's `EXPO_PUBLIC_FIREBASE_*` settings identify the client project and are bundled into the app, so protect your data with Firebase rules. Never put a private OpenAI key in an `EXPO_PUBLIC_*` variable; it belongs only in `server/.env` as `OPENAI_API_KEY`. The default `OPENAI_MODEL` is `gpt-4.1-mini` and can be changed in that file.

For manual setup instead:

~~~bash
cp .env.example .env
cp server/.env.example server/.env
~~~

Fill in the copied files locally. Restart Expo after changing client environment settings.

### Usage

Start the local price service in one terminal:

~~~bash
npm run server
~~~

Start the mobile app in another terminal, from the same project directory:

~~~bash
npm run ios
~~~

The Home tab displays the `trending`, `foryou`, and `store` Firestore collections. Listing documents use `title`, `desc`, `price`, `imageURL`, and `condition`. Use the center upload button to select a photo and add a listing to `foryou`.

On the price tab, enter a description such as `iPhone 11 replacement battery` and tap **Estimate Value**. Estimates depend on the model and are not live marketplace quotes. Without server credentials, the app shows a setup message. The service listens only at `http://127.0.0.1:3012`, which works from the iOS Simulator on the same Mac; a physical phone cannot reach it.

Purchasing, messaging, cart actions, and search filtering are unfinished, and the repair-shop markers are fixed locations in Cupertino rather than live nearby results.

Run the automated checks without an API key or Firebase account:

~~~bash
npm test
~~~

The tests cover price-service requests and the image-upload and listing-save sequence without contacting external services.

## Project Structure

~~~text
TechCycle/
  App.jsx                    # entry point
  Navigate.jsx               # bottom navigation
  firebase.js                # shared Firebase initialization and public configuration
  pages/Home/                # listing carousels and item details
  pages/upload/              # image selection and sequenced listing creation (with tests)
  pages/price/               # local-server price-estimate client
  pages/map/                 # fixed repair-shop markers
  server/                    # private-key local AI proxy and tests
  scripts/setup.mjs          # interactive local configuration
  assets/                    # app icons and splash image
  docs/images/               # cover, gallery, and their HTML sources (src/)
  .env.example               # public client configuration template
~~~

## How It Works

~~~mermaid
flowchart LR
  App[Expo app] -->|read listings| Firestore[(Firestore)]
  App -->|upload selected image| Storage[(Firebase Storage)]
  Storage -->|download URL| App
  App -->|save listing with its URL| Firestore
  App -->|device description| Proxy[Local Node server]
  Proxy -->|private server credential| OpenAI[OpenAI Responses API]
  OpenAI -->|estimate text| Proxy
  Proxy --> App
~~~

Image selection stays local until submission. The submit flow awaits one Storage upload and the resulting download URL before writing the listing document, so an upload failure prevents the write. Price requests send only the item description to the local service, which validates the request and calls OpenAI with its server-side credential. The proxy limits request size, restricts browser origins to localhost, and returns errors without provider credentials.

## Future Improvements

- Add authenticated listing ownership and rules before sharing a hosted marketplace.
- Implement search filtering and refresh listings after an upload.
- Add cleanup for uploaded photos whose listing write fails.
- Replace the fixed repair markers with a maintained location source.
- Deploy an authenticated price service so physical devices can use estimates.

## Author

**Alaap Joshi** - Computer Science + Data Science, Rutgers University-New Brunswick
[GitHub](https://github.com/alaapjoshi) | [LinkedIn](https://linkedin.com/in/alaapjoshi)

## License

MIT. See [LICENSE](LICENSE).
